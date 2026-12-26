const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
  });
  try {
    const p = await b.newPage({
      viewport: { width: 1360, height: 850 },
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(18000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 310));
    });
    // Model a driver spending 12 seconds compiling on the first frame
    // after context creation without keeping a test CPU busy for 12 s.
    await p.addInitScript(() => {
      const now = performance.now.bind(performance);
      const request = window.requestAnimationFrame.bind(window);
      let cold = 0;
      Object.defineProperty(performance, "now", { value: () => now() + cold });
      window.requestAnimationFrame = (fn) => request((t) => fn(t + cold));
      // A second driver stall can block the first frame after the
      // restore banner disappears, even after the context is ready.
      window.jumpAfterReveal = () => {
        cold += 4100;
      };
      window.jumpAfterContext = () => {
        cold += 12000;
      };
    });
    await p.goto(
      (process.argv[2] || "http://localhost:8080/") + "#node/attention-gqa",
    );
    await p.waitForSelector("#boot", { state: "hidden" });
    await p.waitForSelector("#content h2");
    await p.waitForTimeout(700);
    const snapshot = () =>
      p.evaluate(
        () =>
          new Promise((resolve) => {
            // At rest an unpreserved drawing buffer is empty. Refresh
            // the current view, then sample that frame before presentation.
            dispatchEvent(new Event("resize"));
            requestAnimationFrame(() => {
              const c = document.querySelector("#world"),
                t = document.createElement("canvas");
              t.width = 85;
              t.height = 53;
              const ctx = t.getContext("2d");
              ctx.imageSmoothingQuality = "high";
              ctx.drawImage(c, 0, 0, t.width, t.height);
              const data = Array.from(
                ctx.getImageData(0, 0, t.width, t.height).data,
              ).filter((_, i) => i % 4 !== 3);
              resolve({ data, err: c.getContext("webgl2").getError() });
            });
          }),
      );
    const lose = async () => {
      await p.evaluate(() => {
        const gl = document.querySelector("#world").getContext("webgl2");
        window.loss = gl.getExtension("WEBGL_lose_context");
        loss.loseContext();
      });
      await p.waitForSelector("#boot");
      assert.match(await p.innerText("#boot"), /Restoring/);
    };
    const restore = async () => {
      await p.evaluate(() => loss.restoreContext());
      await p.waitForSelector("#boot", { state: "hidden" });
      await p.waitForTimeout(480);
      assert.deepEqual(errors, []);
    };
    const before = await snapshot(),
      title = await p.innerText("#content h2");
    await lose();
    await p.waitForTimeout(275);
    await restore();
    const after = await snapshot();
    const diff =
      before.data.reduce((sum, x, i) => sum + Math.abs(x - after.data[i]), 0) /
      before.data.length;
    console.log("Station image change after restore (0–255)", diff);
    assert.equal(before.err, 0);
    assert.equal(after.err, 0);
    assert(Math.max(...after.data) > 155 && diff < 8);
    assert.equal(await p.innerText("#content h2"), title);
    await p.click("#close");
    await p.click("#home");
    await p.fill("#prompt", "these words must remain");
    await p.click("#run");
    const step = () => p.locator("#scrub").evaluate((el) => el.valueAsNumber);
    await p.waitForFunction(
      () => document.getElementById("scrub").valueAsNumber > 80,
    );
    await lose();
    const t = await step();
    await p.waitForTimeout(730);
    assert.equal(await step(), t);
    await p.evaluate(() => {
      const world = document.querySelector("#world");
      const banner = document.querySelector("#boot");
      const record = new MutationObserver(() => {
        if (banner.hidden) {
          const progress = document.querySelector("#scrub");
          window.atReveal = progress.hidden ? null : progress.valueAsNumber;
          record.disconnect();
          window.jumpAfterReveal();
          // Hold on the first visible advance. Waiting for an automation
          // round trip can miss the entire pass on a contended renderer.
          function pauseAtNext() {
            if (progress.hidden) return;
            if (progress.valueAsNumber > window.atReveal + 10) {
              document.getElementById("hold").click();
              return;
            }
            requestAnimationFrame(pauseAtNext);
          }
          if (!progress.hidden) requestAnimationFrame(pauseAtNext);
        }
      });
      record.observe(banner, { attributes: true, attributeFilter: ["hidden"] });
      world.addEventListener("webglcontextrestored", window.jumpAfterContext, {
        once: true,
      });
    });
    await restore();
    const visible = await p.evaluate(() => window.atReveal);
    console.log(
      "First visible step after a cold restart",
      visible,
      "previous",
      t,
    );
    assert(
      visible !== null && Math.abs(visible - t) <= 10,
      "Playback skipped visible steps during shader setup",
    );
    await p.waitForFunction(
      () => document.querySelector("#hold").textContent === "▶",
    );
    const frozen = await step();
    console.log("First visible advance", frozen - visible, "per 1000");
    assert(
      frozen > t && frozen - visible <= 30,
      "Post-recovery compilation skipped part of the pass",
    );

    await lose();
    await p.setViewportSize({ width: 344, height: 790 });
    await p.waitForTimeout(240);
    await restore();
    assert.equal(await step(), frozen);
    assert.equal(await p.inputValue("#prompt"), "these words must remain");
    await p.click("#hold");
    await p.waitForFunction(
      (x) => document.querySelector("#scrub").valueAsNumber > x,
      frozen,
    );
    await p.click("#run");
    await p.click('[title="KV cache"]');
    await p.click("#inspect");
    assert.equal(await p.inputValue("#section"), "KV cache");
    assert.deepEqual(errors, []);
    console.log(
      "WebGL restored after station, running pass and paused fold resize",
    );
  } finally {
    await b.close();
  }
})();
