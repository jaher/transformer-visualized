const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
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
    p.setDefaultTimeout(14000);
    await p.goto(process.argv[2] || "http://localhost:8080/");
    await p.waitForSelector("#boot", { state: "hidden" });
    await p.click("#settings");
    assert((await p.textContent("#bytes")).startsWith("1920 bytes"));
    for (const [key, value] of Object.entries({
      attention: "MLA",
      position: "Sinusoidal",
      norm: "LayerNorm",
      mlp: "MoE",
      mask: "Window 4",
      layout: "Paged",
      precision: "INT4",
    }))
      await p.selectOption("#" + key, value);
    assert((await p.textContent("#bytes")).startsWith("144 bytes"));
    await p.click("#vault");
    await p.waitForTimeout(1700);
    await p.click("#inspect");
    await p.waitForSelector("#data");
    assert((await p.textContent("#data")).includes("Signed codes"));
    await p.screenshot({ path: "/tmp/proof/int4.png" });
    await p.selectOption("#section", "Attention");
    assert.equal(await p.locator(".heat button").count(), 25);
    await p.locator(".heat button").first().click();
    assert.equal(await p.locator("#token").evaluate((x) => x.selectedIndex), 0);
    await p.click("#close");
    await p.fill("#prompt", "Why, hello!");
    await p.click("#loop");
    await p.click("#run");
    await p.waitForFunction(
      () => document.querySelector("#prompt").value.length > 11,
    );
    assert((await p.inputValue("#prompt")).startsWith("Why, hello! "));
    await p.waitForFunction(() =>
      document
        .querySelector("#readout")
        .textContent.includes("4 reused tokens"),
    );
    await p.click("#run");
    await p.click("#loop");
    await p.fill("#prompt", "1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17");
    await p.click("#run");
    await p.waitForTimeout(550);
    assert((await p.textContent("#meta")).includes("16 tokens"));
    assert.deepEqual(errors, []);
    console.log(
      "INT4 MLA paging, 144 B KV payload, 16-token context, mask picking and autoregression passed",
    );
  } finally {
    await browser.close();
  }
})();
