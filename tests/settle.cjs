// Launch a fresh Chromium process for every URL and trial. Sync a pixel
// after the loader disappears and each time the full-quality surface is
// redrawn after a wheel input. The per-frame syncs measure latency. Use
// throughput.cjs for batches that can overlap on the CPU and GPU.
const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const urls = process.argv.slice(2),
    trials = +(process.env.TRIALS || 3),
    widths = (process.env.WIDTHS || "1360 344").split(" ").map(Number);
  if (!urls.length) urls.push("http://localhost:8080/");
  const results = {};
  for (const width of widths) {
    for (let i = 0; i < trials; i++) {
      const seq = urls
        .slice(i % urls.length)
        .concat(urls.slice(0, i % urls.length));
      for (const url of seq) {
        const b = await chromium.launch({
          executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
          args: ["--enable-unsafe-swiftshader"],
        });
        try {
          const p = await b.newPage({
            viewport: { width, height: width === 344 ? 790 : 850 },
            deviceScaleFactor: 1,
          });
          const errs = [];
          p.on("pageerror", (e) => errs.push(e.message));
          p.on("console", (m) => {
            if (m.type() === "error") errs.push(m.text().slice(0, 200));
          });
          await p.addInitScript(() => {
            let t,
              direct = false,
              batch = [],
              triangles = 0,
              draws = 0;
            const raf = requestAnimationFrame.bind(window),
              watch = performance.now.bind(performance);
            window.requestAnimationFrame = (fn) => {
              if (direct) return batch.push(fn);
              return raf((u) => (direct ? batch.push(fn) : fn(u)));
            };
            const proto = WebGL2RenderingContext.prototype;
            for (const key of [
              "drawArrays",
              "drawElements",
              "drawArraysInstanced",
              "drawElementsInstanced",
            ]) {
              const draw = proto[key];
              proto[key] = function (...args) {
                draws++;
                if (args[0] === 4)
                  triangles +=
                    (args[key.includes("Arrays") ? 2 : 1] *
                      (key.includes("Instanced") ? args.at(-1) : 1)) /
                    3;
                return draw.apply(this, args);
              };
            }
            window.test = async (count) => {
              const c = document.querySelector("#world"),
                gl = c.getContext("webgl2"),
                a = new Uint8Array(4);
              const sync = () =>
                gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, a);
              sync();
              const first = watch();
              direct = true;
              await new Promise((r) => raf(r));
              t = watch();
              Object.defineProperty(performance, "now", { value: () => t });
              const step = (millis) => {
                t += millis;
                const arr = batch;
                batch = [];
                for (const f of arr) f(t);
                sync();
              };
              step(780);
              step(200);
              let firstMove, firstSettle;
              const values = [],
                preview = [];
              for (let i = -2; i < count; i++) {
                const a = watch();
                c.dispatchEvent(
                  new WheelEvent("wheel", {
                    clientX: innerWidth / 2,
                    clientY: innerHeight / 2,
                    deltaY: i % 2 ? 8 : -8,
                    cancelable: true,
                  }),
                );
                step(17);
                draws = triangles = 0;
                const s = watch();
                step(200);
                const end = watch();
                if (i === -2) {
                  firstMove = +(s - a).toFixed(2);
                  firstSettle = +(end - s).toFixed(2);
                }
                if (i >= 0) {
                  values.push(+(end - s).toFixed(1));
                  preview.push(+(s - a).toFixed(1));
                }
                step(290);
              }
              const median = (x) => x.sort((a, b) => a - b)[x.length >> 1];
              return {
                first: +first.toFixed(1),
                firstMove,
                firstSettle,
                settle: median(values),
                move: median(preview),
                worst: values.at(-1),
                triangles,
                draws,
              };
            };
          });
          await p.goto(url, { waitUntil: "domcontentloaded" });
          await p.waitForFunction(
            () => document.querySelector("#boot")?.hidden,
            null,
            { polling: "raf" },
          );
          const data = await p.evaluate(() => test(7));
          assert(!errs.length, errs.join(" "));
          assert(data.triangles > 20000, String(data.triangles));
          const k = url + " width=" + width;
          (results[k] ||= []).push(data);
          console.log(k, JSON.stringify(data));
        } finally {
          await b.close();
        }
      }
    }
  }
  for (const k of Object.keys(results)) {
    const values = results[k],
      q = {};
    for (const key of Object.keys(values[0]))
      q[key] = values.map((g) => g[key]).sort((a, b) => a - b)[
        values.length >> 1
      ];
    console.log("median", k, JSON.stringify(q));
  }
})();
