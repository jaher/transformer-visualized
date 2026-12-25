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
    await p.goto(
      (process.argv[2] || "http://localhost:8080/") + "#node/attention-gqa",
    );
    await p.waitForSelector("#boot", { state: "hidden" });
    await p.waitForSelector("#content h2");
    await p.waitForTimeout(700);
    const snapshot = () =>
      p.evaluate(
        () =>
          new Promise((resolve) =>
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
            }),
          ),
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
    await restore();
    assert((await step()) > t);
    await p.click("#hold");
    const frozen = await step();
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
