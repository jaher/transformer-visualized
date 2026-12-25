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
      await p.goto((process.argv[2] || "http://localhost:8080/reference.html") + "#" + hash);
      await p.waitForTimeout(120);
    };
    await goto("catalog");
    await p.waitForSelector("article");
    assert.equal(await p.locator("article").count(), 256);
    assert.equal(await p.locator("aside a[href*=family]").count(), 31);
    await p.selectOption("#family", "core");
    await p.selectOption("#year", "2024");
    await p.fill("#model", "DeepSeek V2");
    await p.selectOption("#sort", "A–Z");
    assert.equal(await p.locator("article").count(), 1);
    await p.click(".filters a");
    await p.waitForFunction(
      () => document.querySelectorAll("article").length === 256,
    );
    await p.fill("input", "MLA");
    await p.locator("article button").first().click();
    assert.equal(await p.innerText("#tray a"), "Compare 1 / 4 →");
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
    assert.equal(
      await p.locator(".archIntro h2 a").getAttribute("href"),
      "#architectures-decoder-only",
    );
    await p.click('a[aria-label="Explore Normalization"] text');
    await p.waitForSelector("article");
    assert.equal(await p.locator("article").count(), 11);
    await p.click('nav a[href="#architectures"]');
    await p.waitForSelector(".feature");
    assert.equal(
      await p.locator("nav [aria-current]").innerText(),
      "Architecture",
    );
    assert.equal(await p.locator("article").count(), 12);
    assert.equal(
      await p.locator("article h3 a").first().getAttribute("href"),
      "#architectures-decoder-only",
    );
    assert.equal(
      await p.locator(".feature h2 a").getAttribute("href"),
      "#architectures-decoder-only",
    );
    await p.click(".feature a.btn");
    await p.waitForSelector(".stackGrid");
    const stackCounts = async () =>
      p.locator(".stackMemory b").allTextContents();
    assert.deepEqual(await stackCounts(), ["10", "0", "10", "30"]);
    const cells = async (kind, mode) =>
      p.locator(`[data-kind="${kind}"] [data-mode="${mode}"]`).count();
    assert.equal(await cells("decoder-only", "causal"), 55);
    assert.equal(await cells("encoder-only", "full"), 36);
    assert.equal(await cells("encoder-decoder", "cross"), 24);
    assert.equal(await cells("encoder-decoder", "causal"), 10);
    assert.equal(await cells("encoder-decoder", "full"), 36);
    assert.equal(await cells("looped-recurrent-depth", "causal"), 55);
    await p.fill("#stack0", "3");
    await p.fill("#stack1", "2");
    await p.fill("#stack2", "5");
    assert.deepEqual(await stackCounts(), ["5", "0", "5", "25"]);
    assert.equal(await cells("encoder-decoder", "cross"), 6);
    assert.equal(await cells("encoder-only", "blocked"), 0);
    await p.setViewportSize({ width: 375, height: 812 });
    await p.selectOption(".stackChoice select", "looped-recurrent-depth");
    assert.equal(await p.locator(".stack:visible").count(), 1);
    assert.equal(await p.innerText(".stack:visible .stackMemory b"), "25");
    await p.click(".stack:visible h3 a");
    await p.waitForSelector(".sourceUrl");
    assert(p.url().endsWith("#architectures-looped-recurrent-depth"));
    await p.setViewportSize({ width: 1440, height: 960 });
    console.log(
      "Architecture flows, masks, KV pair counts and mobile selection passed",
    );
    await goto("paths");
    await p.click(".lesson");
    await p.waitForSelector(".heading.panel .link");
    assert.equal(await p.innerText("h1"), "BPE — byte-pair encoding");
    await p.click(".heading.panel .link");
    // Both lessons have the same control. Wait for the new page to render.
    await p.waitForFunction(() => document.querySelector("h1")?.textContent === "Tied input/output embeddings");
    await p.waitForSelector(".heading.panel .link");
    assert.equal(await p.innerText("h1"), "Tied input/output embeddings");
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
      if (i === 4) assert.equal(await p.locator(".timeline a").count(), 256);
    }
    for (const [section, count] of Object.entries({
      cache: 48,
      architectures: 12,
      attention: 120,
      techniques: 76,
      all: 256,
    })) {
      await p.click('[data-section="' + section + '"]');
      assert.equal(await p.locator(".timeline a").count(), count);
    }
    await goto("attention-sliding-window");
    await p.click("main .tags a.btn");
    await p.waitForSelector(".lab select");
    assert.equal(await p.inputValue(".lab select"), "Sliding window");
    await goto("techniques-rope");
    await p.click("main .tags a.btn");
    await p.waitForSelector("#plot");
    assert((await p.innerText("#plot")).includes("radians"));
    // Compare rendered detail text and links against all three original files.
    const exportsBySection = {
      attention: require("../data/attention.json"),
      techniques: require("../data/techniques.json"),
      cache: require("../data/kv-cache.json"),
      architectures: require("../data/architectures.json"),
    };
    for (const [key, rows] of Object.entries(exportsBySection)) {
      await goto(key);
      assert.deepEqual(
        (await p.locator("article h3 a").allTextContents()).sort(),
        rows.map((r) => r.name).sort(),
      );
      const failures = await p.evaluate(
        ({ key, rows }) => {
          const errors = [];
          for (const r of rows) {
            const id = key + "-" + (r.slug || r.id);
            const x = find(id);
            detail(x);
            if (
              $("h1").textContent !== r.name ||
              $(".sourceUrl a").getAttribute("href") !== r.sourceUrl ||
              $(".eyebrow a:nth-child(2)").getAttribute("href") !==
                "#" + key + "?family=" + r.family
            )
              errors.push(id);
            if (
              r.formula &&
              (!$("math") ||
                $(".equation").getAttribute("aria-label") !== r.formula ||
                $(".original code").textContent !== r.formula)
            )
              errors.push(id + " formula");
            if (
              (r.composition?.length || 0) !==
              document.querySelectorAll(".ratio i").length
            )
              errors.push(id + " composition");
            for (const field of [
              "tagline",
              "adopters",
              "stateNote",
              "complexity",
              "kernelNote",
              "mechanism",
              "tradeoff",
              "usedIn",
              "impl",
              "shrinks",
              "risk",
              "claim",
            ]) {
              if (r[field] && !main.textContent.includes(r[field]))
                errors.push(id + " " + field);
            }
          }
          return errors;
        },
        { key, rows },
      );
      assert.deepEqual(failures, []);
      console.log(key, rows.length, "rendered entries matched");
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
          "architectures",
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
