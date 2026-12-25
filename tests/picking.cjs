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
    const centers = await require("./centers.cjs")(1360, 850);
    const results = await p.evaluate((centers) => {
      const links = [...document.querySelectorAll("#matches a")].map((a) => [
        a.hash,
        a.firstChild.textContent,
      ]);
      const c = document.querySelector("#world"),
        tip = document.querySelector("#tip");
      const failures = [];
      for (const [hash, name] of links) {
        const { clientX, clientY } = centers[hash];
        history.replaceState(null, "", hash);
        window.onhashchange();
        c.dispatchEvent(new PointerEvent("pointermove", { clientX, clientY }));
        if (tip.hidden || tip.textContent !== name)
          failures.push([hash, tip.textContent]);
      }
      return {
        failures,
        ...centers["#node/attention-gqa"],
        count: links.length,
      };
    }, centers);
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
