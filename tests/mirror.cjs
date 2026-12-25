// Render the same deterministic image with the reflected light enabled
// and disabled. The latter toggles a single shader uniform from the test.
// All coordinates are WebGL pixels, with no DOM labels in either frame.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage({
      viewport: { width: 1360, height: 850 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 240));
    });
    await p.addInitScript(() => {
      let t = 800,
        seed = 74398,
        q = [];
      window.requestAnimationFrame = (f) => q.push(f);
      Object.defineProperty(performance, "now", { value: () => t });
      Math.random = () =>
        (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
      window.advance = (ms) => {
        t += ms;
        const list = q;
        q = [];
        for (const f of list) f(t);
      };
      const gl = WebGL2RenderingContext.prototype;
      const locations = new WeakMap();
      const get = gl.getUniformLocation;
      gl.getUniformLocation = function (program, name) {
        const loc = get.apply(this, arguments);
        if (name === "strength" && loc) locations.set(program, loc);
        return loc;
      };
      const bind = gl.useProgram;
      let strength;
      gl.useProgram = function (program) {
        strength = locations.get(program);
        return bind.apply(this, arguments);
      };
      const port = gl.viewport;
      let w, h;
      gl.viewport = function (x, y, width, height) {
        w = width;
        h = height;
        return port.apply(this, arguments);
      };
      window.reset = () => {
        window.views = [];
        window.surfaces = [];
      };
      reset();
      for (const fn of [
        "drawElements",
        "drawArrays",
        "drawArraysInstanced",
        "drawElementsInstanced",
      ]) {
        const draw = gl[fn];
        gl[fn] = function () {
          views.push(w + "x" + h);
          if (!strength) return draw.apply(this, arguments);
          const value = this.getUniform(
            this.getParameter(this.CURRENT_PROGRAM),
            strength,
          );
          surfaces.push(value);
          if (window.blackout) this.uniform1f(strength, 0);
          const result = draw.apply(this, arguments);
          if (window.blackout) this.uniform1f(strength, value);
          return result;
        };
      }
    });
    await p.goto(process.argv[2] || "http://localhost:8080/");
    await p.waitForFunction(
      () => {
        if (document.querySelector("#boot").hidden) return true;
        advance(100);
        return false;
      },
      null,
      { polling: 95 },
    );
    for (const width of [1360, 344]) {
      await p.setViewportSize({ width, height: width === 344 ? 790 : 850 });
      await p.waitForTimeout(100);
      const stats = await p.evaluate(() => {
        const canvas = document.querySelector("#world");
        const w = innerWidth,
          h = innerHeight,
          s = Math.max(1, Math.min(1.55, Math.sqrt(2600000 / (w * h))));
        const mirror =
          Math.ceil(Math.ceil(w * s) / 5) +
          "x" +
          Math.ceil(Math.ceil(h * s) / 8);
        const screen = document.createElement("canvas");
        screen.width = w;
        screen.height = h;
        const ctx = screen.getContext("2d", { willReadFrequently: true });
        const take = () => {
          ctx.drawImage(canvas, 0, 0, w, h);
          return ctx.getImageData(0, 0, w, h).data;
        };
        function drive() {
          dispatchEvent(new Event("resize"));
          advance(0);
          advance(0.0001);
          return take();
        }
        advance(2100);
        advance(1000);
        window.blackout = true;
        const off = drive();
        reset();
        window.blackout = false;
        const on = drive();
        let n = 0,
          ground = 0,
          light = 0,
          shade = 0;
        for (let i = 0; i < on.length; i += 4) {
          const d =
            on[i] - off[i] + on[i + 1] - off[i + 1] + on[i + 2] - off[i + 2];
          if (d > 4) {
            n++;
            if (i > on.length * 0.53) ground++;
            light += d;
          }
          if (d < -4) shade++;
        }
        const full = views.filter((size) => size === mirror).length;
        const start = surfaces.slice();
        reset();
        canvas.dispatchEvent(
          new WheelEvent("wheel", {
            clientX: w / 2,
            clientY: h / 2,
            deltaY: 4,
            cancelable: true,
          }),
        );
        advance(16);
        const preview = views.filter((size) => size === mirror).length;
        const moving = surfaces.slice();
        reset();
        advance(240);
        const settled = views.filter((size) => size === mirror).length;
        return {
          n,
          ground,
          light,
          shade,
          full,
          preview,
          settled,
          mirror,
          start,
          moving,
        };
      });
      console.log(width, stats);
      assert(stats.full > 0 && stats.preview === 0 && stats.settled > 0);
      assert(stats.start.includes(1) && stats.moving.includes(1));
      assert(
        stats.n > 150 && stats.ground > 0.47 * stats.n && stats.shade < 50,
      );
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
