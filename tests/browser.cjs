const { chromium } = require("playwright-core"),
  assert = require("node:assert");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  });
  try {
    const p = await browser.newPage({ viewport: { width: 1440, height: 960 } });
    p.setDefaultTimeout(10000);
    let errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const goto = async (hash) => {
      await p.goto((process.argv[2] || "http://localhost:8080/") + "#" + hash);
      await p.waitForTimeout(120);
    };
    await goto("catalog");
    await p.waitForSelector("article");
    assert.equal(await p.locator("article").count(), 255);
    await p.selectOption("#family", "KV sharing");
    await p.selectOption("#year", "2024");
    await p.selectOption("#model", "DeepSeek-V2");
    await p.selectOption("#sort", "A–Z");
    assert.equal(await p.locator("article").count(), 2);
    await p.click(".filters a");
    await p.waitForFunction(
      () => document.querySelectorAll("article").length === 255,
    );
    await p.fill("input", "MLA");
    await p.locator("article button").first().click();
    await p.locator("article h3 a").first().click();
    await p.waitForSelector("math");
    await p.click(".btn");
    await p.waitForSelector("table");
    await p.click("th button");
    await p.click("#example");
    assert.equal(await p.locator("thead th").count(), 4);
    await p.fill("input", "FlashAttention");
    await p.click("#results a");
    assert.equal(await p.locator("thead th").count(), 5);
    assert.equal(await p.locator(".lookup").count(), 0);
    await goto("home");
    await p.click('a[aria-label="Explore Normalization"] text');
    await p.waitForSelector("article");
    assert.equal(await p.locator("article").count(), 11);
    await goto("paths");
    await p.click(".lesson");
    await p.waitForSelector(".example");
    await p.click(".heading.panel .link");
    await p.waitForSelector(".example");
    assert.equal(await p.innerText("h1"), "Sinusoidal encoding");
    // lab
    await goto("visuals");
    for (let i = 1; i <= 4; i++) {
      await p.locator(".tags a").nth(i).click();
      await p.waitForTimeout(100);
      if (i === 1) {
        await p.selectOption(".lab select", "Sliding window");
        assert((await p.innerText("#plot")).includes("58 / 256"));
      }
      if (i === 2) {
        await p.fill("input[type=range]", "0");
        assert((await p.innerText("#plot")).includes("0.00000"));
      }
      if (i === 3) assert((await p.innerText("#plot")).includes("4.295"));
      if (i === 4) assert.equal(await p.locator(".timeline a").count(), 255);
    }
    // Exercise every template at each viewport.
    for (const width of [320, 390, 768, 1024, 1440]) {
      await p.setViewportSize({ width, height: 844 });
      const problems = await p.evaluate(() => {
        let out = [];
        const check = (name) => {
          if (document.body.scrollWidth > innerWidth)
            out.push([name, document.body.scrollWidth]);
        };
        for (const x of items) {
          main.className = "wrap " + x.key;
          detail(x);
          check(x.id);
        }
        for (let i = 0; i < 3; i++) {
          params = new URLSearchParams("path=" + i);
          pathPage();
          check("path");
          for (const x of lessons(i)) {
            detail(x);
            continuePath(x);
            check(x.name);
          }
        }
        for (const k of [
          "home",
          "catalog",
          "attention",
          "techniques",
          "cache",
          "compare",
          "visuals",
        ]) {
          route = k;
          params = new URLSearchParams();
          main.className = "wrap";
          if (k === "home") home();
          else if (k === "compare") compare();
          else if (k === "visuals") {
            for (const v of labNames) {
              params.set("tool", v);
              visuals();
              check(v);
            }
          } else catalog();
          check(k);
        }
        return out;
      });
      assert.deepEqual(problems, []);
      console.log(width + "px passed");
    }
    assert.deepEqual(errors, []);
    console.log("Browser checks passed");
  } finally {
    await browser.close();
  }
})();
