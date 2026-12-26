const { PerspectiveCamera, Vector3 } = require("three");
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 1360, height: 850 },
      reducedMotion: "reduce",
      deviceScaleFactor: 1,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 200));
    });
    await p.addInitScript(() => {
      let t = 1000,
        queue = [],
        seed = 7538;
      Math.random = () =>
        (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
      Object.defineProperty(performance, "now", { value: () => t });
      window.requestAnimationFrame = (f) => queue.push(f);
      window.advance = (ms) => {
        t += ms;
        const callbacks = queue;
        queue = [];
        for (const f of callbacks) f(t);
      };
    });
    await p.goto(process.argv[2] || "http://localhost:8080/");
    await p.waitForFunction(
      () => {
        if (document.querySelector("#boot").hidden) return true;
        advance(50);
        return false;
      },
      null,
      { polling: 80 },
    );
    // Find the finite back edge of the ground plane in the current pose.
    // A shader mismatch here used to produce a long blue line in the sky.
    const width = 1360,
      height = 850;
    const { overview } = await import("../overview.mjs");
    const { target, offset } = overview(width, height);
    const camera = new PerspectiveCamera(42, width / height, 0.09, 180);
    camera.position.fromArray(offset).add(new Vector3(...target));
    camera.lookAt(...target);
    camera.updateMatrixWorld();
    const rows = [];
    for (let x = 900; x < 1350; x++) {
      const slope = (y) => {
        const ray = new Vector3(
          ((x + 0.5) * 2) / width - 1,
          1 - ((y + 0.5) * 2) / height,
          0.5,
        )
          .unproject(camera)
          .sub(camera.position);
        const point = ray
          .multiplyScalar((-4.43 - camera.position.y) / ray.y)
          .add(camera.position);
        return (
          point.y < camera.position.y &&
          Math.max(Math.abs(point.x), Math.abs(point.z)) < 77
        );
      };
      let top = 0,
        bottom = Math.floor(height / 2);
      while (bottom - top > 1) {
        const mid = (top + bottom) >> 1;
        if (slope(mid)) bottom = mid;
        else top = mid;
      }
      assert(bottom > 100 && bottom < 250, "horizon y=" + bottom);
      rows.push([x, bottom]);
    }
    const result = await p.evaluate((rows) => {
      // Render the current pose in this callback. The compositor can
      // clear an unpreserved drawing buffer between stationary frames.
      dispatchEvent(new Event("resize"));
      for (let i = 0; i < 16; i++) advance(34);
      const c = document.querySelector("#world");
      const buffer = document.createElement("canvas");
      buffer.width = c.width;
      buffer.height = c.height;
      const ctx = buffer.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(c, 0, 0);
      const pixels = ctx.getImageData(0, 0, c.width, c.height).data;
      const at = (x, y, k) => pixels[4 * (y * c.width + x) + k];
      const mean = rows.reduce(
        (v, [x, y]) =>
          v.map(
            (s, i) => s + (at(x, y + 1, i) - at(x, y - 1, i)) / rows.length,
          ),
        [0, 0, 0],
      );
      // Check both dark unlit edges and colored light from different modules.
      let cyan = 0,
        pink = 0,
        gold = 0,
        hot = 0;
      for (let y = 130; y < 734; y++)
        for (let x = 190; x < 1200; x++) {
          const r = at(x, y, 0),
            g = at(x, y, 1),
            b = at(x, y, 2);
          if (b > 175 && g > 175 && r < 140) cyan++;
          if (r > 175 && b > 175 && g < 140) pink++;
          if (r > 175 && g > 110 && b < 110) gold++;
          if (Math.min(r, g, b) >= 253) hot++;
        }
      return { mean, cyan, pink, gold, hot };
    }, rows);
    console.log("Horizon mean RGB change and lit pixels", result);
    assert(result.mean.every((v) => Math.abs(v) < 1.15));
    assert(result.cyan > 1800 && result.pink > 1200 && result.gold > 400);
    assert(result.hot < 32000);
    // Nudging the camera by a fraction of a screen pixel enters the
    // moving preview without moving any large screen feature. Differences
    // averaged over 20-pixel regions expose exposure and color pops without
    // penalizing a change to the antialiasing pattern at high frequencies.
    for (const size of [
      { width: 1360, height: 850 },
      { width: 344, height: 790 },
    ]) {
      if (size.width === 344)
        await p.evaluate(() => {
          document.querySelector("#settings").click();
          const a = document.querySelector("#architecture");
          a.value = "Decoder";
          a.dispatchEvent(new Event("change"));
          document.querySelector("#close").click();
        });
      await p.setViewportSize(size);
      await p.waitForTimeout(80);
      for (const scene of [0, 4, 8, "dual"]) {
        if (scene === "dual")
          await p.evaluate(() => (location.hash = "flight/dual"));
        else
          await p.evaluate(
            (i) => document.querySelectorAll("#map button")[i].click(),
            scene,
          );
        await p.waitForTimeout(95);
        const stats = await p.evaluate(() => {
          const canvas = document.querySelector("#world");
          const scratch = document.createElement("canvas");
          const w = (scratch.width = innerWidth),
            h = (scratch.height = innerHeight);
          const ctx = scratch.getContext("2d", { willReadFrequently: true });
          const get = () => {
            ctx.drawImage(canvas, 0, 0, w, h);
            return ctx.getImageData(0, 0, w, h).data;
          };
          dispatchEvent(new Event("resize"));
          advance(2100);
          advance(300);
          for (let i = 0; i < 12; i++) advance(34);
          const before = get();
          if (!before.some((v, i) => i % 4 !== 3 && v > 110))
            throw Error("Empty camera pose");
          canvas.dispatchEvent(
            new WheelEvent("wheel", {
              clientX: w / 2,
              clientY: h / 2,
              deltaY: 0.0001,
              cancelable: true,
            }),
          );
          advance(0.013);
          const after = get();
          const changes = [];
          for (let y = 0; y <= h - 20; y += 20)
            for (let x = 0; x <= w - 20; x += 20) {
              const bias = [0, 0, 0];
              for (let v = 0; v < 20; v++) {
                let k = ((v + y) * w + x) * 4;
                for (let u = 0; u < 20; u++, k += 4) {
                  bias[0] += after[k] - before[k];
                  bias[1] += after[k + 1] - before[k + 1];
                  bias[2] += after[k + 2] - before[k + 2];
                }
              }
              changes.push(...bias.map((v) => Math.abs(v / 400)));
            }
          changes.sort((a, b) => a - b);
          return {
            mean: changes.reduce((a, b) => a + b) / changes.length,
            p95: changes[Math.floor(0.95 * changes.length)],
            width: canvas.width,
          };
        });
        console.log(
          size.width,
          scene,
          +stats.mean.toFixed(3),
          +stats.p95.toFixed(3),
        );
        assert(
          stats.mean > 0.01 && stats.mean < 2.8 && stats.p95 < 13,
          JSON.stringify(stats),
        );
      }
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})();
