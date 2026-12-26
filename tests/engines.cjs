const { mkdirSync } = require("node:fs");
const assert = require("node:assert/strict");
const pw = require("playwright");

async function check(engine, url) {
  const chromium = engine === "chromium";
  const browser = await pw[engine].launch({
    headless: process.env.HEADED !== "1",
    ...(chromium
      ? {
          executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
          args: ["--enable-unsafe-swiftshader"],
        }
      : {}),
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 1360, height: 850 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
      hasTouch: true,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (
        m.type() === "error" ||
        m.text().includes("WEBGL_debug_renderer_info is deprecated")
      )
        errors.push(m.text().slice(0, 320));
    });
    p.setDefaultTimeout(25000);
    await p.goto(url);
    await p.waitForSelector("#boot", { state: "hidden" });
    async function capture(label) {
      await p.waitForTimeout(550);
      // Read a horizontal strip directly from the WebGL drawing buffer within
      // the same animation callback group as the scene. Exclude the DOM.
      const [width, height, error, lit] = await p.evaluate(
        () =>
          new Promise((resolve) => {
            // Reduced motion stops submitting frames when the scene is
            // stationary. Request a fresh render at this same resolution
            // before sampling the unpreserved WebGL drawing buffer.
            window.dispatchEvent(new Event("resize"));
            requestAnimationFrame(() => {
              const gl = document.querySelector("#world").getContext("webgl2");
              const w = gl.drawingBufferWidth,
                h = gl.drawingBufferHeight,
                pixels = new Uint8Array(w * 8 * 4);
              gl.readPixels(
                0,
                Math.floor(h * 0.5),
                w,
                8,
                gl.RGBA,
                gl.UNSIGNED_BYTE,
                pixels,
              );
              let n = 0;
              for (let i = 0; i < pixels.length; i += 4)
                if (Math.max(pixels[i], pixels[i + 1], pixels[i + 2]) > 70) n++;
              resolve([w, h, gl.getError(), n]);
            });
          }),
      );
      assert(width > 0 && height > 0);
      assert.equal(error, 0);
      assert(lit > 10, [engine, label, width, height, lit].join(" "));
      await p.screenshot({
        path: "/tmp/proof/engines-" + engine + "-" + label + ".png",
      });
    }
    await capture("overview");
    await p.click('[title="Attention"]');
    await p.waitForSelector("#headbar");
    await capture("heads");
    await p.fill("#prompt", "The model reads the input");
    await p.keyboard.press("Enter");
    await p.waitForSelector("#scrub");
    await p.fill("#scrub", "154");
    await p.click("#readout");
    await p.waitForSelector("#signal");
    assert.match(await p.innerText("#stepName"), /Weighted values/);
    assert.equal(await p.locator("#flowCells button").count(), 16);
    await p.click("#close");
    if (await p.isVisible("#scrub")) await p.click("#run");
    await p.click("#home");
    await p.setViewportSize({ width: 344, height: 790 });
    await capture("fold");
    await p.tap("#search");
    assert.equal(await p.locator("#matches a").count(), 256);
    await p.fill("#query", "RoPE");
    await p.locator(".result").first().tap();
    await p.waitForSelector("#source-record", { state: "attached" });
    const record = JSON.parse(await p.textContent("#source-record pre"));
    assert.match(JSON.stringify(record), /rotary|RoPE/i);
    await p.screenshot({
      path: "/tmp/proof/engines-" + engine + "-reader.png",
    });
    await p.tap("#close");
    await p.evaluate(() => (location.hash = "#flight/dual"));
    await p.waitForSelector("#mini.pair");
    await capture("dual");
    assert.deepEqual(errors, []);
    console.log(
      engine,
      browser.version(),
      "WebGL overview, attention, weighted values, fold, 256 links, RoPE record and both stacks passed",
    );
  } finally {
    await browser.close();
  }
}
(async () => {
  mkdirSync("/tmp/proof", { recursive: true });
  const engines = process.argv.slice(3);
  for (const name of engines.length ? engines : ["chromium"])
    await check(name, process.argv[2] || "http://localhost:8080/");
})();
