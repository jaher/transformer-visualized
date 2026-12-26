const assert = require("node:assert/strict");
require("./district.cjs")("0", async ({ p, proof, fold }) => {
  const visible = (s) => p.locator(s).isVisible();
  const key = (k) => p.keyboard.press(k);
  const check = async (active) => {
    await p.waitForSelector("#focusTray", {
      state: active ? "visible" : "hidden",
    });
    assert.equal(await visible("header"), !active);
    assert.equal(
      await p.evaluate(() => document.body.classList.contains("clear")),
      active,
    );
    if (active)
      for (const s of [
        "#hud",
        "#camera",
        "footer",
        "#labels",
        "#mini",
        "#prediction",
        "#tip",
      ])
        assert.equal(await visible(s), false, s);
    assert(await visible("#world"));
  };
  await p.evaluate(() => document.fonts.ready);
  await p.waitForSelector("#search");
  const sizes = [
    [1360, 850],
    [344, 790],
    [320, 568],
    [375, 667],
    [375, 596],
    [390, 844],
    [540, 720],
    [720, 680],
    [820, 630],
    [1024, 440],
    [812, 375],
    [720, 365],
    [620, 385],
    [568, 320],
    [490, 390],
    [500, 520],
    [460, 430],
    [455, 576],
    [551, 600],
    [760, 584],
    [883, 505],
    [1080, 600],
    [1210, 670],
    [1080, 670],
    [1081, 670],
    [1090, 680],
    [1199, 660],
    [1209, 670],
    [1310, 680],
    [1380, 640],
    [1210, 681],
    [1210, 547],
    [1360, 495],
    [912, 412],
    [430, 600],
    [344, 584],
    [320, 512],
  ];
  sizes.push(
    [342, 770],
    [343, 790],
    [381, 790],
    [382, 790],
    [471, 790],
    [761, 790],
    [891, 790],
    [1061, 790],
  );
  for (const [width, height] of sizes) {
    await p.setViewportSize({ width, height });
    const result = await p.evaluate(() => {
      let left = 0;
      for (const e of document.querySelectorAll("header a,header button")) {
        const r = e.getBoundingClientRect();
        if (!r.width) continue;
        const mid = document.elementFromPoint(
          r.x + r.width / 2,
          r.y + r.height / 2,
        );
        if (
          !e.contains(mid) ||
          r.width < 34 ||
          r.left < left ||
          r.right > innerWidth ||
          e.scrollWidth > e.clientWidth + 1 ||
          e.scrollHeight > e.clientHeight + 1
        )
          return [
            e.outerHTML.slice(0, 78),
            r.left,
            r.width,
            r.right,
            e.scrollWidth,
            e.scrollHeight,
          ];
        left = r.right;
      }
      return null;
    });
    assert.equal(result, null, JSON.stringify({ width, height, result }));
  }
  await p.setViewportSize({ width: 1360, height: 850 });
  await key("h");
  await check(true);
  assert(!(await visible("#playView")));
  await proof("clear-1360");
  await key("r");
  await p.waitForSelector("#playView");
  await key("Space");
  await p.waitForSelector("#playView.resume");
  const frozen = await p.inputValue("#scrub");
  await key("Escape");
  await check(false);
  assert.equal(await p.inputValue("#scrub"), frozen);
  assert.equal(await p.getAttribute("#ride", "aria-pressed"), "true");
  await p.click("#clearView");
  await p.click("#playView");
  await p.waitForSelector("#playView:not(.resume)");
  await key("Space");
  await p.waitForSelector("#playView.resume");
  if (await p.evaluate(() => document.fullscreenEnabled)) {
    await key("f");
    await p.waitForFunction(() => !!document.fullscreenElement);
    await key("f");
    await p.waitForFunction(() => !document.fullscreenElement);
    await p.click("#fillScreen");
    await p.waitForFunction(() => !!document.fullscreenElement);
  }
  await p.click("#showControls");
  await p.waitForFunction(() => !document.fullscreenElement);
  await check(false);
  await p.click("#run");
  await p.evaluate(() => {
    const pad = (window.pad = {
      axes: [0, 0, 0, 0],
      buttons: Array.from({ length: 16 }, () => ({ value: 0, pressed: false })),
    });
    Object.defineProperty(navigator, "getGamepads", { value: () => [pad] });
  });
  const button = async (i, active) => {
    await p.evaluate((i) => (pad.buttons[i].pressed = true), i);
    await check(active);
    await p.evaluate((i) => (pad.buttons[i].pressed = false), i);
    await p.evaluate(
      () =>
        new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(() => r())),
        ),
    );
  };
  await button(8, true);
  await button(1, false);
  await button(8, true);
  await key("m");
  await check(false);
  await p.waitForSelector("aside");
  assert(!(await visible("#clearView")));
  await key("Escape");
  await p.waitForSelector("aside", { state: "hidden" });
  await fold();
  await p.tap("#clearView");
  await check(true);
  await proof("clear-344");
  await p.tap("#flyView");
  await p.waitForSelector("#playView");
  await p.tap("#playView");
  await p.waitForSelector("#playView.resume");
  await p.tap("#showControls");
  await check(false);
  assert.equal(await p.getAttribute("#ride", "aria-pressed"), "true");
  await p.tap("#run");
  await p.tap("#tour");
  await p.waitForSelector("#narrator");
  await p.tap("#clearView");
  await check(true);
  assert(await visible("#narrator"));
  await p.tap("#playView");
  await p.waitForSelector("#playView:not(.resume)");
  await p.tap("#playView");
  await p.waitForSelector("#playView.resume");
  await p.tap("#next");
  assert((await p.innerText("#counter")).includes("2 / 18"));
  await key("i");
  await check(false);
  await p.waitForSelector("aside");
  console.log(
    sizes.length +
      " header layouts, clean flight, fullscreen, frozen playback, touch, gamepad, map and captioned tour passed",
  );
});
