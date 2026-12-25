const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage({
      viewport: { width: 1360, height: 850 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
      hasTouch: true,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 260));
    });
    p.setDefaultTimeout(16000);
    await p.goto((process.argv[2] || "http://localhost:8080/") + "#flight/4/1");
    await p.waitForSelector("#boot", { state: "hidden" });
    assert((await p.getAttribute("#fps", "title")).includes("First frame"));
    await p.fill(
      "#prompt",
      Array.from({ length: 16 }, (_, i) => "t" + (i + 1)).join(" "),
    );
    await p.waitForFunction(() =>
      document.querySelector("#meta").textContent.includes("Q16"),
    );
    assert.equal(await p.inputValue("#rowScope"), "Last query");
    await p.locator("#headbar button").nth(1).click();
    // A hover over a real foreground stroke identifies the query actually visible.
    const queries = () =>
      p.evaluate(() => {
        const canvas = document.querySelector("#world"),
          tip = document.querySelector("#tip");
        const visible = new Set();
        for (let y = 160; y < 567; y += 11)
          for (let x = 361; x < 830; x += 11) {
            canvas.dispatchEvent(
              new PointerEvent("pointermove", { clientX: x, clientY: y }),
            );
            const match = tip.textContent.match(
              /Head 1 · (t\d+) → .*Inspect block 1/,
            );
            if (!tip.hidden && match) visible.add(match[1]);
          }
        return [...visible];
      });
    assert.deepEqual(await queries(), ["t16"]);
    await p.click("#inspect");
    assert.equal(await p.locator(".heat button").count(), 256);
    await p
      .locator(".heat button")
      .nth(8 * 16 + 3)
      .click();
    assert((await p.innerText("#edge")).includes("Q9 “t9”"));
    assert.deepEqual(await queries(), ["t9"]);
    await p.click("#close");
    await p.selectOption("#rowScope", "All queries");
    const full = await queries();
    assert(full.length >= 8);
    await p.click("#settings");
    assert.equal(await p.inputValue("#beamScope"), "All queries");
    await p.selectOption("#beamScope", "Auto");
    await p.click("#close");
    await p.setViewportSize({ width: 344, height: 790 });
    await p.waitForTimeout(500);
    assert.equal(await p.inputValue("#rowScope"), "Last query");
    const r = await p.locator("#headbar").boundingBox();
    assert(r.x >= 0 && r.x + r.width <= 344);
    await p.screenshot({ path: "/tmp/proof/dense-fold.png" });
    await p.fill("#prompt", "Two words");
    await p.waitForFunction(() =>
      document.querySelector("#meta").textContent.includes("2 tokens"),
    );
    assert.equal(await p.inputValue("#rowScope"), "All queries");
    assert.deepEqual(errors, []);
    console.log(
      "16-token display filter, earlier query, 256-cell matrix, all rows, live prompt and fold controls passed",
    );
  } finally {
    await b.close();
  }
})();
