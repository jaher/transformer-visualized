const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage({ viewport: { width: 1360, height: 850 } }),
      errors = [];
    p.on("pageerror", (e) => {
      console.error(e.message);
      errors.push(e.message);
    });
    p.on("console", (e) => {
      if (e.type() === "error") errors.push(e.text());
    });
    p.setDefaultTimeout(12000);
    await p.goto(process.argv[2] || "http://localhost:8080/");
    await p.waitForSelector("#boot", { state: "hidden" });
    await p.click("#ride");
    await p.waitForTimeout(5300);
    await p.click("#hold");
    const frame = await p.inputValue("#scrub");
    await p.waitForTimeout(350);
    assert.equal(await p.inputValue("#scrub"), frame);
    assert.equal(await p.getAttribute("#ride", "aria-pressed"), "true");
    await p.screenshot({ path: "/tmp/proof/ride-interior.png" });
    await p.fill("#scrub", "770");
    await p.waitForFunction(() =>
      document.querySelector("#phase").textContent.includes("Block 3"),
    );
    await p.fill("#scrub", "978");
    await p.click("#hold");
    await p.waitForFunction(() =>
      document.querySelector("#phase").textContent.includes("Sampled"),
    );
    assert.equal(await p.getAttribute("#ride", "aria-pressed"), "false");
    await p.click("#settings");
    await p.selectOption("#quality", "Cinematic");
    await p.click("#close");
    await p.click("#home");
    await p.waitForTimeout(1550);
    await p.setViewportSize({ width: 344, height: 790 });
    await p.click("#ride");
    await p.waitForTimeout(1000);
    await p.mouse.move(160, 320);
    await p.mouse.down();
    await p.mouse.move(185, 323);
    await p.mouse.up();
    await p.waitForFunction(
      () =>
        document.querySelector("#ride").getAttribute("aria-pressed") ===
        "false",
    );
    await p.click("#run");
    await p.click("#settings");
    await p.selectOption("#quality", "Performance");
    await p.click("#close");
    await p.click("#home");
    assert.deepEqual(errors, []);
    console.log(
      "Interior flight, pause, seek, sampling, user interruption and quality settings passed",
    );
  } finally {
    await b.close();
  }
})();
