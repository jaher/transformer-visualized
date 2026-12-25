require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 1360, height: 850 },
      hasTouch: true,
    });
    p.setDefaultTimeout(12000);
    const errors = [];
    p.on("pageerror", (e) => {
      console.error(e.message);
      errors.push(e.message);
    });
    p.on("console", (e) => {
      if (e.type() === "error") errors.push(e.text());
    });
    await p.addInitScript(() => {
      window.pad = {
        axes: [0, 0, 0, 0],
        buttons: Array.from({ length: 16 }, () => ({
          value: 0,
          pressed: false,
        })),
      };
      Object.defineProperty(navigator, "getGamepads", { value: () => [pad] });
    });
    await p.goto(process.argv[2] || "http://localhost:8080/");
    await p.waitForSelector("#boot", { state: "hidden" });
    await p.click("#tour");
    await p.waitForSelector("#narrator");
    assert((await p.innerText("#counter")).includes("1 / 18"));
    await p.click("#pause");
    await p.evaluate(() => {
      for (let i = 0; i < 3; i++) document.querySelector("#next").click();
    });
    await p.waitForTimeout(1650);
    await p.screenshot({ path: "/tmp/proof/tour.png" });
    assert((await p.innerText("#story")).includes("strongest"));
    await p.evaluate(() => {
      for (let i = 4; i < 18; i++) document.querySelector("#next").click();
    });
    assert((await p.innerText("#storytitle")).includes("Predict"));
    await p.click("#next");
    assert((await p.textContent("#phase")).includes("Sampled"));
    await p.keyboard.press("t");
    await p.selectOption("#route", "Attention");
    assert((await p.innerText("#counter")).includes("1 / 5"));
    await p.selectOption("#route", "Generation");
    assert((await p.innerText("#counter")).includes("1 / 4"));
    await p.keyboard.press("Escape");
    await p.click("#mini", { position: { x: 177, y: 30 } });
    assert.equal(await p.innerText("#crumb"), "Output");
    await p.keyboard.press("Home");
    await p.keyboard.down("w");
    await p.waitForTimeout(220);
    await p.keyboard.up("w");
    await p.keyboard.press("i");
    await p.waitForSelector("#data");
    await p.keyboard.press("Escape");
    await p.evaluate(() => (pad.buttons[5].pressed = true));
    await p.waitForFunction(
      () => document.querySelector("#crumb").textContent === "Embedding",
    );
    await p.evaluate(() => (pad.buttons[5].pressed = false));
    await p.setViewportSize({ width: 344, height: 790 });
    await p.tap("#tour");
    await p.tap("#next");
    await p.waitForTimeout(1700);
    await p.screenshot({ path: "/tmp/proof/tour-fold.png" });
    await p.tap("#tour");
    await p.tap("#search");
    await p.fill("#query", "softmax");
    assert((await p.locator(".result").count()) > 0);
    await p.tap("#close");
    assert.deepEqual(errors, []);
    console.log(
      "18 tour stops, two alternate tours, keyboard, virtual gamepad, minimap and fold taps passed",
    );
  } finally {
    await browser.close();
  }
})();
