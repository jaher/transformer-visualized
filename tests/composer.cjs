const { chromium } = require("playwright");
const assert = require("node:assert/strict");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage({
      hasTouch: true,
      deviceScaleFactor: 1,
      viewport: { width: 344, height: 790 },
      reducedMotion: "reduce",
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 220));
    });
    await p.goto(process.argv[2] || "http://localhost:8080/");
    await p.waitForSelector("#boot", { state: "hidden" });
    const input = p.locator("#prompt"),
      loop = p.locator("#loop"),
      run = p.locator("#run");
    const toggle = async (on) => {
      await loop.tap();
      assert.equal(await loop.getAttribute("aria-pressed"), String(on));
    };
    await toggle(true);
    const initial = await input.inputValue();
    for (const [width, height] of [
      [1360, 850],
      [320, 568],
      [344, 790],
      [375, 667],
      [540, 720],
      [820, 630],
      [812, 375],
      [490, 390],
      [620, 385],
      [720, 365],
      [568, 320],
      [344, 790],
    ]) {
      await p.setViewportSize({ width, height });
      await p.waitForFunction(() => document.fonts.status === "loaded");
      const result = await p.evaluate(
        () =>
          new Promise((r) =>
            requestAnimationFrame(() =>
              requestAnimationFrame(() => {
                const ids = ["prompt", "run", "ride", "phase", "loop", "fps"];
                const field = document.getElementById("prompt");
                const boxes = ids.map((id) =>
                  document.getElementById(id).getBoundingClientRect(),
                );
                const overlaps = [];
                for (const [i, a] of boxes.entries()) {
                  if (
                    a.x < 0 ||
                    a.y < 0 ||
                    a.right > innerWidth + 0.1 ||
                    a.bottom > innerHeight + 0.1
                  )
                    overlaps.push(ids[i]);
                  for (const [j, b] of boxes.entries())
                    if (
                      i < j &&
                      a.width &&
                      b.width &&
                      a.left < b.right &&
                      a.right > b.left &&
                      a.bottom > b.top &&
                      a.top < b.bottom
                    )
                      overlaps.push(ids[i] + "-" + ids[j]);
                }
                r([
                  field.clientWidth,
                  field.scrollWidth,
                  field.clientHeight,
                  field.scrollHeight,
                  overlaps,
                ]);
              }),
            ),
          ),
      );
      const [w, s, h, v, overlaps] = result;
      console.log(width, height, ...result);
      assert.equal(await loop.getAttribute("aria-pressed"), "true");
      assert.equal(await input.inputValue(), initial);
      assert(w >= s && h >= v);
      assert.deepEqual(overlaps, []);
    }
    await toggle(false);
    await p.screenshot({ path: "/tmp/proof/prompt-344.png" });
    const words =
      "A distant signal moves through the night. Now the stars in the sky appear one by one. This text wraps inside the editor.";
    for (const [w, h, touch] of [
      [1360, 850, false],
      [344, 790, true],
    ]) {
      await p.setViewportSize({ width: w, height: h });
      await input.fill(words);
      await input.press("End");
      await input.press("Shift+Enter");
      await p.keyboard.type("R T M I / [ ] x");
      const complete = words + "\nR T M I / [ ] x";
      assert.equal(await input.inputValue(), complete);
      await p.waitForTimeout(450);
      assert.equal(await p.locator("aside").isVisible(), false);
      assert.equal(await run.innerText(), "Run");
      const state = await input.evaluate((el) => [
        el.offsetHeight,
        el.scrollHeight,
        el.scrollTop,
      ]);
      console.log("expanded", w, state);
      assert(state[0] > 47);
      await p.screenshot({ path: "/tmp/proof/prompt-edit-" + w + ".png" });
      if (touch) await run.tap();
      else await run.click();
      await p.waitForFunction(
        () => document.getElementById("run").textContent === "Stop",
        null,
        { timeout: 2500 },
      );
      await run.click();
      assert.equal(await input.inputValue(), complete);
      await input.focus();
      await input.press("Escape");
      assert((await input.boundingBox()).height <= 40);
      await input.focus();
      await toggle(true);
      await toggle(false);
      await input.fill("The future of intelligence is");
      await input.press("Enter");
      assert.equal(await run.innerText(), "Stop");
      await run.click();
      await input.fill(words);
      if (touch) await p.tap("#ride");
      else await p.click("#ride");
      assert.equal(await p.getAttribute("#ride", "aria-pressed"), "true");
      await run.click();
    }
    assert.deepEqual(errors, []);
    console.log(
      "Responsive prompt, multiline input, keys, rotation, loop, tap, click and fly passed",
    );
  } finally {
    await b.close();
  }
})();
