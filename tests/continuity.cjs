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
    const result = await p.evaluate(() => {
      const source = document.querySelector("#world");
      const screen = document.createElement("canvas");
      screen.width = innerWidth;
      screen.height = innerHeight;
      const ctx = screen.getContext("2d", { willReadFrequently: true });
      const take = () => {
        ctx.drawImage(source, 0, 0, innerWidth, innerHeight);
        return ctx.getImageData(0, 0, innerWidth, innerHeight).data;
      };
      const diff = (a, b) => {
        let d = 0;
        for (let j = 0; j < a.length; j += 4) {
          d +=
            Math.abs(a[j] - b[j]) +
            Math.abs(a[j + 1] - b[j + 1]) +
            Math.abs(a[j + 2] - b[j + 2]);
        }
        return (4 * d) / (3 * a.length);
      };
      for (let n = 0; n < 20; n++) advance(35);
      document.querySelectorAll("#map button")[6].click();
      let first,
        last,
        peak = 0;
      const sizes = new Set();
      for (let i = 0; i < 22; i++) {
        advance(25);
        const current = take();
        sizes.add(source.width + "×" + source.height);
        if (last) peak = Math.max(peak, diff(current, last));
        first ??= current;
        last = current;
      }
      return { sizes: [...sizes], peak, total: diff(first, last) };
    });
    assert.deepEqual(errors, []);
    assert.equal(result.sizes.at(-1), "1360×850");
    assert(
      result.peak < Math.max(1, result.total * 0.55),
      JSON.stringify(result),
    );
    console.log("22-frame stationary refinement", result);
    // OrbitControls repeatedly converts a still view through spherical
    // coordinates. Check that every camera pose returns to full detail
    // while the separate operation packets continue to animate.
    await p.emulateMedia({ reducedMotion: "no-preference" });
    const stopped = await p.evaluate(() => {
      const el = (id) => document.getElementById(id);
      const poses = [];
      const proto = WebGL2RenderingContext.prototype;
      let blits = 0,
        draws = 0;
      const copy = proto.blitFramebuffer;
      proto.blitFramebuffer = function (...args) {
        blits++;
        return copy.apply(this, args);
      };
      for (const name of [
        "drawArrays",
        "drawArraysInstanced",
        "drawElements",
        "drawElementsInstanced",
      ]) {
        const call = proto[name];
        proto[name] = function (...args) {
          draws++;
          return call.apply(this, args);
        };
      }
      el("home").click();
      advance(1700);
      advance(220);
      el("tour").click();
      for (let i = 0; i < 18; i++) {
        if (i) el("next").click();
        advance(436);
        advance(1300);
        advance(180);
        advance(360);
        advance(100);
        blits = draws = 0;
        for (let f = 0; f < 5; f++) advance(20);
        poses.push({
          stop: i + 1,
          title: el("storytitle").textContent,
          width: el("world").width,
          draws: draws / 5,
          blits: blits / 5,
        });
      }
      return poses;
    });
    assert.deepEqual(errors, []);
    assert.equal(new Set(stopped.map((s) => s.title)).size >= 8, true);
    assert.deepEqual(
      stopped.filter(
        (p) =>
          p.width !== 1360 ||
          p.draws < 1 ||
          p.blits > 1 ||
          p.draws + p.blits < 2 ||
          p.draws + p.blits > 5,
      ),
      [],
    );
    console.log(
      "All 18 tour stops returned to 1360px and ≤5 draws and blits combined per frame.",
    );
  } finally {
    await browser.close();
  }
})();
