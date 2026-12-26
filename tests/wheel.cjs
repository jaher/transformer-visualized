const { chromium } = require("playwright");
const assert = require("node:assert/strict");
// Apply the same wheel gesture at two callback rates. Only the time after
// each new pose changes. The intermediate callbacks reuse that pose.
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    for (const width of [1360, 344]) {
      const p = await browser.newPage({
        viewport: { width, height: width === 344 ? 790 : 850 },
        deviceScaleFactor: 1,
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 264));
      });
      await p.addInitScript(require("./packet-probe.cjs"));
      await p.goto(
        (process.argv[2] || "http://localhost:8080/") +
          "#flight/dual?view=1&architecture=Encoder%E2%80%93decoder&norm=LayerNorm&pose=-9.77285,6.20372,-9.258095,-2.08,0.56,0.25",
      );
      await p.waitForFunction(
        () => {
          if (document.getElementById("boot")?.hidden) return true;
          advance(40);
          return false;
        },
        null,
        { polling: 70 },
      );
      const result = await p.evaluate(() => {
        advance(2260);
        advance(410);
        const c = document.querySelector("#world");
        function series(gap, samples = 28) {
          const widths = [];
          for (let i = 0; i < samples; i++) {
            c.dispatchEvent(
              new WheelEvent("wheel", {
                deltaY: i % 2 ? -5 : 5,
                clientX: innerWidth / 2,
                clientY: innerHeight / 2,
                cancelable: true,
              }),
            );
            advance(17);
            for (const duration of [gap].flat()) advance(duration);
            widths.push(c.width);
          }
          advance(520);
          advance(310);
          return { widths, settled: c.width };
        }
        return {
          fast: series(16),
          slow: series(40),
          // A stall can outlast the normal 160 ms settling interval. Repeated
          // wheel input still needs the lower-cost motion preview.
          blocked: series(190, 12),
          late: series(295, 8),
          // Two traces from sustained wheel input. A reused callback
          // before a stall used to clear the gesture too soon.
          skipped: series([17, 300], 4),
          long: series(550, 4),
          // Permit only one extension, even if another callback is late.
          finished: series([17, 300, 117], 2),
          normal: series([35, 35, 35, 35, 35], 2),
          suspended: series(640, 2),
        };
      });
      const { fast, slow } = result;
      assert.deepEqual(errors, []);
      console.log(
        width,
        fast.widths[0],
        slow.widths.at(-1),
        "first reduction",
        slow.widths.findIndex((w) => w < slow.widths[0]),
      );
      assert.equal(fast.settled, width);
      assert.equal(slow.settled, width);
      assert(fast.widths.every((w) => w === fast.widths[0]));
      assert(slow.widths.slice(0, 17).every((w) => w === fast.widths[0]));
      assert(slow.widths.at(-1) < 0.92 * fast.widths[0]);
      const { blocked, late, suspended } = result;
      for (const { widths, settled } of [
        blocked,
        late,
        result.skipped,
        result.long,
      ]) {
        assert(
          widths.every((w) => w < width),
          "Early full frame " + widths,
        );
        assert.equal(settled, width);
      }
      assert(
        blocked.widths.at(-1) < blocked.widths[0],
        "Missed sustained overload",
      );
      for (const { widths, settled } of [
        suspended,
        result.finished,
        result.normal,
      ]) {
        assert(
          widths.every((w) => w === width),
          "Late recovery " + widths,
        );
        assert.equal(settled, width);
      }
      console.log(
        width,
        blocked.widths[0],
        blocked.widths.at(-1),
        "No full redraws between delayed events. Restored after suspension.",
      );
      await p.emulateMedia({ reducedMotion: "reduce" });
      const reduced = await p.evaluate(() => {
        const canvas = document.getElementById("world");
        const samples = [];
        for (const delay of [190, 240, 295, 550]) {
          canvas.dispatchEvent(
            new WheelEvent("wheel", {
              deltaY: 5,
              clientX: innerWidth / 2,
              clientY: innerHeight / 2,
              cancelable: true,
            }),
          );
          advance(17);
          samples.push(canvas.width);
          advance(delay);
          samples.push(canvas.width);
          advance(350);
        }
        return samples;
      });
      for (let j = 0; j < reduced.length; j += 2) {
        assert(reduced[j] < width);
        assert.equal(reduced[j + 1], width);
      }
      assert.deepEqual(errors, []);
      console.log(width, "Reduced motion settled on its first idle callback");
      await p.close();
    }
  } finally {
    await browser.close();
  }
})();
