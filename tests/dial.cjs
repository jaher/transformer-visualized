const assert = require("node:assert/strict");
const { PerspectiveCamera, Vector3 } = require("three");
require("./district.cjs")(
  "2/dial?view=1&q=3",
  async ({ p, proof, choose, index }) => {
    const { dialView } = await import("../dial.mjs");
    const { dialX, dialY, positionDial } = await import("../rotation.mjs");
    const { decode } = await import("../decoder.mjs");
    const tokens = decode(await p.inputValue("#prompt")).tokens;
    let clicks = 0,
      hits = 0,
      controls = 0;
    async function check(t, click = false, words = tokens) {
      const { width: w, height: h } = p.viewportSize(),
        n = words.length;
      const { position, offset } = dialView(w, h, n, t);
      const { x, y, r } = positionDial(n, t);
      const cam = new PerspectiveCamera(42, w / h, 0.09, 180);
      cam.position.copy(position).add(offset);
      cam.lookAt(position);
      cam.updateMatrixWorld();
      const points = [];
      for (let k = -1; k < 12; k++) {
        const a = (k * Math.PI) / 6,
          d = k < 0 ? 0 : 0.77 * r;
        const v = new Vector3(
          dialX - 0.162,
          dialY + y + d * Math.sin(a),
          x + d * Math.cos(a),
        ).project(cam);
        points.push([
          Math.round(w * (v.x + 1) * 0.5),
          Math.round(h * (1 - v.y) * 0.5),
        ]);
      }
      const result = await p.evaluate(
        async ({ points, caption }) => {
          for (let k = 0; k < 3; k++) await new Promise(requestAnimationFrame);
          const o = [],
            bad = [],
            c = document.getElementById("world"),
            tip = document.getElementById("tip");
          const controls = document.querySelectorAll(
            "#gatebar button,#dialToken,#inspect",
          );
          for (const el of controls) {
            const r = el.getBoundingClientRect(),
              top = document.elementFromPoint(
                r.x + r.width * 0.5,
                r.y + r.height * 0.5,
              );
            if (
              r.x < 0 ||
              r.right > innerWidth ||
              !el.contains(top) ||
              r.width < 30 ||
              r.height < 26
            )
              bad.push([
                el.textContent.slice(0, 24),
                r.x,
                r.width,
                r.height,
                top?.id,
              ]);
          }
          for (const [x, y] of points) {
            const el = document.elementFromPoint(x, y);
            c.dispatchEvent(
              new PointerEvent("pointermove", { clientX: x, clientY: y }),
            );
            if (el !== c || tip.hidden || !tip.textContent.startsWith(caption))
              o.push([el?.id, x, y, tip.hidden, tip.textContent]);
          }
          await new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(r)),
          );
          const visible = getComputedStyle(tip).visibility === "visible";
          if (visible) {
            const b = tip.getBoundingClientRect();
            for (const [a, c] of points) {
              if (
                a >= b.left - 3 &&
                a <= b.right + 3 &&
                c >= b.top - 3 &&
                c <= b.bottom + 3
              )
                bad.push(["caption", a, c]);
            }
          }
          return [o, bad, controls.length, visible];
        },
        { points, caption: words[t] + " · " },
      );
      assert.deepEqual(
        result.slice(0, 2),
        [[], []],
        JSON.stringify([w, h, t, result]),
      );
      if (w === 568 && h === 320)
        await p.screenshot({ path: "/tmp/proof/dial-hover-568.png" });
      await p.evaluate(() =>
        document
          .getElementById("world")
          .dispatchEvent(new PointerEvent("pointerleave")),
      );
      assert.equal(await index("dialToken"), t + 1);
      hits += points.length;
      controls += result[2];
      if (click) {
        const [x, y] = points[0];
        if (w < 500) await p.touchscreen.tap(x, y);
        else await p.mouse.click(x, y);
        assert.equal(await p.inputValue("#section"), "Position");
        assert.equal(await index("token"), t);
        await p.click("#close");
        clicks++;
      }
    }
    await check(2, true);
    await proof("dial-1360");
    await p.selectOption("#dialToken", { index: 4 });
    await check(3);
    await choose("Sinusoidal");
    await p.click("#inspect");
    assert.equal(await index("token"), 3);
    await p.click("#close");
    for (const [width, height] of [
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
      await p.setViewportSize({ width, height });
      await check(3, width === 344);
      if ([344, 568, 280].includes(width)) await proof("dial-" + width);
    }
    await p.keyboard.press("z");
    assert.equal(await index("dialToken"), 0);
    await p.keyboard.press("z");
    await check(4);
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
    await pad(12);
    assert.equal(await index("dialToken"), 0);
    await pad(14);
    await pad(15);
    await check(0);
    await pad(0);
    assert.equal(await index("token"), 0);
    await pad(1);
    await p.waitForSelector("aside", { state: "hidden" });
    await p.tap("#share");
    const url = await p.inputValue("#snapshotUrl");
    assert(
      url.includes("#flight/2/dial?") &&
        url.includes("q=1") &&
        url.includes("position=Sinusoidal"),
      url,
    );
    await p.keyboard.press("Escape");
    await p.selectOption("#dialToken", { index: 0 });
    await p.goto(url);
    // Shared links omit a revision query and can load a fresh document.
    // Wait for a presented scene before checking its pointer targets.
    await p.waitForFunction(() => document.getElementById("boot")?.hidden);
    await check(0);
    await choose("None");
    await check(0, true);
    await choose("RoPE");
    const words = Array.from({ length: 16 }, (_, j) => "unit" + j);
    await p.fill("#prompt", words.join(" "));
    await p.locator("#prompt").blur();
    await p.waitForFunction(
      () => document.getElementById("dialToken").options.length === 17,
    );
    await p.selectOption("#dialToken", { index: 14 });
    await check(13, true, words);
    await proof("dial-344-dense");
    await p.fill("#prompt", "one two three");
    await p.locator("#prompt").blur();
    await p.waitForFunction(
      () => document.getElementById("dialToken").options.length === 4,
    );
    await check(2, false, ["one", "two", "three"]);
    console.log(
      hits,
      "dial points,",
      controls,
      "controls,",
      clicks,
      "taps, Z, controller, rotation, direct link, share and edits passed",
    );
  },
);
