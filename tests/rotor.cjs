const { PerspectiveCamera } = require("three");
const assert = require("node:assert/strict");
const text = Array.from({ length: 16 }, (_, i) => "t" + i).join(" ");
const cfg = { mask: "Window 4", attention: "GQA", precision: "INT4" };
const hash =
  "scores/2?" +
  new URLSearchParams({ ...cfg, prompt: text, view: 1, q: 12, k: 11, h: 3 });
require("./district.cjs")(hash, async ({ p, proof, index }) => {
  const { decode } = await import("../decoder.mjs");
  const { rotorView, local, polar, rotor } = await import("../rotor.mjs");
  const model = decode(text, cfg);
  let taps = 0,
    checks = 0;
  const verify = async (q, k, h = 2) => {
    assert.equal(await index("scoreQuery"), q);
    assert.equal(await index("scoreKey"), k);
    assert.equal(await index("scoreHead"), h);
    const wheel = rotor(model, 1, h, q, k);
    const selected = wheel.blades[k];
    assert(
      (await p.textContent("#scoreRead")).includes(
        selected.mask || (100 * selected.weight).toFixed(2) + "%",
      ),
    );
  };
  await verify(11, 10);
  const sizes = [
    [1360, 850],
    [344, 790],
    [320, 568],
    [412, 915],
    [568, 320],
    [640, 360],
    [590, 550],
    [800, 660],
    [820, 720],
    [1440, 700],
    [1152, 900],
    [1280, 620],
    [960, 490],
    [1920, 1080],
    [768, 1024],
    [360, 740],
  ];
  async function positions(w, h) {
    const q = await index("scoreQuery");
    const wheel = rotor(
      model,
      1,
      await index("scoreHead"),
      q,
      await index("scoreKey"),
    );
    const pose = rotorView(1, w, h);
    const cam = new PerspectiveCamera(42, w / h, 0.09, 180);
    cam.position.copy(pose.position).add(pose.offset);
    cam.lookAt(pose.position);
    cam.updateMatrixWorld();
    const pts = [];
    function probe(p, b) {
      const pt = local(1, p.x, p.y, p.z).project(cam);
      pts.push({
        x: Math.round(w * (1 + pt.x) * 0.5),
        y: Math.round(h * (1 - pt.y) * 0.5),
        key: b.k,
        tip:
          "Q" +
          (q + 1) +
          " → K" +
          (b.k + 1) +
          " · " +
          (b.mask || (b.weight * 100).toFixed(2) + "%"),
      });
    }
    for (const b of wheel.blades) probe(polar(3.205, b.u, 0.271), b);
    for (const b of wheel.blades) {
      probe(polar(2.17, b.u, 0.279), b);
      if (b.weight > 0.05)
        probe(polar(1.52, 0.5 * (b.start + b.stop), 0.451), b);
    }
    const errors = await p.evaluate(async (pts) => {
      await new Promise((r) =>
        requestAnimationFrame(() => requestAnimationFrame(r)),
      );
      const el = (id) => document.getElementById(id);
      const blocked = [];
      for (const { x, y, key, tip } of pts) {
        const e = document.elementFromPoint(x, y);
        if (e !== el("world")) {
          blocked.push([key, x, y, e?.id, e?.tagName]);
          continue;
        }
        e.dispatchEvent(
          new PointerEvent("pointermove", { clientX: x, clientY: y }),
        );
        if (el("tip").hidden || !el("tip").textContent.startsWith(tip))
          blocked.push([key, x, y, tip, el("tip").textContent]);
      }
      for (const e of document.querySelectorAll(
        "#scorebar button,#scorebar select",
      )) {
        const b = e.getBoundingClientRect();
        const other = document.elementFromPoint(
          b.x + b.width * 0.5,
          b.y + b.height * 0.5,
        );
        if (!e.contains(other) || b.left < 0 || b.right > innerWidth)
          blocked.push([e.id, b.left, b.right, other?.id]);
      }
      return blocked;
    }, pts);
    assert.deepEqual(errors, [], JSON.stringify([w, h, errors.slice(0, 4)]));
    // Test the last hovered key after the deferred tooltip layout.
    const bounds = Array.from({ length: 64 }, (_, i) => {
      const p = polar(3.64, (i * Math.PI) / 32, 0.225);
      const t = local(1, p.x, p.y, p.z).project(cam);
      return [(1 + t.x) * w * 0.5, (1 - t.y) * h * 0.5];
    });
    const visible = await p.evaluate(async (bounds) => {
      await new Promise((r) =>
        requestAnimationFrame(() => requestAnimationFrame(r)),
      );
      const el = document.getElementById("tip");
      if (el.hidden || getComputedStyle(el).visibility === "hidden")
        return null;
      const t = el.getBoundingClientRect();
      return bounds.filter(
        ([x, y]) => x > t.left && x < t.right && y > t.top && y < t.bottom,
      );
    }, bounds);
    if (w === 1360 || w === 344) assert(visible);
    if (visible) assert.deepEqual(visible, []);
    checks += pts.length;
    return pts;
  }
  for (const [w, h] of sizes) {
    await p.setViewportSize({ width: w, height: h });
    await positions(w, h);
    if (w === 1360 || w === 344) await proof("scores-" + w);
  }
  for (const [width, height] of sizes.slice(0, 2)) {
    await p.setViewportSize({ width, height });
    const pts = await positions(width, height);
    for (const { x, y, key } of [
      pts[0],
      pts[8],
      pts[11],
      pts[15],
      pts.at(-1),
    ]) {
      if (width === 344) await p.touchscreen.tap(x, y);
      else await p.mouse.click(x, y);
      await p.waitForSelector("#scoreNote");
      assert.equal(await index("token"), 11);
      assert.equal(await index("head"), 2);
      assert.equal(
        await p.getAttribute(
          "#scoreNote button[aria-pressed=true]",
          "data-key",
        ),
        String(key),
      );
      await p.click("#close");
      await verify(11, key);
      taps++;
    }
    await p.selectOption("#scoreQuery", { index: 15 });
    await p.selectOption("#scoreHead", { index: 1 });
    await p.selectOption("#scoreKey", { index: 12 });
    await verify(15, 12, 1);
    await p.tap("#inspectScore");
    await p.waitForSelector("#scoreNote");
    await p.locator("#scoreNote button").nth(14).tap();
    await p.click("#close");
    await verify(15, 14, 1);
    await p.tap("#share");
    const url = await p.inputValue("#snapshotUrl");
    assert(
      url.includes("#flight/scores/2?") &&
        url.includes("q=16") &&
        url.includes("h=2") &&
        url.includes("k=15") &&
        !url.includes("prompt="),
      url,
    );
    await p.keyboard.press("Escape");
    await p.click("#scoreReturn");
    await p.waitForSelector("#headbar");
    assert.equal(
      await p.getAttribute("#headbar button:nth-of-type(3)", "aria-pressed"),
      "true",
    );
    await p.tap("#scoreEnter");
    await p.waitForSelector("#scorebar");
    await p.selectOption("#scoreQuery", { index: 11 });
    await p.selectOption("#scoreHead", { index: 2 });
    await p.selectOption("#scoreKey", { index: 10 });
    await verify(11, 10);
  }
  // The D-pad moves between keys and rows without opening a panel.
  await p.evaluate(() => {
    const pad = (window.testPad = {
      axes: [0, 0, 0, 0],
      buttons: Array.from({ length: 16 }, () => ({ pressed: false, value: 0 })),
    });
    Object.defineProperty(navigator, "getGamepads", { value: () => [pad] });
  });
  const button = async (i) =>
    p.evaluate(async (i) => {
      const next = () =>
        new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        );
      window.testPad.buttons[i].pressed = true;
      await next();
      window.testPad.buttons[i].pressed = false;
      await next();
    }, i);
  await button(15);
  await verify(11, 11);
  await button(12);
  await verify(10, 11);
  await button(13);
  await verify(11, 11);
  await button(13);
  await verify(12, 11);
  await button(0);
  await p.waitForSelector("#scoreNote");
  assert.equal(await index("token"), 12);
  await button(1);
  await p.waitForSelector("aside", { state: "hidden" });
  await p.fill("#prompt", "Hi");
  await p.waitForFunction(
    () => document.querySelector("#scoreQuery").options.length === 1,
  );
  assert.equal(await index("scoreKey"), 0);
  assert.equal(await index("scoreQuery"), 0);
  assert((await p.textContent("#scoreRead")).includes("100.00%"));
  await p.keyboard.press("Escape");
  await p.click("#scoreReturn");
  await p.waitForSelector("#headbar");
  await p.tap("#scoreEnter");
  await p.waitForSelector("#scorebar");
  await p.tap("#inspectScore");
  await p.selectOption("#layer", { index: 2 });
  await p.click("#close");
  assert(p.url().includes("#flight/scores/3"));
  assert.equal(await index("scoreKey"), 0);
  console.log(
    checks,
    "softmax contacts on",
    sizes.length,
    "screens,",
    taps,
    "arcs and sectors inspected. Mask, selected contribution, share, touch and return passed",
  );
});
