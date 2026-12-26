// Render identical camera poses using each geometry path. Chromium's
// software GL still executes both variants of the GLSL in this test.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
fs.mkdirSync("/tmp/proof", { recursive: true });
async function record(browser, instanced, width) {
  const p = await browser.newPage({
    viewport: { width, height: width === 344 ? 790 : 850 },
    deviceScaleFactor: 1,
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 540));
  });
  await p.addInitScript((instanced) => {
    const gl = WebGL2RenderingContext.prototype;
    const ext = gl.getExtension,
      draw = gl.drawElementsInstanced;
    gl.getExtension = function (name) {
      return instanced && name === "WEBGL_debug_renderer_info"
        ? null
        : ext.apply(this, arguments);
    };
    window.boxes = 0;
    gl.drawElementsInstanced = function (mode, count, type, offset, n) {
      if (mode === this.TRIANGLES && count === 36) window.boxes += n;
      return draw.apply(this, arguments);
    };
    let pending = [],
      now = 1000,
      seed = 74982;
    Math.random = () =>
      (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
    window.requestAnimationFrame = (cb) => pending.push(cb);
    Object.defineProperty(performance, "now", { value: () => now });
    window.capture = (time) => {
      now = time;
      const batch = pending;
      pending = [];
      for (const fn of batch) fn(now);
    };
  }, instanced);
  await p.goto(process.argv[2] || "http://localhost:8080/");
  await p.waitForFunction(
    () => {
      if (document.querySelector("#boot")?.hidden) return true;
      capture(1000);
      return false;
    },
    null,
    { polling: 80 },
  );
  await p.evaluate(() => {
    document.querySelector("#settings").click();
    const q = document.querySelector("#quality");
    q.value = "Cinematic";
    q.dispatchEvent(new Event("change"));
    document.querySelector("#close").click();
    capture(1320);
    document.querySelector("#ride").click();
  });
  const frames = [];
  for (const time of [0, 7410, 11600]) {
    const { data, png, error, count } = await p.evaluate((time) => {
      // At t=0 the opening frame can be reused from the boot draw.
      // Measure both moving poses independently of the initial submission.
      if (time !== 0) window.boxes = 0;
      capture(1320 + time);
      const c = document.querySelector("#world"),
        tiny = document.createElement("canvas");
      tiny.width = innerWidth === 344 ? 86 : 170;
      tiny.height = innerWidth === 344 ? 198 : 106;
      const ctx = tiny.getContext("2d");
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(c, 0, 0, tiny.width, tiny.height);
      return {
        png: c.toDataURL().split(",")[1],
        data: Array.from(
          ctx.getImageData(0, 0, tiny.width, tiny.height).data,
        ).filter((_, i) => i % 4 !== 3),
        error: c.getContext("webgl2").getError(),
        count: window.boxes,
      };
    }, time);
    assert.equal(error, 0);
    assert.deepEqual(errors, []);
    assert.equal(
      count > 1000,
      instanced,
      "expected geometry path, observed " + count + " instances",
    );
    assert(
      Math.max(...data) > 170 &&
        data.reduce((a, b) => a + b) / data.length > 12,
      "empty frame at " + time,
    );
    fs.writeFileSync(
      "/tmp/proof/" +
        (width === 344 ? "fold-" : "") +
        (instanced ? "instanced" : "merged") +
        "-flight-" +
        time +
        ".png",
      Buffer.from(png, "base64"),
    );
    frames.push(data);
  }
  await p.close();
  return frames;
}
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
  });
  try {
    for (const width of [1360, 344]) {
      const a = await record(browser, false, width),
        b = await record(browser, true, width);
      const errors = a.map(
        (data, i) =>
          data.reduce((e, x, j) => e + Math.abs(x - b[i][j]), 0) / data.length,
      );
      // Slightly different beacon lighting and precision in bloom are expected.
      console.log(
        width,
        "Merged vs instanced mean absolute RGB difference (0–255)",
        errors,
      );
      // The second shot looks lengthwise along the rails. Missing
      // light-strip sidewalls used to move its mean difference above 7.
      assert(errors.every((d) => d < 2));
      assert(errors[1] < 0.5, "open rails in the tracking shot");
    }
  } finally {
    await browser.close();
  }
})();
