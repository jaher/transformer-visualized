const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    for (const width of [1360, 344]) {
      const p = await browser.newPage({
        viewport: { width, height: width === 1360 ? 850 : 790 },
        deviceScaleFactor: 1,
        reducedMotion: "no-preference",
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 270));
      });
      await p.addInitScript(() => {
        let now = 1000,
          requests = [],
          draws = 0,
          largest = 0,
          view = 0,
          geometry = 0;
        window.requestAnimationFrame = (fn) => requests.push(fn);
        Object.defineProperty(performance, "now", { value: () => now });
        const proto = WebGL2RenderingContext.prototype,
          viewport = proto.viewport;
        proto.viewport = function (x, y, w) {
          view = w;
          return viewport.apply(this, arguments);
        };
        for (const name of [
          "drawArrays",
          "drawElements",
          "drawElementsInstanced",
          "drawArraysInstanced",
        ]) {
          const send = proto[name];
          proto[name] = function () {
            draws++;
            // Ignore points, highlights and the full-size presentation quad.
            const count = arguments[name.includes("Arrays") ? 2 : 1];
            if (arguments[0] === this.TRIANGLES && count > 600)
              geometry = Math.max(geometry, view);
            largest = Math.max(largest, view);
            return send.apply(this, arguments);
          };
        }
        window.frame = (duration, lag = 0) => {
          now += duration;
          largest = draws = geometry = 0;
          const next = requests;
          requests = [];
          for (const fn of next) fn(now - lag);
          return [
            document.querySelector("#world")?.width,
            largest,
            draws,
            geometry,
          ];
        };
        window.start = (selector, lag) => {
          // The browser chooses its next frame timestamp, then a pointer
          // event arrives before animation callbacks begin. Time advances
          // monotonically. Only the age of the frame timestamp changes.
          now += 14;
          document.querySelector(selector).click();
          return frame(3, lag);
        };
      });
      await p.goto(process.argv[2] || "http://localhost:8080/");
      await p.waitForFunction(
        () => {
          if (document.querySelector("#boot")?.hidden) return true;
          frame(50);
          return false;
        },
        null,
        { polling: 60 },
      );
      const records = await p.evaluate(() => {
        const settle = () => {
          frame(1820);
          frame(320);
          return frame(370);
        };
        settle();
        const frames = [];
        for (const [name, lag] of [
          ["Attention", 9],
          ["KV cache", 3],
          ["Feed-forward", 0],
          ["Position", 7],
        ]) {
          const first = start('button[title="' + name + '"]', lag);
          const next = frame(115);
          const rest = settle();
          frames.push({ name, first, next, rest });
        }
        return frames;
      });
      console.log(width, JSON.stringify(records));
      assert.deepEqual(errors, []);
      for (const { name, first, next, rest } of records) {
        assert(first[2] > 4, name + " did not mount");
        assert(
          Math.abs(first[3] - width * 0.58) < 2 && first[1] <= width,
          name + " paid for a full frame before motion",
        );
        assert.equal(first[3], next[3]);
        assert.deepEqual(first.slice(0, 2), next.slice(0, 2));
        assert.equal(rest[0], width);
        assert(rest[2] <= 4);
      }
      await p.close();
    }
  } finally {
    await browser.close();
  }
})();
