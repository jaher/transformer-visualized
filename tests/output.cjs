const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const { decode } = await import("../decoder.mjs");
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage({
      viewport: { width: 1360, height: 850 },
      hasTouch: true,
      reducedMotion: "reduce",
      deviceScaleFactor: 1,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 260));
    });
    p.setDefaultTimeout(16000);
    await p.goto((process.argv[2] || "http://localhost:8080/") + "#flight/8");
    await p.waitForSelector("#prediction");
    await p.waitForTimeout(2200);
    const source = await p.inputValue("#prompt");
    const labels = async (T) => {
      const model = decode(source, { temperature: T });
      const expected = model.ranking
        .slice(0, 3)
        .map((r) => r.token + " " + (100 * r.p).toFixed(1) + "%");
      assert.deepEqual(
        await p.locator("#leaders button").allTextContents(),
        expected,
      );
      return model;
    };
    const initial = await labels(1);
    // Hit a real tower, without using the panel shortcut.
    const pos = await p.evaluate((word) => {
      const c = document.querySelector("#world"),
        tip = document.querySelector("#tip");
      for (let y = 144; y < 470; y += 12) {
        for (let x = 500; x < 840; x += 8) {
          c.dispatchEvent(
            new PointerEvent("pointermove", { clientX: x, clientY: y }),
          );
          if (
            !tip.hidden &&
            tip.textContent.startsWith(word + " · ") &&
            tip.textContent.includes("%")
          )
            return [x, y];
        }
      }
    }, initial.ranking[0].token);
    assert(pos);
    await p.mouse.click(...pos);
    await p.waitForSelector("#logit");
    assert.equal(
      await p.locator("#candidate").evaluate((e) => e.selectedIndex),
      0,
    );
    assert.equal(await p.locator(".prob").count(), 19);
    for (let i = 0; i < 19; i++) {
      await p.selectOption("#candidate", { index: i });
      const label = await p.innerText("#logit");
      const r = initial.ranking[i];
      assert(label.includes(r.logit.toFixed(4)), label);
      assert(label.includes((100 * r.p).toFixed(3) + "%"), label);
      const sum = await p
        .locator("#data .tensor")
        .first()
        .locator("span")
        .evaluateAll((nodes) =>
          nodes.reduce((s, e) => s + Number(e.title.split(" ")[1]), 0),
        );
      assert(Math.abs(sum - r.logit) < 1e-9);
    }
    await p.locator(".prob").nth(2).click();
    assert.equal(
      await p.locator("#candidate").evaluate((e) => e.selectedIndex),
      2,
    );
    await p.screenshot({ path: "/tmp/proof/terms.png" });
    await p.click("#close");
    await p.fill("#temperature", "2.25");
    await labels(2.25);
    await p.waitForTimeout(1000);
    await p.screenshot({ path: "/tmp/proof/skyline.png" });
    await p.setViewportSize({ width: 344, height: 790 });
    await p.waitForTimeout(900);
    await p.screenshot({ path: "/tmp/proof/skyline-fold.png" });
    await p.locator("#leaders button").nth(1).tap();
    assert.equal(
      await p.locator("#candidate").evaluate((e) => e.selectedIndex),
      1,
    );
    await p.tap("#close");
    await p.fill("#temperature", "0.5");
    const prospect = await labels(0.5);
    await p.tap("#run");
    await p.fill("#scrub", "995");
    await p.tap("#hold");
    await p.waitForFunction(() =>
      document.querySelector("#phase").textContent.includes("Sampled"),
    );
    const word = (await p.inputValue("#prompt")).split(" ").at(-1);
    const r = prospect.ranking.find((x) => x.token === word);
    assert(
      (await p.textContent("#phase")).includes((100 * r.p).toFixed(2) + "%"),
    );
    assert.deepEqual(errors, []);
    console.log(
      "Rank picking, 19 × 16 unembedding terms, temperature, fold tap and sampled probability passed",
    );
  } finally {
    await b.close();
  }
})();
