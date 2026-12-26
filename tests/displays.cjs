const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const { density } = await import("../resolution.mjs");
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
  });
  try {
    const p = await b.newPage({
      viewport: { width: 1920, height: 1080 },
      deviceScaleFactor: 2,
      reducedMotion: "reduce",
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 160));
    });
    await p.goto(process.argv[2] || "http://localhost:8080/");
    await p.waitForSelector("#boot", { state: "hidden" });
    const size = async (mode = "Auto") => {
      await p.waitForTimeout(680);
      const r = await p.evaluate(() => {
        const c = document.querySelector("#world"),
          gl = c.getContext("webgl2");
        return {
          width: innerWidth,
          height: innerHeight,
          x: c.width,
          y: c.height,
          max: gl.getParameter(gl.MAX_TEXTURE_SIZE),
          err: gl.getError(),
          dpr: devicePixelRatio,
        };
      });
      const ratio = density(r.width, r.height, r.dpr, mode, true, r.max);
      assert.equal(r.x, Math.floor(r.width * ratio));
      assert.equal(r.y, Math.floor(r.height * ratio));
      assert.equal(r.err, 0);
      assert(Math.abs(r.x / r.y - r.width / r.height) < 0.004);
      console.log(
        r.width + "×" + r.height,
        "DPR",
        r.dpr,
        mode,
        r.x + "×" + r.y,
      );
      return r.x * r.y;
    };
    const rotate = async (width, height) => {
      await p.evaluate(() => {
        window.surfaces = [];
        window.addEventListener(
          "resize",
          () => {
            function read() {
              const canvas = document.querySelector("#world");
              surfaces.push([canvas.width, canvas.height]);
              if (surfaces.length < 12) requestAnimationFrame(read);
            }
            requestAnimationFrame(read);
          },
          { once: true },
        );
      });
      await p.setViewportSize({ width, height });
      await p.waitForFunction(() => surfaces.length >= 12);
      const sizes = await p.evaluate(() => surfaces);
      assert.equal(
        new Set(sizes.map(String)).size,
        1,
        "Unexpected motion preview after reduced-motion resize " +
          JSON.stringify(sizes),
      );
      return sizes[0][0] * sizes[0][1];
    };
    async function closePanel(mode) {
      // Observe the very first canvas after dismissal. Waiting for just
      // the settled size would miss a lower-resolution flash on a cut.
      await p.evaluate(() => {
        window.closedSizes = [];
        document.querySelector("#close").addEventListener(
          "click",
          () => {
            function watch() {
              const c = document.querySelector("#world");
              closedSizes.push([c.width, c.height]);
              if (closedSizes.length < 12) requestAnimationFrame(watch);
            }
            requestAnimationFrame(watch);
          },
          { once: true },
        );
      });
      await p.click("#close");
      await p.waitForFunction(() => closedSizes.length >= 12);
      const { sizes, w, h, dpr, limit } = await p.evaluate(() => {
        const gl = document.querySelector("#world").getContext("webgl2");
        return {
          sizes: closedSizes,
          w: innerWidth,
          h: innerHeight,
          dpr: devicePixelRatio,
          limit: gl.getParameter(gl.MAX_TEXTURE_SIZE),
        };
      });
      const ratio = density(w, h, dpr, mode, true, limit);
      const expected = [Math.floor(w * ratio), Math.floor(h * ratio)];
      console.log(mode, "after panel cut", [...new Set(sizes.map(String))]);
      assert.deepEqual(sizes, Array(12).fill(expected));
    }
    const full = await size();
    assert(full <= 1610000);
    const initialFold = await rotate(344, 790);
    const fold = await size();
    assert.equal(initialFold, fold);
    assert(fold > 344 * 790);
    await p.click("#settings");
    await p.selectOption("#quality", "Performance");
    await closePanel("Performance");
    assert((await size("Performance")) < fold);
    const initialDesktop = await rotate(1360, 850);
    assert.equal(await size("Performance"), initialDesktop);
    assert(initialDesktop <= 1100000);
    await p.click("#settings");
    await p.selectOption("#quality", "Auto");
    await closePanel("Auto");
    assert((await size()) >= 1360 * 850);
    assert.deepEqual(errors, []);
    for (const [width, height] of [
      [3840, 2160],
      [5120, 2880],
      [12800, 620],
      [768, 820],
      [344, 790],
    ])
      for (const mode of ["Auto", "Performance", "Cinematic"])
        for (const cpu of [false, true]) {
          const s = density(width, height, 3, mode, cpu, 4096);
          assert(s > 0 && s <= 1.65);
          assert(Math.ceil(s * 1.55 * Math.max(width, height)) <= 4096);
          assert(Math.floor(s * width) * Math.floor(s * height) <= 8294400);
        }
  } finally {
    await b.close();
  }
})();
