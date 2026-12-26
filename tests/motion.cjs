// Measure a real-time three-second wheel interaction in the overview.
// Reverse URL order between trials to reduce warm-cache bias.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage({
      viewport: process.env.FOLD
        ? { width: 344, height: 790 }
        : { width: 1360, height: 850 },
      deviceScaleFactor: 1,
    });
    const urls = process.argv.slice(2);
    if (!urls.length) urls.push("http://localhost:8080/");
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() => {
      const list = [];
      const raf = requestAnimationFrame.bind(window);
      let last,
        active = false,
        draws = 0,
        triangles = 0;
      function tick(t) {
        if (active && last) list.push(t - last);
        last = t;
        raf(tick);
      }
      raf(tick);
      const proto = WebGL2RenderingContext.prototype;
      for (const name of [
        "drawArrays",
        "drawElements",
        "drawArraysInstanced",
        "drawElementsInstanced",
      ]) {
        const draw = proto[name];
        proto[name] = function (...v) {
          draws++;
          if (v[0] === 4)
            triangles +=
              (v[name.includes("Arrays") ? 2 : 1] *
                (name.includes("Instanced") ? v.at(-1) : 1)) /
              3;
          return draw.apply(this, v);
        };
      }
      window.wheel = async function () {
        const canvas = document.querySelector("#world");
        return new Promise((resolve) => {
          raf(() => {
            list.length = 0;
            active = true;
            const start = performance.now();
            draws = triangles = 0;
            const timer = setInterval(() => {
              const t = performance.now() - start;
              canvas.dispatchEvent(
                new WheelEvent("wheel", {
                  deltaY: Math.sin(t * 0.003) * 5,
                  clientX: innerWidth / 2,
                  clientY: innerHeight / 2,
                  cancelable: true,
                }),
              );
            }, 32);
            setTimeout(() => {
              clearInterval(timer);
              active = false;
              const end = performance.now();
              const dt = end - start;
              const frames = list.length;
              // A blocked presentation can delay the timer itself. Include
              // that last interval in the gap distribution, without treating
              // the timer as a rendered frame.
              const tail = Math.max(0, end - Math.max(start, last ?? start));
              list.push(tail);
              list.sort((a, b) => a - b);
              resolve({
                fps: +((frames * 1000) / dt).toFixed(2),
                tail: tail.toFixed(2),
                worst: list.at(-1).toFixed(2),
                p95: list[Math.floor(list.length * 0.95)].toFixed(2),
                draws: +(draws / frames).toFixed(2),
                tris: Math.round(triangles / frames),
              });
            }, 3100);
          });
        });
      };
    });
    for (let k = 0; k < +(process.env.TRIALS || 3); k++) {
      for (const url of k % 2 ? urls.slice().reverse() : urls) {
        await p.goto(url);
        await p.waitForSelector("#boot", { state: "hidden" });
        await p.waitForTimeout(2000);
        const data = await p.evaluate(() => wheel());
        assert(
          data.fps > 0 && data.draws > 2 && data.tris > 100,
          JSON.stringify(data),
        );
        assert(+data.tail >= 0 && +data.worst >= +data.tail);
        console.log(url, JSON.stringify(data));
      }
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
