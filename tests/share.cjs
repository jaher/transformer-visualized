const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const base = process.argv[2] || "http://localhost:8080/";
    const errors = [],
      sent = [];
    async function page(width) {
      const p = await b.newPage({
        viewport: { width, height: width === 344 ? 790 : 850 },
        hasTouch: true,
        deviceScaleFactor: 1,
        reducedMotion: "reduce",
      });
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("request", (r) => sent.push(r.url()));
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 200));
      });
      await p.addInitScript(() =>
        Object.defineProperty(navigator, "clipboard", {
          value: {
            writeText: async (v) => {
              window.testCopy = v;
            },
          },
        }),
      );
      await p.addInitScript(() => {
        window.pad = {
          axes: [0, 0, 0, 0],
          buttons: Array.from({ length: 16 }, () => ({
            pressed: false,
            value: 0,
          })),
        };
        Object.defineProperty(navigator, "getGamepads", { value: () => [pad] });
      });
      return p;
    }
    const p = await page(1360);
    const press = (key) =>
      p.evaluate(async (key) => {
        const frame = () => new Promise((r) => requestAnimationFrame(r));
        pad.buttons[key].pressed = true;
        await frame();
        await frame();
        pad.buttons[key].pressed = false;
        await frame();
      }, key);
    const open = async (p, s) => {
      await p.goto(s);
      await p.waitForSelector("#boot", { state: "hidden" });
    };
    const snap = async (p) => p.inputValue("#snapshotUrl");
    const jump = async (p, href) => {
      await p.evaluate((v) => {
        location.hash = v;
      }, href);
      await p.waitForTimeout(290);
    };
    await open(p, base + "#flight/4/2");
    const text = "unlistedprompt / 雪 & # ?\nThe light is";
    const source = "privatesource here & now";
    await p.fill("#prompt", text);
    await p.locator("#prompt").blur();
    await p.click("#settings");
    const choices = {
      attention: "GQA",
      position: "Sinusoidal",
      mask: "Window 4",
      precision: "INT4",
      layout: "Paged",
      checkpoint: "Initial",
      mlp: "MoE",
      norm: "LayerNorm",
      beamScope: "Last query",
    };
    for (const [name, v] of Object.entries(choices))
      await p.selectOption("#" + name, v);
    await p.click("#close");
    await p.click("#headbar button:nth-of-type(4)");
    await p.click("#plus");
    await p.click("#share");
    const minimal = await snap(p);
    assert(
      !minimal.includes("prompt=") &&
        !minimal.includes("source=") &&
        !minimal.includes("pose="),
    );
    assert(
      minimal.includes("#flight/4/2?view=1") && minimal.includes("h=3"),
      minimal,
    );
    await p.screenshot({ path: "/tmp/proof/share-1360.png" });
    await p.check("#withText");
    await p.check("#withPose");
    const full = await snap(p);
    await p.click("#copyView");
    assert.equal(await p.evaluate(() => window.testCopy), full);
    await p.keyboard.press("Escape");
    await p.waitForSelector("#snapshot", { state: "hidden" });
    assert(!p.url().includes("prompt="));
    const q = await page(344);
    await open(q, full);
    assert.equal(await q.inputValue("#prompt"), text);
    assert.equal(
      await q.getAttribute("#headbar button:nth-of-type(4)", "aria-pressed"),
      "true",
    );
    await q.tap("#share");
    await q.check("#withPose");
    assert.equal(
      new URL(await snap(q)).hash.split("pose=")[1],
      new URL(full).hash.split("pose=")[1],
    );
    await q.tap("#exitShare");
    for (const [width, height] of [
      [720, 560],
      [344, 790],
    ]) {
      await q.setViewportSize({ width, height });
      await q.waitForTimeout(150);
      await q.tap("#share");
      await q.check("#withPose");
      assert.equal(
        new URL(await snap(q)).hash.split("pose=")[1],
        new URL(full).hash.split("pose=")[1],
      );
      await q.tap("#exitShare");
    }
    await q.tap("#settings");
    for (const [name, v] of Object.entries(choices))
      assert.equal(await q.inputValue("#" + name), v);
    await q.selectOption("#architecture", "Encoder–decoder");
    await q.fill("#sourceText", source);
    await q.tap("#applySource");
    await jump(q, "flight/cross/3");
    const links = { sourceHead: 1, sourceLane: 2, sourceKey: 3 };
    for (const [key, index] of Object.entries(links))
      await q.selectOption("#" + key, { index });
    await q.tap("#inspect");
    const label = await q.textContent("#sourceRead");
    await q.tap("#close");
    await q.tap("#share");
    const safe = await snap(q);
    assert(!safe.includes("prompt=") && !safe.includes("source="));
    await q.check("#withText");
    await q.screenshot({ path: "/tmp/proof/share-344.png" });
    const cross = await snap(q);
    await jump(p, new URL(cross).hash);
    await p.click("#inspect");
    assert.equal(await p.textContent("#sourceRead"), label);
    await p.click("#close");
    for (const [key, index] of Object.entries(links))
      assert.equal(
        await p.locator("#" + key).evaluate((e) => e.selectedIndex),
        index,
      );
    await p.setViewportSize({ width: 820, height: 630 });
    await p.waitForTimeout(140);
    assert.equal(p.url().split("#")[1], cross.split("#")[1]);
    await p.click("#settings");
    assert.equal(await p.inputValue("#sourceText"), source);
    await p.click("#close");
    await jump(p, "node/attention-gqa");
    const name = await p.textContent("#content h2");
    await p.click(".shareNode");
    const record = await snap(p);
    assert(
      !record.includes("prompt=") && record.includes("node/attention-gqa?"),
    );
    await jump(q, new URL(record).hash);
    assert.equal(await q.textContent("#content h2"), name);
    assert.equal(await q.locator("#snapshot").isVisible(), false);
    await q.tap("#close");
    await jump(q, "flight/1?view=1&prompt=one+two+three&q=2&c=11");
    assert.equal(
      await q.locator("#lane").evaluate((el) => el.selectedIndex),
      1,
    );
    assert.equal(
      await q.locator("#component").evaluate((el) => el.selectedIndex),
      10,
    );
    await jump(q, "flight/8?view=1&temperature=1.75&height=Linear");
    assert.equal(await q.inputValue("#temperature"), "1.75");
    assert.equal(await q.inputValue("#heightScale"), "Linear");
    assert.equal(await q.textContent("#degree"), "1.75");
    await jump(
      q,
      "flight/4/3?view=1&h=99&pose=NaN,0,0,1,0,0&mask=Bad&mlp=unknown",
    );
    assert.equal(
      await q.getAttribute("#headbar button", "aria-pressed"),
      "true",
    );
    assert.equal(await q.inputValue("#deck-mask"), "Causal");
    assert(
      sent.every(
        (v) =>
          !v.split("#")[0].includes("unlistedprompt") &&
          !v.split("#")[0].includes("privatesource"),
      ),
    );
    await p.click("#exitShare");
    await p.click("#close");
    await p.evaluate(() => {
      navigator.clipboard.writeText = async () => {
        throw Error("permission denied");
      };
    });
    await p.click("#share");
    await press(13);
    assert.equal(await p.evaluate(() => document.activeElement.id), "withText");
    await press(0);
    assert(await p.isChecked("#withText"));
    await p.click("#copyView");
    await p.waitForFunction(() => document.activeElement.id === "snapshotUrl");
    assert(
      await p.evaluate(
        () =>
          document.activeElement.selectionStart === 0 &&
          document.activeElement.selectionEnd ===
            document.activeElement.value.length,
      ),
    );
    await press(1);
    await p.waitForSelector("#snapshot", { state: "hidden" });
    await p.click("#share");
    assert(!(await p.isChecked("#withText")));
    await p.keyboard.press("Escape");
    await jump(q, "flight/encoder");
    // URL normalization runs on hashchange after the encoder rebuilds.
    await q.waitForURL((url) => url.hash === "#flight/encoder/2");
    assert(q.url().endsWith("#flight/encoder/2"), q.url());
    for (const [width, height] of [
      [320, 568],
      [344, 790],
      [740, 360],
      [375, 667],
    ]) {
      await q.setViewportSize({ width, height });
      await q.waitForTimeout(270);
      const occluded = await q.evaluate(() =>
        [
          ...document.querySelectorAll(
            "#camera button:not([hidden]),#mini,#gatebar select",
          ),
        ]
          .filter((e) => {
            const r = e.getBoundingClientRect();
            return (
              r.width !== 0 &&
              !e.contains(
                document.elementFromPoint(
                  r.x + r.width / 2,
                  r.y + r.height / 2,
                ),
              )
            );
          })
          .map((e) => e.id),
      );
      await q.screenshot({ path: "/tmp/proof/controls-" + width + ".png" });
      assert.deepEqual(occluded, [], width + "px " + occluded);
    }
    await q.tap("#home");
    await q.tap("#ride");
    await q.tap("#hold");
    await q.fill("#scrub", "182");
    const at = await q.inputValue("#scrub");
    await q.setViewportSize({ width: 801, height: 745 });
    await q.waitForTimeout(400);
    assert.equal(await q.getAttribute("#ride", "aria-pressed"), "true");
    assert.equal(await q.inputValue("#scrub"), at);
    await q.tap("#run");
    assert.deepEqual(errors, []);
    console.log(
      "Prompt and source opt-in, model, angles, station, block, head, bridge, embedding, probability scale and malformed links passed",
    );
  } finally {
    await b.close();
  }
})();
