const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage({
      viewport: { width: 1360, height: 850 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
      hasTouch: true,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 240));
    });
    p.setDefaultTimeout(16000);
    await p.goto((process.argv[2] || "http://localhost:8080/") + "#flight/2");
    await p.waitForSelector("#gatebar");
    const choose = (name) =>
      p.locator("#gatebar button").filter({ hasText: name }).click();
    const proof = async (name) => {
      await p.waitForTimeout(850);
      await p.screenshot({ path: "/tmp/proof/" + name + ".png" });
    };
    async function target(text) {
      const point = await p.evaluate((text) => {
        const c = document.querySelector("#world"),
          tip = document.querySelector("#tip");
        for (let x = 300; x < 1120; x += 5) {
          c.dispatchEvent(
            new PointerEvent("pointermove", { clientX: x, clientY: 420 }),
          );
          if (!tip.hidden && tip.textContent.startsWith(text)) return x;
        }
      }, text);
      assert(point, text);
      await p.mouse.click(point, 420);
    }
    await proof("position");
    await target("future · 1 / 0.01 rad");
    assert.equal(await p.inputValue("#section"), "Position");
    assert.equal(await p.locator("#token").evaluate((e) => e.selectedIndex), 1);
    assert((await p.innerText("#data")).includes("0.0100"));
    await p.click("#close");
    await choose("Sinusoidal");
    await proof("sine");
    await p.click("#inspect");
    assert.match(await p.innerText("#data"), /POSITION OFFSET/i);
    await p.click("#close");
    await choose("None");
    await p.click("#inspect");
    assert.match(await p.innerText("#data"), /No sinusoidal/);
    await p.click("#close");
    await p.click('[title="Normalization"]');
    await choose("LayerNorm");
    await target("Channel 7 ·");
    assert.equal(await p.inputValue("#channel"), "Channel 7");
    const { decode } = await import("../decoder.mjs");
    const model = decode(await p.inputValue("#prompt"), {
      position: "None",
      norm: "LayerNorm",
    });
    const row = model.layers[0].cache.at(-1).pre;
    const label = await p.innerText("#normEquation");
    assert(label.includes(row.mean.toFixed(4)));
    assert(label.includes(row.output[6].toFixed(4)));
    await p.selectOption("#layer", { index: 1 });
    assert(p.url().includes("#flight/3/2"));
    await proof("layernorm");
    await p.click("#close");
    await p.fill("#prompt", "0 1 2 3 4 5 6 7 8 9 a b c d e f");
    await p.waitForFunction(() =>
      document.querySelector("#meta").textContent.includes("16 tokens"),
    );
    await p.setViewportSize({ width: 344, height: 790 });
    await p.tap('[title="Position"]');
    await p.locator("#gatebar button").first().tap();
    await proof("dials-fold");
    await p.tap('[title="Normalization"]');
    await p.tap("#inspect");
    await proof("norm-fold");
    const sheet = await p.locator("aside").boundingBox();
    assert(sheet.y > 290);
    assert.deepEqual(errors, []);
    console.log(
      "Position dial hit, RoPE angles, sinusoidal offsets, layer and channel selection and fold gate views passed",
    );
  } finally {
    await b.close();
  }
})();
