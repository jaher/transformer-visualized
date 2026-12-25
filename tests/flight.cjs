const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await browser.newPage({ viewport: { width: 1360, height: 850 } }),
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await p.goto(process.argv[2] || "http://localhost:8080/");
    await p.locator("#boot").waitFor({ state: "hidden", timeout: 15000 });
    await p.waitForFunction(() => document.querySelector("#fps").textContent);
    async function proof(name) {
      console.log(name, await p.locator("#fps").textContent());
      await p.screenshot({ path: "/tmp/atlas-" + name + ".png" });
      assert(
        await p.evaluate(() => {
          const c = document.querySelector("#world"),
            gl = c.getContext("webgl2");
          return gl && c.width > 100 && gl.getError() === 0;
        }),
      );
    }
    await proof("overview");
    await p.click("#plus");
    await p.click("#minus");
    await p.click("#home");
    await p.click('button[title="Attention"]');
    await p.waitForTimeout(1450);
    await proof("attention");
    await p.click("#inspect");
    await p.selectOption("#head", { index: 2 });
    await p.selectOption("#token", { index: 0 });
    assert((await p.innerText("#data")).includes("−∞"));
    await proof("inspector");
    await p.selectOption("#section", "Output");
    assert.equal(await p.locator(".prob").count(), 19);
    await p.click("#close");
    await p.click("#settings");
    await p.selectOption("#attention", "GQA");
    await p.click("#close");
    await p.fill("#prompt", "Stars in the sky");
    await p.click("#run");
    await p.waitForFunction(() =>
      document.querySelector("#phase").textContent.includes("Sampled"),
    );
    assert((await p.inputValue("#prompt")).startsWith("Stars in the sky "));
    await p.setViewportSize({ width: 344, height: 790 });
    await p.click("#home");
    await p.waitForTimeout(1650);
    await proof("fold");
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})();
