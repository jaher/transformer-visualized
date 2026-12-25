const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await browser.newPage({ viewport: { width: 1360, height: 850 } }),
      errors = [];
    p.on("pageerror", (e) => {
      errors.push(e.message);
      console.error(e.message);
    });
    p.on("console", (e) => {
      if (e.type() === "error") errors.push(e.text());
    });
    p.setDefaultTimeout(16000);
    await p.goto(
      (process.argv[2] || "http://localhost:8080/") + "#flight/dual",
    );
    await p.waitForSelector("#sourceNav");
    await p.waitForTimeout(2000);
    await p.screenshot({ path: "/tmp/proof/dual.png" });
    await p.setViewportSize({ width: 344, height: 790 });
    await p.waitForTimeout(1800);
    await p.screenshot({ path: "/tmp/proof/dual-fold.png" });
    await p.setViewportSize({ width: 1360, height: 850 });
    await p.click("#settings");
    await p.fill("#sourceText", "How bright is the moon");
    await p.click("#applySource");
    await p.waitForTimeout(1440);
    await p.click("#inspect");
    assert.equal(await p.inputValue("#section"), "Encoder");
    assert.equal(await p.locator("#sourceToken option").count(), 5);
    await p.click("#close");
    await p.click("#sourceNav");
    await p.click("#inspect");
    assert.equal(await p.inputValue("#section"), "Cross-attention");
    await p.waitForTimeout(1500);
    await p.screenshot({ path: "/tmp/proof/cross.png" });
    await p.click("#close");
    await p.click("#tour");
    assert((await p.innerText("#counter")).includes("1 / 22"));
    await p.click("#tour");
    await p.click("#run");
    await p.waitForFunction(() =>
      document.querySelector("#phase").textContent.includes("Encoder"),
    );
    await p.waitForFunction(() =>
      document.querySelector("#phase").textContent.includes("Sampled"),
    );
    await p.click("#settings");
    await p.selectOption("#architecture", "Decoder");
    assert(await p.locator("#sourceNav").isHidden());
    assert.deepEqual(errors, []);
    console.log(
      "Encoder bank, 5 source tokens, cross-attention, 22 stops and dual sampling passed",
    );
  } finally {
    await browser.close();
  }
})();
