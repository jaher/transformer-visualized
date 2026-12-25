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
      reducedMotion: "reduce",
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(process.argv[2] || "http://localhost:8080/");
    await p.waitForSelector("#boot", { state: "hidden" });
    await p.locator("#labels button").filter({ hasText: "Attention" }).click();
    assert.equal(await p.innerText("#crumb"), "Attention");
    await p.click("#search");
    const results = await p.evaluate(() => {
      const links = [...document.querySelectorAll("#matches a")].map((a) => [
        a.hash,
        a.firstChild.textContent,
      ]);
      const c = document.querySelector("#world"),
        tip = document.querySelector("#tip");
      // Project the offset from the inspector camera target to the marker center.
      const d = Math.hypot(0.7, 0.68, 4.1),
        xz = Math.hypot(0.7, 4.1);
      const px =
        innerHeight /
        (2 * Math.tan((21 * Math.PI) / 180) * (d - (0.85 * 0.7) / d));
      const clientX = innerWidth / 2 - ((0.85 * 4.1) / xz) * px,
        clientY = innerHeight / 2 + ((0.85 * 0.7 * 0.68) / (xz * d)) * px;
      const failures = [];
      for (const [hash, name] of links) {
        history.replaceState(null, "", hash);
        window.onhashchange();
        c.dispatchEvent(new PointerEvent("pointermove", { clientX, clientY }));
        if (tip.hidden || tip.textContent !== name)
          failures.push([hash, tip.textContent]);
      }
      return { failures, clientX, clientY, count: links.length };
    });
    console.log(
      "Projected station targets",
      results.count,
      "misses",
      results.failures.length,
      results.failures.slice(0, 8),
    );
    assert.equal(results.count, 256);
    assert.equal(results.failures.length, 0);
    await p.evaluate(() => (location.hash = "node/attention-gqa"));
    await p.waitForSelector(".try");
    await p.click("#close");
    await p.mouse.click(results.clientX, results.clientY);
    await p.waitForSelector(".try");
    await p.click(".try");
    await p.click("#settings");
    assert.equal(await p.inputValue("#attention"), "GQA");
    assert.deepEqual(errors, []);
    console.log("Ray click and direct GQA switch passed");
  } finally {
    await browser.close();
  }
})();
