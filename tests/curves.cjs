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
        blits = 0,
        draws = 0;
      Object.defineProperty(performance, "now", { value: () => now });
      window.present = requestAnimationFrame.bind(window);
      window.requestAnimationFrame = (fn) => q.push(fn);
      const gl = WebGL2RenderingContext.prototype;
      const copy = gl.blitFramebuffer;
      gl.blitFramebuffer = function (...args) {
        blits++;
        return copy.apply(this, args);
      };
      for (const name of [
        "drawArrays",
        "drawElements",
        "drawElementsInstanced",
        "drawArraysInstanced",
      ]) {
        const draw = gl[name];
        gl[name] = function (...args) {
          draws++;
          if (
            window.measureSurface &&
            args[0] === this.TRIANGLES &&
            args[1] > 300
          )
            window.submittedWidth = Math.max(
              window.submittedWidth,
              this.getParameter(this.VIEWPORT)[2],
            );
          if (args[0] === this.TRIANGLES)
            triangles +=
              (args[name.includes("Arrays") ? 2 : 1] *
                (name.includes("Instanced") ? args.at(-1) : 1)) /
              3;
          return draw.apply(this, args);
        };
      }
      window.frame = (dt, cost = 0) => {
        const batch = q;
        now += dt;
        q = [];
        triangles = blits = draws = 0;
        const stamp = now;
        now += cost;
        for (const fn of batch) fn(stamp);
        return { triangles, draws, blits };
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
          // Simulate expensive browser work during both warm-up frames.
          const submitted = frame(24, 3000);
          if (submitted.draws) {
            (window.warmup ??= []).push({
              ...submitted,
              width: document.getElementById("world").width,
            });
          }
          return false;
        },
        null,
        { polling: 70 },
      );
      // The full image must already be available before the loader
      // clears, even after the delayed motion shaders on a cold start.
      const warmup = await p.evaluate(() => window.warmup);
      console.log("Opening passes", width, warmup);
      assert.ok(warmup[0].triangles > 22000);
      assert.equal(warmup[0].width, width);
      assert.deepEqual(warmup[1], { triangles: 0, draws: 1, blits: 1, width });
      const rates = await p.evaluate(() => {
        const value = () => document.getElementById("fps").textContent;
        frame(50);
        const first = value();
        for (let i = 1; i < 24; i++) frame(50);
        const active = value();
        frame(3100);
        const stall = value();
        document.dispatchEvent(new Event("visibilitychange"));
        frame(17000);
        const resume = value();
        for (let i = 0; i < 12; i++) frame(100);
        return [first, active, stall, resume, value()];
      });
      assert.deepEqual(rates, ["", "20 FPS", "<1 FPS", "", "10 FPS"]);
      const checks = await p.evaluate(async () => {
        const el = (id) => document.getElementById(id);
        const surface = el("world");
        const gl = surface.getContext("webgl2");
        frame(2300);
        frame(290);
        // Perform the same jump at three different distances.
        const checks = [];
        const pixels = () => {
          const { width, height } = surface;
          const data = new Uint8Array(width * height * 4);
          gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, data);
          return data;
        };
        for (const what of ["plus", "plus", "minus"]) {
          el(what).click();
          const preview = frame(16.67);
          const complete = frame(240);
          for (let i = 0; i < 9; i++) frame(34);
          const still = frame(16.67);
          const { width, height } = surface;
          // The compositor discards the drawing buffer between real
          // animation callbacks. A synchronous series of draws cannot
          // detect a clear between presentation and the next overlay.
          const prior = pixels();
          await new Promise(present);
          const next = await new Promise((resolve) =>
            present(() => {
              frame(0);
              resolve(pixels());
            }),
          );
          let diff = 0,
            bright = 0;
          for (let i = 0; i < prior.length; i += 4) {
            for (let j = i; j < i + 3; j++)
              diff += Math.abs(prior[j] - next[j]);
            if (next[i + 1] > 115) bright++;
          }
          checks.push({
            bright: bright / (width * height),
            delta: diff / (width * height * 3),
            preview,
            complete,
            still,
            width,
            height,
            err: gl.getError(),
          });
        }
        return checks;
      });
      for (const {
        preview,
        complete,
        still,
        err,
        width: w,
        delta,
        bright,
      } of checks) {
        assert(delta < 1 && bright > 0.004, JSON.stringify({ delta, bright }));
        assert.equal(err, 0);
        assert.equal(w, width);
        assert(complete.triangles > 22000, JSON.stringify(complete));
        assert(
          preview.triangles < complete.triangles * 0.93,
          JSON.stringify(checks),
        );
        // This suite forces SwiftShader. A settled frame must copy the
        // original color image once and submit only the moving points.
        assert.deepEqual(still, { triangles: 0, draws: 1, blits: 1 });
        assert.equal(preview.blits, 0);
      }
      await p.emulateMedia({ reducedMotion: "reduce" });
      const sweep = await p.evaluate(() => {
        const surface = document.getElementById("world");
        window.measureSurface = true;
        const widths = [],
          outputs = [];
        for (let i = 0; i < 14; i++) {
          window.submittedWidth = 0;
          surface.dispatchEvent(
            new WheelEvent("wheel", {
              deltaY: i % 2 ? 18 : -18,
              clientX: innerWidth / 2,
              clientY: innerHeight / 2,
              cancelable: true,
            }),
          );
          frame(125);
          widths.push(window.submittedWidth);
          outputs.push(surface.width);
        }
        // Jump directly to alternating stations at the same slow rate.
        // Their labels need the normal preview budget even after a
        // sustained, slow wheel movement has reduced the motion scale.
        const cuts = [];
        for (let i = 0; i < 16; i++) {
          window.submittedWidth = 0;
          history.replaceState(null, "", i % 2 ? "#flight/1" : "#flight/3");
          window.onhashchange();
          frame(125);
          cuts.push(window.submittedWidth);
        }
        window.measureSurface = false;
        frame(300);
        for (let i = 0; i < 9; i++) frame(34);
        return { widths, cuts, outputs, settled: surface.width };
      });
      assert(sweep.widths.every((n) => n > 0));
      assert(sweep.widths[12] < sweep.widths[0] * 0.79, JSON.stringify(sweep));
      assert(
        sweep.cuts.every((n) => n === sweep.widths[0]),
        JSON.stringify(sweep),
      );
      assert.deepEqual(
        sweep.outputs,
        sweep.widths,
        "direct motion avoids enlarging a second image",
      );
      assert.equal(sweep.settled, width);
      await p.emulateMedia({ reducedMotion: "no-preference" });
      if (width === 344) {
        const sizes = await p.evaluate(() => {
          const el = (id) => document.getElementById(id);
          el("home").click();
          frame(1500);
          frame(520);
          el("ride").click();
          return [410, 1070, 1180, 1300, 1700].map((dt) => {
            frame(dt);
            return el("world").width;
          });
        });
        assert.deepEqual(
          sizes,
          new Array(5).fill(width),
          "keep token packet lettering at the native pixel scale",
        );
      }
      console.log("125 ms frames", sweep);
      console.log(
        width,
        "maximum image delta after a real present",
        Math.max(...checks.map((x) => x.delta)),
        "preview and full triangle counts",
        checks.map((x) => [x.preview.triangles, x.complete.triangles]),
      );
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
