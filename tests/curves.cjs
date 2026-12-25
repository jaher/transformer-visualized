// Count submitted geometry at identical camera poses. A stationary
// camera must draw every original sample before caching the result.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
  });
  try {
    const p = await b.newPage({ deviceScaleFactor: 1 });
    const errors = [];
    p.on("pageerror", (error) => errors.push(error.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 250));
    });
    await p.addInitScript(() => {
      let now = 8000,
        q = [],
        triangles = 0,
        draws = 0;
      Object.defineProperty(performance, "now", { value: () => now });
      window.requestAnimationFrame = (fn) => q.push(fn);
      const gl = WebGL2RenderingContext.prototype;
      for (const name of [
        "drawArrays",
        "drawElements",
        "drawElementsInstanced",
        "drawArraysInstanced",
      ]) {
        const draw = gl[name];
        gl[name] = function (...args) {
          draws++;
          if (args[0] === this.TRIANGLES)
            triangles +=
              (args[name.includes("Arrays") ? 2 : 1] *
                (name.includes("Instanced") ? args.at(-1) : 1)) /
              3;
          return draw.apply(this, args);
        };
      }
      window.frame = (dt) => {
        const batch = q;
        now += dt;
        q = [];
        triangles = draws = 0;
        for (const fn of batch) fn(now);
        return { triangles, draws };
      };
    });
    for (const width of [1360, 344]) {
      // Start the second size from a cold document, independently of the prior hash.
      await p.goto("about:blank");
      await p.setViewportSize({ width, height: width === 344 ? 790 : 850 });
      await p.goto(
        (process.argv[2] || "http://localhost:8080/") + "#flight/dual",
      );
      await p.waitForFunction(
        () => {
          if (document.getElementById("boot").hidden) return true;
          frame(24);
          return false;
        },
        null,
        { polling: 70 },
      );
      const checks = await p.evaluate(() => {
        const el = (id) => document.getElementById(id);
        const surface = el("world");
        const gl = surface.getContext("webgl2");
        frame(2300);
        frame(290);
        // Perform the same jump at three different distances.
        return ["plus", "plus", "minus"].map((what) => {
          el(what).click();
          const preview = frame(16.67);
          const complete = frame(240);
          for (let i = 0; i < 9; i++) frame(34);
          const still = frame(16.67);
          const { width, height } = surface;
          return {
            preview,
            complete,
            still,
            width,
            height,
            err: gl.getError(),
          };
        });
      });
      for (const { preview, complete, still, err, width: w } of checks) {
        assert.equal(err, 0);
        assert.equal(w, width);
        assert(complete.triangles > 22000, JSON.stringify(complete));
        assert(
          preview.triangles < complete.triangles * 0.93,
          JSON.stringify(checks),
        );
        assert.deepEqual(still, { triangles: 2, draws: 2 });
      }
      console.log(
        width,
        "preview and full triangle counts",
        checks.map((x) => [x.preview.triangles, x.complete.triangles]),
      );
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
