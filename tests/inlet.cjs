const assert = require("node:assert/strict");
const { PerspectiveCamera, Vector3 } = require("three");
require("./district.cjs")("1/tokens", async ({ p, proof, index }) => {
  const { inlet, portZ } = await import("../inlet.mjs");
  const { decode } = await import("../decoder.mjs");
  const { sockets } = await import("../cartridge.mjs");
  let hits = 0,
    clicks = 0,
    controls = 0;
  assert.equal(await p.inputValue("#inputView"), "Tokens");
  const m = decode(await p.inputValue("#prompt"));
  const n = m.tokens.length;
  const list = sockets(m, (i) => portZ(i, n));
  async function check(w, h, t, d, zoom, click = false) {
    const v = inlet(w, h, n, t, zoom),
      cam = new PerspectiveCamera(42, w / h, 0.09, 180);
    cam.position.copy(v.position).add(v.offset);
    cam.lookAt(v.position);
    cam.updateMatrixWorld();
    const points = [];
    for (const s of list) {
      if (zoom && s !== list[t]) continue;
      for (const c of s.cells) {
        const p = c.p.clone().project(cam);
        points.push([
          Math.round(((p.x + 1) * w) / 2),
          Math.round(((1 - p.y) * h) / 2),
          c.caption,
          c.token,
          c.key,
        ]);
      }
    }
    const result = await p.evaluate(async (points) => {
      await new Promise((r) =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        ),
      );
      const bad = [],
        ui = [];
      const el = (id) => document.getElementById(id);
      const ride = el("ride");
      if (
        getComputedStyle(ride, "::after").content.includes("Fly") &&
        getComputedStyle(ride.querySelector("span")).display !== "none"
      )
        ui.push("double ride");
      let right = 0;
      for (const id of [
        "inputView",
        "lane",
        "component",
        "embeddingMode",
        "inspect",
      ]) {
        const e = el(id);
        const r = e.getBoundingClientRect();
        if (id === "embeddingMode" && innerWidth > 640) continue;
        const o = document.elementFromPoint(
          r.x + r.width / 2,
          r.y + r.height / 2,
        );
        if (
          !e.contains(o) ||
          r.left < -0.25 ||
          r.right > innerWidth + 0.25 ||
          r.width < 31 ||
          r.height < 26
        )
          ui.push([id, r.left, r.top, r.width, o?.id]);
        if (id !== "inspect") {
          if (r.left < right - 0.5) ui.push(id + " overlaps");
          right = r.right;
        }
      }
      for (const [x, y, c] of points) {
        const o = document.elementFromPoint(x, y);
        if (o !== el("world")) {
          bad.push([x, y, c, "covered by " + o?.id]);
          continue;
        }
        o.dispatchEvent(
          new PointerEvent("pointermove", { clientX: x, clientY: y }),
        );
        const tip = el("tip");
        if (tip.hidden || !tip.textContent.startsWith(c + " · Inspect"))
          bad.push([x, y, c, tip.textContent]);
      }
      el("world").dispatchEvent(new PointerEvent("pointerleave"));
      return { bad: bad.slice(0, 3), ui };
    }, points);
    assert.deepEqual(
      result,
      { bad: [], ui: [] },
      JSON.stringify({ w, h, t, d, zoom, ...result }),
    );
    hits += points.length;
    controls += w > 640 ? 4 : 5;
    if (click) {
      const [x, y] = points.find((v) => v[3] === t && v[4] === d);
      if (w < 700) await p.touchscreen.tap(x, y);
      else await p.mouse.click(x, y);
      await p.waitForSelector("#lookup", { timeout: 2600 });
      assert.equal(await index("token"), t);
      assert.equal(await index("channel"), d);
      await p.click("#close");
      assert.equal(await index("lane"), t);
      assert.equal(await index("component"), d);
      clicks++;
    }
  }
  await check(1360, 850, n - 1, 13, false, true);
  await proof("tokens-1360");
  await p.keyboard.press("z");
  assert.equal(await p.inputValue("#inputView"), "Zoom");
  assert(p.url().endsWith("#flight/1/zoom"));
  await check(1360, 850, n - 1, 13, true);
  await proof("zoom-1360");
  for (const [w, h] of [
    [344, 790],
    [568, 320],
    [320, 568],
    [280, 653],
    [396, 852],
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
    await p.setViewportSize({ width: w, height: h });
    await check(w, h, n - 1, 13, true, w === 344);
    if ([344, 568, 280].includes(w)) await proof("zoom-" + w);
  }
  await p.selectOption("#inputView", "Tokens");
  await check(344, 790, 1, 3, false, true);
  await proof("tokens-344");
  await p.selectOption("#inputView", "Zoom");
  await check(344, 790, 1, 3, true);
  await p.selectOption("#lane", { index: 2 });
  await check(344, 790, 2, 3, true);
  await p.evaluate(() => {
    const pad = (window.pad = {
      axes: [0, 0, 0, 0],
      buttons: Array.from({ length: 16 }, () => ({ pressed: false, value: 0 })),
    });
    Object.defineProperty(navigator, "getGamepads", { value: () => [pad] });
  });
  const pad = async (i) =>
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
  await pad(15);
  await pad(12);
  assert.equal(await index("lane"), 3);
  assert.equal(await index("component"), 2);
  await check(344, 790, 3, 2, true);
  await pad(0);
  await p.waitForSelector("#lookup");
  assert.equal(await index("token"), 3);
  assert.equal(await index("channel"), 2);
  await pad(1);
  await p.waitForSelector("aside", { state: "hidden" });
  await p.tap("#share");
  const url = await p.inputValue("#snapshotUrl");
  assert(
    url.includes("#flight/1/zoom?") &&
      url.includes("q=4") &&
      url.includes("c=3"),
    url,
  );
  await p.keyboard.press("Escape");
  await p.selectOption("#inputView", "Bars");
  assert(p.url().endsWith("#flight/1"));
  await p.goto(url);
  // Shared links omit a revision query and can load a fresh document.
  // Wait for a presented scene before checking its pointer targets.
  await p.waitForFunction(() => document.getElementById("boot")?.hidden);
  await p.waitForSelector("#lane");
  assert.equal(await index("lane"), 3);
  assert.equal(await index("component"), 2);
  await check(344, 790, 3, 2, true);
  console.log(
    hits,
    "token channel hits and",
    controls,
    "controls cleared.",
    clicks,
    "taps, controller, keyboard, rotation, zoom and shared selection passed",
  );
});
