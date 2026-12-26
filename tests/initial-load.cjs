const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 344, height: 790 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    const url =
      (process.argv[2] || "http://localhost:8080/") + "#node/attention-gqa";
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    let release;
    const wait = new Promise((resolve) => {
      release = resolve;
    });
    let block = true,
      failure = "once",
      attempts = 0;
    const started = new Set();
    const requests = {};
    await p.route("**/assets/flight.js*", async (route) => {
      if (failure === "script") return route.abort();
      if (block) await wait;
      return route.continue();
    });
    await p.route("**/data/*.json", async (route) => {
      const file = new URL(route.request().url()).pathname.split("/").at(-1);
      requests[file] = (requests[file] || 0) + 1;
      if (block) started.add(file);
      if (file === "attention.json") {
        attempts++;
        if (failure === "permanent" || (failure === "once" && attempts === 1)) {
          return route.fulfill({
            status: 200,
            contentType: "application/json",
            body: "[]",
          });
        }
      }
      return route.continue();
    });
    await p.goto(url, { waitUntil: "commit" });
    await p.waitForSelector("#boot");
    try {
      for (let k = 0; k < 50 && started.size < 4; k++)
        await p.waitForTimeout(100);
      assert.equal(started.size, 4);
    } finally {
      block = false;
      release();
    }
    await p.waitForSelector("#boot", { state: "hidden" });
    const title = await p.textContent("#content h2");
    assert.match(title, /Grouped-Query/);
    assert.equal(attempts, 2);
    assert.deepEqual(Object.values(requests).sort(), [1, 1, 1, 2]);
    assert.deepEqual(errors, []);
    failure = "permanent";
    attempts = 0;
    await p.reload();
    await p.waitForSelector("#retryScene");
    assert.equal(attempts, 2);
    assert.match(await p.textContent("#boot"), /incomplete/);
    assert.equal(
      await p.locator("#boot a").getAttribute("href"),
      "reference.html",
    );
    assert.deepEqual(errors, ["Incomplete attention catalog"]);
    fs.mkdirSync("/tmp/proof", { recursive: true });
    await p.screenshot({ path: "/tmp/proof/incomplete-344.png" });
    failure = "script";
    await p.reload();
    await p.waitForSelector("#retryScene");
    assert.match(await p.textContent("#boot"), /3D engine/);
    failure = "none";
    await p.click("#retryScene");
    await p.waitForSelector("#boot", { state: "hidden" });
    assert.equal(await p.textContent("#content h2"), title);
    assert.equal(new URL(p.url()).hash, "#node/attention-gqa");
    assert.equal(errors.length, 1);
    console.log(
      "Four preload requests before the bundle, one retry for a short response, visible failures for bad data and missing JS, and a deep-link reload passed",
    );
  } finally {
    await browser.close();
  }
})();
