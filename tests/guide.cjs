const assert = require("node:assert/strict");
require("./district.cjs")("0", async ({ p, proof }) => {
  const el = (s) => p.locator(s);
  const press = (key) => p.keyboard.press(key);
  const enter = async () => {
    await press("?");
    await p.waitForSelector("#guide");
  };
  const setMode = async (i) => el("#guideModes button").nth(i).click();
  const tab = () =>
    el("#guideModes [aria-pressed=true]").getAttribute("data-mode");
  const where = () => el("#crumb").textContent();
  const meta = async () =>
    p.evaluate(() => [
      document.activeElement.dataset.flight,
      document.activeElement.dataset.mode,
    ]);
  const view = async (width, height) => {
    await p.setViewportSize({ width, height });
    await p.evaluate(
      () =>
        new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        ),
    );
  };
  const tap = async (id, small = false) => {
    const selector = '[data-flight="' + id + '"]';
    const node = el(selector);
    await node.evaluate((b) =>
      b.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    if (small) await node.tap();
    else await node.click();
  };
  const match = async (id) =>
    assert.equal(await p.evaluate(() => location.hash), "#flight/" + id);
  const controller = async (i) =>
    p.evaluate(
      (i) =>
        new Promise((done) => {
          function frame(f) {
            requestAnimationFrame(() => requestAnimationFrame(f));
          }
          pad.buttons[i].pressed = true;
          frame(() => {
            pad.buttons[i].pressed = false;
            frame(() => done());
          });
        }),
      i,
    );
  await p.evaluate(() => {
    window.pad = {
      axes: [0, 0, 0, 0],
      buttons: Array.from({ length: 16 }, () => ({ value: 0, pressed: false })),
    };
    Object.defineProperty(navigator, "getGamepads", { value: () => [pad] });
  });
  await controller(11);
  await p.waitForSelector("#guide");
  assert.equal(await tab(), "0");
  await proof("guide-1360");
  await controller(15);
  assert.equal(await tab(), "1");
  await controller(13);
  assert((await el("aside").evaluate((b) => b.scrollTop)) > 0);
  await controller(14);
  await controller(13);
  assert.equal((await meta())[0], "ride");
  await controller(0);
  await p.waitForSelector("body.riding", { state: "attached" });
  await p.waitForFunction(() => document.getElementById("scrub").value > 8);
  await press("?");
  await p.waitForSelector("#guide");
  const position = await el("#scrub").inputValue();
  await p.waitForTimeout(440);
  const mark = await el("#scrub").inputValue();
  assert(Math.abs(mark - position) <= 11);
  await controller(13);
  assert.equal((await meta())[0], "resume");
  await controller(0);
  await p.waitForFunction(
    (t) => Number(document.querySelector("#scrub").value) > t,
    Number(mark),
  );
  assert.equal(await el("#ride").getAttribute("aria-pressed"), "true");
  await enter();
  await controller(1);
  assert(!(await el("aside").isVisible()));
  assert.equal(await el("#ride").getAttribute("aria-pressed"), "true");
  assert.equal(await p.evaluate(() => document.activeElement.id), "hold");
  await press("Space");
  assert.equal(await el("#hold").innerText(), "Ⅱ");
  await press("Space");
  assert.equal(await el("#hold").innerText(), "▶");
  await p.click("#run");
  await press("Home");
  await enter();
  const widths = [
    [1360, 850],
    [344, 790],
    [568, 320],
    [480, 308],
    [280, 620],
    [360, 640],
    [412, 820],
    [744, 1024],
    [812, 375],
    [972, 620],
    [1080, 600],
    [1440, 900],
  ];
  const { readFileSync } = require("node:fs");
  const { Vector3, PerspectiveCamera } = require("three");
  const { files, stations } = await import("../stations.mjs");
  const { overview } = await import("../overview.mjs");
  const { twinView } = await import("../duplex.mjs");
  const { guideFrame } = await import("../guide-view.mjs");
  const data = Object.fromEntries(
    Object.entries(files).map(([key, name]) => [
      key,
      JSON.parse(readFileSync("data/" + name + ".json")),
    ]),
  );
  const markers = stations(data);
  assert.equal(markers.length, 256);
  let targets = 0,
    checks = 0;
  for (const [w, h] of widths) {
    await view(w, h);
    const blocked = await p.evaluate(() =>
      Array.from(
        document.querySelectorAll("aside,header,nav,#hud,footer"),
        (e) => [
          e.id || e.nodeName,
          getComputedStyle(e).visibility === "visible"
            ? e.getBoundingClientRect().toJSON()
            : null,
        ],
      ).filter(([, r]) => r && r.width && r.height),
    );
    for (const dual of [false, true]) {
      const { scale, dx, dy } = guideFrame(w, h, dual);
      const camera = new PerspectiveCamera(42, w / h, 0.09, 180);
      const { position, offset } = dual
        ? twinView(w, h)
        : {
            position: new Vector3(...overview(w, h).target),
            offset: new Vector3(...overview(w, h).offset),
          };
      camera.position.copy(position).add(offset);
      camera.lookAt(position);
      camera.setViewOffset(
        w * scale,
        h * scale,
        ((scale - 1) * w) / 2 + dx,
        ((scale - 1) * h) / 2 + dy,
        w,
        h,
      );
      camera.updateMatrixWorld();
      for (const { point, id } of markers) {
        const clip = new Vector3(...point).project(camera);
        const x = (w * (1 + clip.x)) / 2,
          y = (h * (1 - clip.y)) / 2;
        const obstruction = blocked.find(
          ([, r]) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom,
        );
        assert(
          !obstruction && x >= 0 && x <= w && y >= 0 && y <= h,
          JSON.stringify([w, h, dual, x, y, id, obstruction]),
        );
        checks++;
      }
    }
    for (let i = 0; i < 4; i++) {
      await setMode(i);
      assert.equal(await tab(), String(i));
      const result = await el("aside").evaluate((panel) => {
        const failures = [];
        const buttons = [
          panel.querySelector("#close"),
          ...panel.querySelectorAll("#guide button"),
        ];
        if (panel.scrollWidth > panel.clientWidth + 1)
          failures.push(["overflow", panel.clientWidth, panel.scrollWidth]);
        for (const b of buttons) {
          if (b.dataset.flight)
            b.scrollIntoView({ block: "center", behavior: "instant" });
          const r = b.getBoundingClientRect();
          const hit = document.elementFromPoint(
            r.x + r.width / 2,
            r.y + r.height / 2,
          );
          if (
            !b.contains(hit) ||
            r.left < 0 ||
            r.right > innerWidth + 1 ||
            r.y < 0 ||
            r.bottom > innerHeight + 1 ||
            b.scrollWidth > b.clientWidth + 1
          )
            failures.push([
              b.textContent.slice(0, 16),
              r.x,
              r.y,
              r.height,
              hit?.id,
              b.scrollWidth,
              b.clientWidth,
            ]);
        }
        panel.scrollTop = 0;
        return [buttons.length, failures];
      });
      assert.deepEqual(result[1], [], JSON.stringify([w, h, i, result]));
      targets += result[0];
      if (w === 344 && i === 0) await proof("guide-344");
      if (w === 568 && i === 2) await proof("guide-568");
    }
  }
  await press("ArrowRight");
  assert.equal(await tab(), "0");
  await press("ArrowDown");
  await press("ArrowDown");
  await press("Enter");
  await p.waitForSelector("#narrator");
  assert((await el("#counter").innerText()).includes("1 / 18"));
  await press("Escape");
  await view(344, 790);
  await el("#help").tap();
  await tap("atlas", true);
  await p.waitForSelector("#matches");
  await el("#close").tap();
  let flights = 0;
  for (const [id, name] of [
    ["3/3", "Normalization"],
    ["scores/3", "Softmax"],
    ["5/3", "KV cache"],
    ["6/3", "Residual"],
    ["7/3", "Feed-forward"],
    ["10/3", "Quantization"],
    ["8/logits", "Unembedding"],
    ["8", "Output"],
    ["9", "Training"],
    ["1/zoom", "Embedding"],
    ["2/dial", "Position"],
    ["cross/3", "Cross-attention"],
  ]) {
    await p.evaluate(async () => {
      if (!location.hash.startsWith("#flight/4/3")) {
        const changed = new Promise((done) =>
          addEventListener("hashchange", done, { once: true }),
        );
        location.hash = "#flight/4/3";
        await changed;
      }
    });
    if (id === "cross/3") {
      await p.evaluate(async () => {
        const done = new Promise((r) =>
          window.addEventListener("hashchange", r, { once: true }),
        );
        location.hash =
          "#flight/4/3?view=1&architecture=Encoder%E2%80%93decoder";
        await done;
      });
    }
    await el("#help").tap();
    assert((await el("#guidePage h3").textContent()).includes("Block 3"));
    await tap(id, true);
    await match(id);
    assert.equal(await where(), name);
    flights++;
  }
  await enter();
  await tap("tour", true);
  assert((await el("#counter").innerText()).includes("1 / 25"));
  await press("Escape");
  await el("#prompt").focus();
  await press("?");
  assert(await el("aside").isHidden());
  console.log(
    widths.length,
    "screens,",
    targets,
    "guide targets,",
    checks,
    "clear station centers,",
    flights,
    "direct flights, ride pause/resume, gamepad, keyboard, touch, search and tours passed",
  );
});
