// The existing restore test checks continuity over real time. This one
// deliberately loses the context while surfaces are changing size and
// repeats the cycle before the restored resources have been replaced.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const url = process.argv[2] || "http://localhost:8080/";
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
  });
  try {
    for (const instanced of [false, true]) {
      const p = await b.newPage({
        viewport: { width: 1360, height: 850 },
        reducedMotion: "reduce",
        deviceScaleFactor: 1,
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (
          m.type() === "error" ||
          /INVALID_OPERATION|INVALID_VALUE|INVALID_ENUM/.test(m.text())
        )
          errors.push(m.text().slice(0, 220));
      });
      await p.addInitScript((instanced) => {
        let t = 800,
          pending = [],
          epoch = 0;
        // Sample the latest submission from this GL context while the
        // buffer is valid. Reduced motion can skip idle submissions.
        let drew = false;
        const measure = () => {
          const canvas = el("world");
          const tiny = document.createElement("canvas");
          tiny.width = 64;
          tiny.height = 48;
          const ctx = tiny.getContext("2d");
          ctx.drawImage(canvas, 0, 0, 64, 48);
          const lit = ctx
            .getImageData(0, 0, 64, 48)
            .data.filter((x, i) => i % 4 !== 3 && x > 110).length;
          window.presentedLights = lit;
        };
        window.step = (dt) => {
          t += dt;
          drew = false;
          let q = pending;
          pending = [];
          for (const f of q) f(t);
          if (drew) measure();
        };
        window.requestAnimationFrame = (f) => pending.push(f);
        Object.defineProperty(performance, "now", { value: () => t });
        window.el = (id) => document.getElementById(id);
        const proto = WebGL2RenderingContext.prototype;
        for (const name of [
          "drawArrays",
          "drawElements",
          "drawArraysInstanced",
          "drawElementsInstanced",
        ]) {
          const draw = proto[name];
          proto[name] = function (...args) {
            drew = true;
            return draw.apply(this, args);
          };
        }
        if (instanced) {
          const ext = proto.getExtension;
          proto.getExtension = function (name) {
            return name === "WEBGL_debug_renderer_info"
              ? null
              : ext.apply(this, arguments);
          };
        }
        // Ensure the test fails even if a library consumes the GL error.
        const owners = new WeakMap();
        window.stale = [];
        document.addEventListener(
          "webglcontextrestored",
          () => {
            epoch++;
            window.presentedLights = 0;
          },
          true,
        );
        for (const type of [
          "Texture",
          "Framebuffer",
          "Renderbuffer",
          "VertexArray",
          "Buffer",
          "Program",
        ]) {
          const add = proto["create" + type],
            del = proto["delete" + type];
          proto["create" + type] = function () {
            const obj = add.apply(this, arguments);
            if (obj) owners.set(obj, epoch);
            return obj;
          };
          proto["delete" + type] = function (obj) {
            if (owners.has(obj) && owners.get(obj) !== epoch)
              stale.push([type, owners.get(obj), epoch]);
            return del.apply(this, arguments);
          };
        }
      }, instanced);
      await p.goto(url + "#node/attention-gqa");
      const ready = () =>
        p.waitForFunction(
          () => {
            if (el("boot").hidden) return true;
            step(50);
            return false;
          },
          null,
          { polling: 90, timeout: 25000 },
        );
      await ready();
      const settle = () =>
        p.evaluate(() => {
          step(760);
          for (let i = 0; i < 10; i++) step(34);
          const canvas = el("world"),
            gl = canvas.getContext("webgl2");
          const lit = window.presentedLights;
          return { err: gl.getError(), stale: stale.slice(0, 4), lit };
        });
      await settle();
      const initial = await p.innerText("#content h2");
      for (const stage of [
        "refinement",
        "zoom",
        "resize",
        "prompt",
        "paused",
      ]) {
        const at = await p.evaluate((stage) => {
          const c = el("world"),
            gl = c.getContext("webgl2");
          if (stage === "refinement" || stage === "zoom") {
            c.dispatchEvent(
              new WheelEvent("wheel", {
                clientX: 510,
                clientY: 400,
                deltaY: 4,
                cancelable: true,
              }),
            );
            step(14);
            if (stage === "refinement") step(195);
          }
          if (stage === "paused") {
            el("hold").click();
            step(30);
          }
          const result = {
            err: gl.getError(),
            step: el("scrub").value,
            width: c.width,
          };
          window.loss = gl.getExtension("WEBGL_lose_context");
          loss.loseContext();
          return result;
        }, stage);
        assert.equal(at.err, 0);
        if (!instanced && stage === "zoom") assert(at.width < 1360);
        await p.waitForFunction(() => !el("boot").hidden, null, {
          polling: 80,
        });
        if (stage === "resize")
          await p.setViewportSize({ width: 344, height: 790 });
        if (stage === "paused")
          await p.setViewportSize({ width: 1360, height: 850 });
        await p.evaluate(() => step(180));
        await p.evaluate(() => loss.restoreContext());
        await ready();
        if (stage === "prompt") {
          await p.evaluate(() => {
            el("close").click();
            el("home").click();
            el("prompt").value = "A different world";
            el("run").click();
          });
        }
        const result = await settle();
        console.log(
          instanced ? "instanced" : "merged",
          stage,
          at.width,
          result,
        );
        assert.deepEqual(result.stale, []);
        assert.equal(result.err, 0);
        assert(result.lit > 25);
        if (stage === "paused") {
          assert.equal(await p.inputValue("#scrub"), at.step);
          assert.equal(await p.inputValue("#prompt"), "A different world");
        } else if (stage !== "prompt")
          assert.equal(await p.innerText("#content h2"), initial);
        assert.deepEqual(errors, []);
      }
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
