const { PerspectiveCamera, Vector3 } = require("three");
const assert = require("node:assert/strict");
require("./district.cjs")("8", async ({ p, proof, index }) => {
  const { decode } = await import("../decoder.mjs");
  const { wallX, cellY, columnZ, projectionColumn } =
    await import("../projection.mjs");
  const { elevation, outputView } = await import("../output-deck.mjs");
  const m = decode(await p.inputValue("#prompt"));
  const rank = m.ranking.map((_, i) => projectionColumn(m, i));
  let cells = 0,
    hits = 0;
  async function measure(width, height, zoom) {
    const { target, offset } = outputView(width, height, zoom);
    const eye = new PerspectiveCamera(42, width / height, 0.09, 180);
    eye.position.set(...target).add(new Vector3(...offset));
    eye.lookAt(new Vector3(...target));
    eye.updateMatrixWorld();
    const coords = [];
    for (const [i, r] of rank.entries())
      for (const [d, v] of r.products.entries()) {
        if (zoom && (i !== zoom.rank || d !== zoom.channel)) continue;
        const pt = new Vector3(
          wallX - 0.061,
          elevation + cellY(d),
          columnZ(i, 19),
        ).project(eye);
        coords.push({
          i,
          d,
          x: Math.round((width * (1 + pt.x)) / 2),
          y: Math.round((height * (1 - pt.y)) / 2),
          text: r.item.token + " · C" + (d + 1) + " · " + v.toFixed(5),
        });
      }
    const report = await p.evaluate(async (coords) => {
      await new Promise((r) =>
        requestAnimationFrame(() => requestAnimationFrame(() => r())),
      );
      const failures = [];
      let hidden = 0;
      const c = document.querySelector("#world");
      for (const { x, y, i, d, text } of coords) {
        const e = document.elementFromPoint(x, y);
        if (e !== c) {
          hidden++;
          failures.push([i, d, x, y, e?.id ?? e?.className]);
          continue;
        }
        c.dispatchEvent(
          new PointerEvent("pointermove", { clientX: x, clientY: y }),
        );
        const tip = document.querySelector("#tip");
        if (tip.hidden || !tip.textContent.startsWith(text + " · logit "))
          failures.push([i, d, x, y, tip.textContent]);
      }
      const hazards = [];
      for (const id of [
        "project",
        "wallToken",
        "wallChannel",
        "inspectTerm",
        "focusTerm",
      ]) {
        const el = document.getElementById(id);
        const b = el.getBoundingClientRect();
        const e = document.elementFromPoint(
          b.x + b.width / 2,
          b.y + b.height / 2,
        );
        if (!el.contains(e) || b.right > innerWidth + 0.1 || b.left < 0)
          hazards.push([id, e?.id, b.left, b.right]);
      }
      return {
        errors: failures.length,
        hidden,
        first: failures.slice(0, 4),
        hazards,
      };
    }, coords);
    if (report.errors || report.hazards.length)
      console.log(width, height, JSON.stringify(report));
    {
      assert.equal(report.errors, 0);
      assert.equal(report.hazards.length, 0);
    }
    cells += coords.length;
    return coords;
  }
  await p.click("#project");
  assert(p.url().endsWith("#flight/8/logits"));
  const sizes = [
    [1360, 850],
    [344, 790],
    [320, 568],
    [812, 375],
    [1024, 768],
    [780, 630],
    [414, 896],
    [560, 402],
    [460, 320],
    [890, 640],
    [600, 920],
    [901, 750],
    [375, 520],
    [430, 600],
    [720, 580],
    [768, 1024],
  ];
  for (const [width, height] of sizes) {
    await p.setViewportSize({ width, height });
    await measure(width, height, null);
    if ([344, 1360].includes(width)) await proof("wall-" + width);
  }

  const check = async (i, d) => {
    assert.equal(await index("wallToken"), i);
    assert.equal(await index("wallChannel"), d);
    const product = rank[i].products[d].toFixed(4);
    assert((await p.innerText("#inspectTerm")).includes(product));
  };
  async function click(point, touch) {
    if (touch) await p.touchscreen.tap(point.x, point.y);
    else await p.mouse.click(point.x, point.y);
    await p.waitForSelector("#projectionFactor", { timeout: 5000 });
    assert.equal(await index("candidate"), point.i);
    assert.equal(await index("channel"), point.d);
    await p.click("#close");
    await check(point.i, point.d);
    hits++;
  }
  for (const [width, height] of [
    [1360, 850],
    [344, 790],
    [812, 375],
  ]) {
    await p.setViewportSize({ width, height });
    const coords = await measure(width, height, null);
    for (const j of [0, 95, 191, 303]) await click(coords[j], width !== 1360);
    await p.selectOption("#wallToken", { index: 8 });
    await p.selectOption("#wallChannel", { index: 4 });
    await check(8, 4);
    await p.tap("#focusTerm");
    const [pt] = await measure(width, height, { rank: 8, channel: 4 });
    if (width !== 812) await proof("wall-near-" + width);
    await click(pt, width !== 1360);
    await p.tap("#inspectTerm");
    assert.equal(await index("candidate"), 8);
    assert.equal(await index("channel"), 4);
    await p.selectOption("#candidate", { index: 15 });
    await p.selectOption("#channel", { index: 10 });
    await p.click("#close");
    await measure(width, height, { rank: 15, channel: 10 });
    await p.keyboard.press("z");
    await p.waitForSelector("#focusTerm[aria-pressed='false']");
  }
  await p.setViewportSize({ width: 344, height: 790 });
  await p.evaluate(() => {
    const pad = (window.pad = {
      axes: [0, 0, 0, 0],
      buttons: Array.from({ length: 16 }, () => ({ pressed: false, value: 0 })),
    });
    Object.defineProperty(navigator, "getGamepads", { value: () => [pad] });
  });
  const pad = async (i) =>
    p.evaluate(async (i) => {
      const step = () =>
        new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        );
      pad.buttons[i].pressed = true;
      await step();
      pad.buttons[i].pressed = false;
      await step();
    }, i);
  await pad(15);
  await pad(12);
  await check(16, 11);
  await pad(0);
  await p.waitForSelector("#projectionFactor");
  assert.equal(await index("candidate"), 16);
  assert.equal(await index("channel"), 11);
  await pad(1);
  await p.waitForSelector("aside", { state: "hidden" });
  await p.tap("#focusTerm");
  await p.setViewportSize({ width: 790, height: 344 });
  await measure(790, 344, { rank: 16, channel: 11 });
  await p.setViewportSize({ width: 344, height: 790 });
  await measure(344, 790, { rank: 16, channel: 11 });
  await p.tap("#share");
  const url = await p.inputValue("#snapshotUrl");
  assert(
    url.includes("#flight/8/logits?") &&
      url.includes("rank=17") &&
      url.includes("zoom=1") &&
      url.includes("c=12"),
    url,
  );
  await p.keyboard.press("Escape");
  await p.tap("#project");
  assert(p.url().endsWith("#flight/8"));
  await p.goto(url);
  // Shared links omit a revision query and can load a fresh document.
  // Wait for a presented scene before checking its pointer targets.
  await p.waitForFunction(() => document.getElementById("boot")?.hidden);
  await p.waitForSelector("#wallToken");
  await check(16, 11);
  await measure(344, 790, { rank: 16, channel: 11 });
  console.log(
    cells +
      " tile centres, " +
      hits +
      " taps, both axes, zoom, gamepad, rotation and shared selection passed",
  );
});
