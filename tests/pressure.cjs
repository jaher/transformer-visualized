const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { mkdirSync } = require("node:fs");
mkdirSync("/tmp/proof", { recursive: true });
// Replay identical camera and packet frames. The GL driver tells us
// how many solid boxes were submitted as instances before and after.
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    for (const [w, path] of [
      [1360, "0"],
      [344, "dual"],
    ]) {
      const p = await browser.newPage({
        viewport: { width: w, height: w === 344 ? 790 : 850 },
        hasTouch: true,
        deviceScaleFactor: 1,
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 250));
      });
      await p.addInitScript(require("./packet-probe.cjs"));
      await p.addInitScript(() => {
        const gl = WebGL2RenderingContext.prototype;
        const real = gl.getExtension,
          draw = gl.drawElementsInstanced;
        gl.getExtension = function (key) {
          return key === "WEBGL_debug_renderer_info"
            ? null
            : real.apply(this, arguments);
        };
        gl.drawElementsInstanced = function (mode, n, type, offset, count) {
          if (mode === this.TRIANGLES && n === 36) {
            window.boxes += count;
            window.largest = Math.max(
              window.largest,
              this.getParameter(this.VIEWPORT)[2],
            );
          }
          return draw.apply(this, arguments);
        };
        window.readPose = true;
        window.el = (id) => document.getElementById(id);
      });
      const url =
        (process.argv[2] || "http://localhost:8080/") + "#flight/" + path;
      async function record(auto) {
        await p.goto(url);
        await p.waitForFunction(
          () => {
            if (el("boot")?.hidden) return true;
            advance(30);
            return false;
          },
          null,
          { polling: 80 },
        );
        const result = await p.evaluate((auto) => {
          if (!auto) {
            el("settings").click();
            const q = el("quality");
            q.value = "Cinematic";
            q.dispatchEvent(new Event("change"));
            el("close").click();
          }
          advance(3600);
          el("ride").click();
          const log = [];
          for (let i = 0; i < 34; i++) {
            window.boxes = 0;
            window.largest = 0;
            advance(i ? 54 : 3250);
            log.push([
              boxes,
              pose.view.slice(),
              buffer,
              el("scrub").valueAsNumber,
              window.largest,
            ]);
          }
          return log;
        }, auto);
        await p.screenshot({
          path: "/tmp/proof/rebatch-" + w + "-" + auto + ".png",
        });
        await p.evaluate(() => el("run").click());
        return result;
      }
      const reference = await record(false);
      // Keep the same browser process but initialize a fresh model.
      await p.goto("about:blank");
      await p.addInitScript(() => {
        const gl = WebGL2RenderingContext.prototype;
        const get = gl.getParameter;
        gl.getParameter = function (key) {
          if (key === this.RENDERER) return "Generic GPU";
          return get.apply(this, arguments);
        };
      });
      const adapt = await record(true);
      const start = Math.max(...reference.map((row) => row[0]));
      assert(start > 600);
      const threshold = start * 0.32;
      const change = adapt.findIndex((row, i) => i > 0 && row[4] < w * 0.69);
      assert(
        change >= 12,
        "Unexpected switch at " + change + " · " + adapt.map((a) => a[4]),
      );
      for (let i = 0; i < reference.length; i++) {
        const [draws, matrix, vector, progress] = reference[i];
        const [instances, view, packet, clock] = adapt[i];
        if (i) assert(draws > threshold);
        assert(instances < threshold);
        if (i > change) assert(adapt[i][4] < w * 0.69);
        assert.deepEqual(matrix, view);
        assert.deepEqual(packet, vector);
        assert.equal(progress, clock);
      }
      // A second pass should still use the compact geometry.
      const replay = await p.evaluate(() => {
        el("prompt").value += " bright";
        el("ride").click();
        window.boxes = 0;
        advance(4750);
        return [boxes, el("scrub").hidden, buffer?.length];
      });
      assert(
        replay[0] < threshold && !replay[1] && replay[2] > 0,
        replay.join(),
      );
      assert.deepEqual(errors, []);
      await p.close();
      console.log(
        w,
        reference.length,
        "packet and camera matches. Reduced resolution on frame",
        change,
        "with",
        start,
        "vs",
        adapt.at(-1)[0],
        "box instances",
      );
    }
  } finally {
    await browser.close();
  }
})();
