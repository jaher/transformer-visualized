const { chromium } = require("playwright");
const assert = require("node:assert/strict");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const { decode } = await import("../decoder.mjs");
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await browser.newPage({
      reducedMotion: "reduce",
      viewport: { width: 1360, height: 850 },
      deviceScaleFactor: 1,
      hasTouch: true,
    });
    const errors = [];
    p.on("pageerror", (e) => {
      console.error(e.message);
      errors.push(e.message);
    });
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 260));
    });
    p.setDefaultTimeout(12000);
    await p.goto((process.argv[2] || "http://localhost:8080/") + "#flight/4/1");
    await p.waitForSelector("#headbar");
    await p.click("#settings");
    await p.selectOption("#attention", "GQA");
    await p.click("#close");
    const data = decode(await p.inputValue("#prompt"), { attention: "GQA" });
    const n = data.tokens.length;
    for (const h of [0, 1, 2, 3]) {
      await p
        .locator("#headbar button")
        .nth(h + 1)
        .click();
      await p.waitForTimeout(150);
      // Search for a visible weighted ribbon using real pointer events.
      const xy = await p.evaluate((h) => {
        const c = document.querySelector("#world"),
          tip = document.querySelector("#tip");
        for (let y = 180; y < 435; y += 6)
          for (let x = 445; x < 950; x += 3) {
            c.dispatchEvent(
              new PointerEvent("pointermove", { clientX: x, clientY: y }),
            );
            if (
              !tip.hidden &&
              tip.textContent.includes("Head " + (h + 1) + " · ") &&
              tip.textContent.includes("%")
            )
              return { x, y, caption: tip.textContent };
          }
      }, h);
      assert(xy, "No beam for head " + (h + 1));
      await p.mouse.click(xy.x, xy.y);
      await p.waitForSelector(".heat .chosen");
      const index = await p.evaluate(() =>
        [...document.querySelectorAll(".heat button")].indexOf(
          document.querySelector(".chosen"),
        ),
      );
      const query = Math.floor(index / n),
        key = index % n;
      assert.equal(
        await p.locator("#head").evaluate((s) => s.selectedIndex),
        h,
      );
      assert.equal(
        await p.locator("#token").evaluate((s) => s.selectedIndex),
        query,
      );
      const head = data.layers[0].rows[query].heads[h];
      assert(head.weights[key] > 0);
      const detail = await p.innerText("#edge");
      assert(detail.includes(head.scores[key].toFixed(4)), detail);
      assert(
        detail.includes((head.weights[key] * 100).toFixed(3) + "%"),
        detail,
      );
      assert(xy.caption.includes((head.weights[key] * 100).toFixed(2) + "%"));
      assert(
        (await p.innerText("#data")).includes("KV GROUP " + (head.group + 1)),
      );
      console.log(xy.caption, detail);
      if (h === 1) await p.screenshot({ path: "/tmp/proof/query.png" });
      await p.locator(".heat button").nth(1).click();
      assert((await p.innerText("#edge")).includes("masked to −∞"));
      await p.click("#close");
    }
    await p.click("#inspect");
    await p.selectOption("#layer", { index: 2 });
    assert(p.url().includes("#flight/4/3"));
    await p.click("#close");
    await p.setViewportSize({ width: 344, height: 790 });
    assert((await p.innerText("#meta")).includes("BLOCK 3"));
    await p.locator("#headbar button").nth(3).tap();
    await p.waitForTimeout(500);
    await p.screenshot({ path: "/tmp/proof/solo-fold.png" });
    await p.tap("#inspect");
    assert.equal(await p.inputValue("#head"), "Head 3");
    assert.deepEqual(errors, []);
    console.log(
      "All four GQA heads, mask, heatmap, layer navigation and touch passed",
    );
  } finally {
    await browser.close();
  }
})();
