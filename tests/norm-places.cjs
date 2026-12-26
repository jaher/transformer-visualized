const assert = require("node:assert/strict");
const cfg = {
  architecture: "Encoder–decoder",
  norm: "LayerNorm",
  attention: "MQA",
  source: "a star",
};
const text = "The future of intelligence is";
const hash =
  "3/2?" +
  new URLSearchParams({
    view: 1,
    ...cfg,
    prompt: text,
    q: 3,
    c: 7,
    site: "cross",
  });
require("./district.cjs")(hash, async ({ p, proof, choose, index }) => {
  const { decode } = await import("../decoder.mjs");
  const { gateResult } = await import("../normalization.mjs");
  const { gateBase, normView } = await import("../norm-view.mjs");
  const { PerspectiveCamera, Vector3 } = require("three");
  const { gateX } = await import("../normalization.mjs");
  let points = 0;
  let seen = 0,
    n = 0;
  async function verify(l, t, d, s) {
    await p.waitForSelector("#normEquation");
    assert.equal(await index("layer"), l);
    assert.equal(await index("token"), t);
    assert.equal(await index("channel"), d);
    assert.equal(await index("normSite"), s);
    const model = decode(await p.inputValue("#prompt"), cfg);
    const expected = gateResult(model, l, t, s);
    const vals = await p
      .locator("#normEquation span")
      .evaluateAll((nodes) => nodes.map((el) => Number(el.title)));
    for (const [j, v] of [
      expected.input[d],
      expected.center,
      expected.divisor,
      expected.stat.output[d],
    ].entries())
      assert(Math.abs(v - vals[j]) < 1e-12, v + " vs " + vals[j]);
    seen++;
  }
  async function checkLayout() {
    const { width: w, height: h } = p.viewportSize();
    const l = seen === 0 ? 1 : 2;
    const { position, offset } = normView(l, w, h);
    const cam = new PerspectiveCamera(42, w / h, 0.09, 180);
    cam.position.copy(position).add(offset);
    cam.lookAt(position);
    cam.updateMatrixWorld();
    const expected = gateResult(decode(text, cfg), l, l === 1 ? 2 : 3, 2);
    const scale =
      1.44 /
      Math.max(
        1,
        ...expected.input.map(Math.abs),
        ...expected.stat.output.map(Math.abs),
      );
    const samples = [];
    for (let d = 0; d < 16; d++)
      for (const [side, v] of [
        expected.input[d],
        expected.stat.output[d],
      ].entries()) {
        const z = (d - 7.5) * 0.403 + (side ? 0.077 : -0.077);
        const tip = new Vector3(
          gateX(l) - 0.19,
          gateBase + 1.87 + v * scale,
          z,
        ).project(cam);
        samples.push([
          d,
          Math.round(w * (tip.x + 1) * 0.5),
          Math.round(h * (1 - tip.y) * 0.5),
        ]);
      }
    const result = await p.evaluate(async (samples) => {
      for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
      const bad = [];
      for (const el of document.querySelectorAll(
        "#gatebar button,#gatebar select,#inspect",
      )) {
        const { x, y, width, height } = el.getBoundingClientRect();
        const actual = document.elementFromPoint(
          x + width * 0.5,
          y + height * 0.5,
        );
        if (
          x < 0 ||
          x + width > innerWidth ||
          y < 0 ||
          y + height > innerHeight ||
          !el.contains(actual) ||
          width < 30 ||
          height < 26
        )
          bad.push([el.id || el.textContent, x, y, width, height, actual?.id]);
      }
      const world = document.getElementById("world");
      const tip = document.getElementById("tip");
      for (const [d, x, y] of samples) {
        const el = document.elementFromPoint(x, y);
        world.dispatchEvent(
          new PointerEvent("pointermove", { clientX: x, clientY: y }),
        );
        if (
          el !== world ||
          tip.hidden ||
          !tip.textContent.startsWith("Channel " + (1 + d) + " ·")
        )
          bad.push([d, x, y, el?.id, tip.textContent]);
      }
      return bad;
    }, samples);
    points += samples.length;
    assert.deepEqual(result, [], JSON.stringify([p.viewportSize(), result]));
    n += 5;
  }
  const place = async (s, t) => {
    assert.equal(await p.inputValue("#normPlace"), String(s));
    assert.equal(await index("gateToken"), t + 1);
  };
  await place(2, 2);
  await checkLayout();
  await proof("placement-1360");
  await p.click("#inspect");
  await verify(1, 2, 6, 2);
  await p.selectOption("#layer", { index: 2 });
  await p.selectOption("#channel", { index: 12 });
  await p.selectOption("#normSite", { index: 1 });
  await p.selectOption("#token", { index: 1 });
  await verify(2, 1, 12, 1);
  await p.click("#close");
  await place(1, 1);
  await p.keyboard.press("z");
  await place(0, 1);
  await choose("RMSNorm");
  cfg.norm = "RMSNorm";
  await p.selectOption("#normPlace", "2");
  await p.selectOption("#gateToken", { index: 4 });
  await p.click("#inspect");
  await verify(2, 3, 12, 2);
  await p.click("#close");
  for (const [width, height] of [
    [344, 790],
    [568, 320],
    [280, 653],
    [320, 568],
    [390, 844],
    [489, 630],
    [491, 480],
    [890, 480],
    [650, 530],
    [790, 344],
    [414, 392],
    [960, 640],
    [1366, 768],
    [768, 940],
    [1024, 690],
    [344, 790],
  ]) {
    await p.setViewportSize({ width, height });
    await checkLayout();
    await place(2, 3);
    if ([344, 568, 280].includes(width)) await proof("placement-" + width);
  }
  await p.tap("#inspect");
  await verify(2, 3, 12, 2);
  await p.tap("#close");
  await p.evaluate(() => {
    const pad = (window.pad = {
      axes: [0, 0, 0, 0],
      buttons: Array.from({ length: 16 }, () => ({
        pressed: false,
        value: 0,
      })),
    });
    Object.defineProperty(navigator, "getGamepads", { value: () => [pad] });
  });
  const pad = (i) =>
    p.evaluate(async (i) => {
      const tick = () =>
        new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        );
      pad.buttons[i].pressed = true;
      await tick();
      pad.buttons[i].pressed = false;
      await tick();
    }, i);

  await pad(11);
  await place(1, 3);
  await pad(15);
  await pad(12);
  await place(1, 2);
  await pad(0);
  await verify(2, 2, 13, 1);
  await pad(1);
  await p.waitForSelector("aside", { state: "hidden" });
  await p.tap("#share");
  const anonymous = await p.inputValue("#snapshotUrl");
  assert(!/prompt=|source=/.test(anonymous));
  assert(
    anonymous.includes("#flight/3/3?") &&
      anonymous.includes("site=mlp") &&
      anonymous.includes("q=3") &&
      anonymous.includes("c=14"),
    anonymous,
  );
  await p.check("#withText");
  const url = await p.inputValue("#snapshotUrl");
  await p.keyboard.press("Escape");
  await p.selectOption("#normPlace", "0");
  await p.goto(url);
  // Shared links omit a revision query and can load a fresh document.
  // Wait for a presented scene before checking its pointer targets.
  await p.waitForFunction(() => document.getElementById("boot")?.hidden);
  await p.waitForFunction(
    () => document.getElementById("normPlace")?.value === "1",
  );
  await place(1, 2);
  await p.tap("#inspect");
  await verify(2, 2, 13, 1);
  await p.tap("#close");
  await p.fill("#prompt", "a");
  await p.locator("#prompt").blur();
  await p.waitForFunction(
    () => document.getElementById("gateToken").options.length === 2,
  );
  await place(1, 0);
  await p.selectOption("#gateToken", { index: 0 });
  await p.fill("#prompt", "a book of new ideas");
  await p.locator("#prompt").blur();
  await p.waitForFunction(
    () => document.getElementById("gateToken").options.length === 6,
  );
  await place(1, -1);
  await p.tap("#inspect");
  await verify(2, 4, 13, 1);
  await p.tap("#close");
  await p.evaluate(() => (location.hash = "#flight/3/2?view=1&site=cross"));
  await p.waitForFunction(
    () => document.getElementById("normPlace").options.length === 2,
  );
  await place(0, -1);
  await p.keyboard.press("z");
  await place(1, -1);
  const start = new URL(p.url());
  start.hash = "#node/techniques-rmsnorm";
  // A fresh document skips any earlier trip to the gate.
  await p.goto(start.href);
  await p.reload();
  await p.waitForSelector("#boot", { state: "hidden" });
  await p.waitForSelector("#nodeActions");
  await p.tap("#close");
  await p.tap("#inspect");
  await p.waitForSelector("#normEquation");
  assert.equal(await index("normSite"), 0);
  assert.equal(await index("token"), 4);
  await p.tap("#close");
  await p.tap('[title="Embedding"]');
  await p.tap('[title="Normalization"]');
  await place(0, -1);
  console.log(
    points,
    "bar tips,",
    n,
    "controls,",
    seen,
    "exact normalization selections, gate order, gamepad, links, prompt changes and decoder-only fallback passed",
  );
});
