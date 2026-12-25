// Measure the browser's presentation cadence and main-thread submission time
// separately. Include stalls between frames in the overall rates.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const query = process.argv[2] || "http://localhost:8080/";
    const fold = !!process.env.FOLD;
    const p = await b.newPage({
      viewport: fold
        ? { width: 344, height: 790 }
        : { width: 1360, height: 850 },
      deviceScaleFactor: Number(process.env.DPR) || 1,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 220));
    });
    await p.addInitScript(() => {
      const raf = window.requestAnimationFrame.bind(window);
      window.samples = [];
      window.requestAnimationFrame = (callback) =>
        raf((t) => {
          const now = performance.now();
          callback(t);
          const cpu = performance.now() - now;
          if (!samples.length || t > samples.at(-1).t)
            samples.push({ t, cpu, now });
        });
    });
    await p.goto(query);
    await p.waitForSelector("#boot", { state: "hidden" });
    await p.waitForTimeout(3200);
    console.log(
      "First callback, next frame and initial stalls in ms",
      await p.evaluate(() =>
        samples.slice(0, 6).map((s) => [Math.round(s.now), +s.cpu.toFixed(1)]),
      ),
    );
    if (process.env.MODE) {
      await p.click("#settings");
      await p.selectOption("#quality", process.env.MODE);
      await p.click("#close");
    }
    const label = process.env.LONG
      ? "one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen"
      : await p.inputValue("#prompt");
    for (let pass = 0; pass < (+process.env.TRIALS || 3); pass++) {
      await p.fill("#prompt", label);
      await p.click("#home");
      await p.waitForTimeout(1700);
      const start = await p.evaluate(() => {
        samples.length = 0;
        document.querySelector("#ride").click();
        return performance.now();
      });
      const until = process.env.FULL ? 16500 : 8100;
      await p.waitForTimeout(until + 50);
      const times = await p.evaluate(() => samples);
      const report = (name, lo, hi) => {
        const rows = times.filter(
          (s) => s.now >= start + lo && s.now < start + hi,
        );
        const quantile = (list, q) =>
          +list
            .sort((a, b) => a - b)
            [Math.floor(q * (list.length - 1))].toFixed(1);
        const gaps = rows.slice(1).map((s, i) => s.t - rows[i].t);
        const cpu = rows.map((s) => s.cpu);
        assert(rows.length >= 2);
        console.log(pass + 1, name, {
          fps: +(
            ((rows.length - 1) * 1000) /
            (rows.at(-1).t - rows[0].t)
          ).toFixed(1),
          p50ms: quantile(gaps, 0.5),
          p95ms: quantile(gaps, 0.95),
          maxms: quantile(gaps, 1),
          mainThread95: quantile(cpu, 0.95),
          stallsOver50ms: gaps.filter((g) => g > 50).length,
        });
      };
      report("approach", 0, 4200);
      report("inside", 4200, 7300);
      if (until > 8100) report("exit", 7300, 16500);
      report("total", 0, until);
      if (await p.locator("#scrub").isVisible()) await p.click("#run");
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
