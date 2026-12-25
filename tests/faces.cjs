const { chromium } = require("playwright");
const assert = require("node:assert/strict");
// Check the selected station in the actual raster. Rays alone cannot detect
// foreground geometry hiding the label. Measure the amber selection stripe.
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage({
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 250));
    });
    await p.addInitScript(() => {
      let queue = [],
        t = 12000;
      Object.defineProperty(performance, "now", { value: () => t });
      window.requestAnimationFrame = (fn) => queue.push(fn);
      window.paint = () => {
        t += 300;
        const funcs = queue;
        queue = [];
        for (const fn of funcs) fn(t);
      };
    });
    await p.goto(process.argv[2] || "http://localhost:8080/");
    await p.waitForFunction(
      () => {
        if (document.querySelector("#boot")?.hidden) return true;
        paint();
        return false;
      },
      undefined,
      { polling: 100 },
    );
    await p.evaluate(() => {
      document.getElementById("search").click();
      window.links = [...document.querySelectorAll("#matches a")].map(
        (e) => e.hash,
      );
    });
    const n = 256;
    for (const [width, height] of [
      [1360, 850],
      [344, 790],
    ]) {
      await p.setViewportSize({ width, height });
      await p.waitForTimeout(100);
      const values = [],
        centers = await require("./centers.cjs")(width, height);
      for (let k = 0; k < n; k += 8) {
        values.push(
          ...(await p.evaluate(
            ({ k, n, width, height, centers }) => {
              const gl = document.getElementById("world").getContext("webgl2");
              const report = [];
              for (const hash of links.slice(k, Math.min(k + 8, n))) {
                history.replaceState(null, "", hash);
                window.onhashchange();
                paint();
                const { clientX: x, clientY: y } = centers[hash];
                if (document.elementFromPoint(x, y)?.id !== "world")
                  throw Error(
                    "Covered by a control " + hash + " " + x + "," + y,
                  );
                const c = document.getElementById("world"),
                  tip = document.getElementById("tip");
                c.dispatchEvent(
                  new PointerEvent("pointermove", { clientX: x, clientY: y }),
                );
                if (
                  tip.hidden ||
                  tip.textContent !==
                    document.querySelector("#content h2").textContent
                )
                  throw Error("Wrong ray hit " + hash);
                const w = Math.round((gl.drawingBufferWidth * 130) / width);
                const h = Math.round((gl.drawingBufferHeight * 132) / height);
                const px = new Uint8Array(w * h * 4);
                gl.readPixels(
                  Math.floor((x / width) * gl.drawingBufferWidth - w * 0.5),
                  Math.floor(
                    (1 - y / height) * gl.drawingBufferHeight - h * 0.5,
                  ),
                  w,
                  h,
                  gl.RGBA,
                  gl.UNSIGNED_BYTE,
                  px,
                );
                let lit = 0;
                for (let i = 0; i < px.length; i += 4) {
                  const [r, g, b] = [px[i], px[i + 1], px[i + 2]];
                  if (r > 160 && g > 70 && g < r * 0.946 && b < g * 0.83) lit++;
                }
                report.push({ hash, lit, frac: lit / (w * h), w, h });
              }
              return report;
            },
            { k, n, width, height, centers },
          )),
        );
      }
      const small = values.filter((v) => v.frac < 0.016);
      assert.equal(values.length, 256);
      assert.equal(small.length, 0, JSON.stringify(small.slice(0, 4)));
      console.log(
        width,
        values.length,
        "visible station plates, correct ray hits and clear controls passed",
      );
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
