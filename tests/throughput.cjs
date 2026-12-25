// This benchmark advances a controlled clock, then waits for WebGL to
// finish. Batch time includes presentation work on the GPU, outside
// the browser's frame scheduling. Pass two sites for interleaved trials.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const contexts = [];
    const errors = [];
    const urls = process.argv.slice(2);
    if (!urls.length) urls.push("http://localhost:8080/");
    for (const url of urls) {
      const p = await b.newPage({
        viewport: { width: 1360, height: 850 },
        deviceScaleFactor: 1,
        hasTouch: true,
      });
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 100));
      });
      await p.addInitScript(() => {
        const watch = performance.now.bind(performance);
        let q = [],
          t = 900;
        window.requestAnimationFrame = (fn) => q.push(fn);
        Object.defineProperty(performance, "now", { value: () => t });
        let seed = 76827;
        Math.random = () =>
          (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
        window.frame = (dt) => {
          t += dt;
          let batch = q;
          q = [];
          for (const f of batch) f(t);
        };
        window.el = (id) => document.getElementById(id);
        let draws = 0,
          tris = 0;
        const proto = WebGL2RenderingContext.prototype;
        for (const name of [
          "drawArrays",
          "drawElements",
          "drawArraysInstanced",
          "drawElementsInstanced",
        ]) {
          const draw = proto[name];
          proto[name] = function (...args) {
            draws++;
            if (args[0] === 4)
              tris +=
                (args[name.includes("Arrays") ? 2 : 1] *
                  (name.includes("Instanced") ? args.at(-1) : 1)) /
                3;
            return draw.apply(this, args);
          };
        }
        window.test = (frames, kind) => {
          const c = el("world"),
            gl = c.getContext("webgl2"),
            buf = new Uint8Array(4);
          const sync = () =>
            gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, buf);
          el("home").click();
          frame(2100);
          frame(230);
          if (kind === "ride") {
            el("ride").click();
            frame(3825);
          }
          function draw(i) {
            if (kind !== "ride")
              c.dispatchEvent(
                new WheelEvent("wheel", {
                  clientX: 680,
                  clientY: 425,
                  deltaY: 4 * Math.sin((i * Math.PI) / 24),
                  cancelable: true,
                }),
              );
            frame(16.67);
          }
          for (let j = -14; j < 0; j++) draw(j);
          sync();
          draws = tris = 0;
          const begin = watch();
          for (let j = 0; j < frames; j++) draw(j);
          sync();
          const ms = (watch() - begin) / frames;
          const result = {
            ms: +ms.toFixed(3),
            draws: draws / frames,
            tris: Math.round(tris / frames),
            width: c.width,
          };
          if (kind === "ride") el("run").click();
          return result;
        };
      });
      await p.goto(url);
      await p.waitForFunction(
        () => {
          if (el("boot")?.hidden) return true;
          frame(100);
          return false;
        },
        null,
        { polling: 65 },
      );
      contexts.push(p);
    }
    const trials = +(process.env.TRIALS || 5);
    for (const kind of (process.env.KINDS || "single ride dual dense").split(
      " ",
    )) {
      if (kind === "dual" || kind === "dense") {
        for (const p of contexts)
          await p.evaluate((kind) => {
            el("settings").click();
            el("architecture").value = "Encoder–decoder";
            el("architecture").dispatchEvent(new Event("change"));
            if (kind === "dense") {
              const label = (i) =>
                Array.from({ length: 16 }, (_, k) => i + (k + 1)).join(" ");
              el("sourceText").value = label("s");
              el("applySource").click();
              el("prompt").value = label("t");
              el("prompt").dispatchEvent(new Event("input"));
            } else el("close").click();
          }, kind);
        await contexts[0].waitForTimeout(620);
      }
      const results = contexts.map(() => []);
      for (let i = -1; i < trials; i++) {
        const seq = contexts.map((_, j) => j);
        if (i % 2 === 1) seq.reverse();
        for (const j of seq) {
          const stats = await contexts[j].evaluate(({ n, k }) => test(n, k), {
            n: i < 0 ? 12 : 72,
            k: kind,
          });
          if (i >= 0) results[j].push(stats);
        }
      }
      console.log(kind);
      for (let j = 0; j < contexts.length; j++) {
        const times = results[j].map((x) => x.ms).sort((a, b) => a - b);
        const { draws, tris, width } = results[j][0];
        console.log(urls[j], {
          trials: times,
          medianMs: times[Math.floor(trials / 2)],
          draws,
          tris,
          width,
        });
      }
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
