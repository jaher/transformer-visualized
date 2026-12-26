const assert = require("node:assert/strict");
const { chromium } = require("playwright");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 1360, height: 850 },
      deviceScaleFactor: 1,
      hasTouch: true,
      reducedMotion: "reduce",
    });
    const errors = [];
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 340));
    });
    p.on("pageerror", (e) => errors.push(e.message));
    p.setDefaultTimeout(18000);
    await p.addInitScript(() => {
      window.pad = {
        axes: [0, 0, 0, 0],
        buttons: Array.from({ length: 16 }, () => ({
          pressed: false,
          value: 0,
        })),
      };
      Object.defineProperty(navigator, "getGamepads", { value: () => [pad] });
    });
    const press = (key) =>
      p.evaluate(async (key) => {
        const frame = () => new Promise((r) => requestAnimationFrame(r));
        pad.buttons[key].pressed = true;
        await frame();
        await frame();
        pad.buttons[key].pressed = false;
        await frame();
      }, key);
    const proof = async (name) => {
      await p.waitForTimeout(780);
      await p.screenshot({ path: "/tmp/proof/" + name + ".png" });
    };
    const snapshot = async () => {
      await p.waitForTimeout(780);
      // A stationary view can retain its composited image even after
      // WebGL discards the drawing buffer. Compare what stayed visible.
      const shot = await p.screenshot({
        style: "body > :not(#world) { visibility: hidden !important }",
      });
      const pixels = await p.evaluate(async (data) => {
        const img = new Image();
        img.src = "data:image/png;base64," + data;
        await img.decode();
        const ctx = new OffscreenCanvas(86, 54).getContext("2d");
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, 86, 54);
        return Array.from(ctx.getImageData(0, 0, 86, 54).data).filter(
          (_, i) => i % 4 !== 3,
        );
      }, shot.toString("base64"));
      assert(pixels.filter((v) => v > 100).length > 50, "Missing vault image");
      return pixels;
    };
    const active = () => p.evaluate(() => document.activeElement.dataset.place);
    await p.goto((process.argv[2] || "http://localhost:8080/") + "#flight/4/1");
    await p.waitForSelector("#boot", { state: "hidden" });
    await p.keyboard.press("m");
    assert.equal(await active(), "4");
    assert.equal(await p.locator(".destination button").count(), 11);
    assert.equal(
      await p.evaluate(() =>
        Array.from(document.querySelectorAll(".destination button")).reduce(
          (sum, b) => sum + Number(b.textContent),
          0,
        ),
      ),
      256,
    );
    await p.keyboard.press("]");
    await p.keyboard.press("ArrowDown");
    assert.equal(await active(), "5");
    await proof("map-cache");
    await p.keyboard.press("Enter");
    assert(p.url().endsWith("flight/5/2"));
    const before = await snapshot();
    await p.keyboard.press("m");
    await p.waitForTimeout(440);
    await p.keyboard.press("Escape");
    const after = await snapshot();
    const difference =
      before.reduce((s, x, i) => s + Math.abs(x - after[i]), 0) / before.length;
    console.log("Cancel map image difference", difference);
    assert(difference < 5);
    assert(p.url().endsWith("flight/5/2"));
    assert(await p.isVisible("#vault-attention"));
    await press(2);
    await press(12);
    assert.equal(await active(), "4");
    await press(5);
    assert((await p.getAttribute('[data-place="4"]', "href")).endsWith("/4/3"));
    await press(15);
    await press(0);
    await p.waitForSelector("#matches");
    assert.equal(await p.locator(".result").count(), 107);
    await press(13);
    await press(13);
    assert(
      await p
        .locator(".result")
        .nth(1)
        .evaluate((a) => document.activeElement === a),
    );
    await press(0);
    await p.waitForSelector(".neighbors");
    await press(0);
    assert(await p.locator("#source-record").evaluate((d) => d.open));
    await press(1);
    await p.setViewportSize({ width: 344, height: 790 });
    await p.tap("#crumb");
    await proof("map-fold");
    await p.tap('[data-place="cross"]');
    await p.waitForSelector("#sourceLayer");
    await p.tap("#crumb");
    await p.tap('[data-place="encoder"]');
    assert.equal(await p.innerText("#crumb"), "Encoder");
    await p.tap("#crumb");
    await p.tap('[data-place="7"]');
    assert.equal(await p.innerText("#crumb"), "Feed-forward");
    await p.tap("#crumb");
    await p.setViewportSize({ width: 812, height: 375 });
    await proof("map-landscape");
    await p.tap('[data-place="10"]');
    assert.equal(await p.innerText("#crumb"), "Quantization");
    assert.deepEqual(errors, []);
    console.log(
      "11 district filters total 256. Keyboard, D-pad to raw record, block links, touch and rotation passed",
    );
  } finally {
    await browser.close();
  }
})();
