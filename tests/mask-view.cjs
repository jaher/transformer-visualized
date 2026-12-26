const { PerspectiveCamera, Vector3 } = require("three");
const assert = require("node:assert/strict");
const prompt = Array.from({ length: 16 }, (_, i) => "t" + i).join(" ");
const cfg = { mask: "Sink + 2", attention: "GQA", precision: "INT4" };
require("./district.cjs")(
  "4/2?" + new URLSearchParams({ view: 1, prompt, ...cfg, h: 3 }),
  async ({ p, proof, index }) => {
    const { decode } = await import("../decoder.mjs");
    const { maskView } = await import("../mask-view.mjs");
    const { deck, railLift } = await import("../head-view.mjs");
    const model = decode(prompt, cfg);
    let contacts = 0,
      taps = 0;
    const mode = async (on) => {
      assert.equal(
        await p.getAttribute("#maskZoom", "aria-pressed"),
        String(on),
      );
      assert.equal(
        await p.getAttribute("#headbar button:nth-of-type(4)", "aria-pressed"),
        "true",
      );
    };
    await mode(false);
    await p.keyboard.press("z");
    await mode(true);
    const controls = async () => {
      await p.evaluate(
        () =>
          new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(r)),
          ),
      );
      const blocked = await p.evaluate(() => {
        const items = document.querySelectorAll(
          "#headbar :is(button,select),#maskZoom,#crumb,#focusMask,#browse,#share,#help,#home",
        );
        return [...items]
          .filter((el) => {
            const { x, y, width: w, height: h } = el.getBoundingClientRect();
            return (
              w &&
              h &&
              (!el.contains(
                document.elementFromPoint(x + w * 0.5, y + h * 0.5),
              ) ||
                x < 0 ||
                x + w > innerWidth)
            );
          })
          .map((el) => el.id || el.textContent);
      });
      assert.deepEqual(
        blocked,
        [],
        JSON.stringify({ size: p.viewportSize(), blocked }),
      );
    };
    for (const [w, h] of [
      [280, 280],
      [306, 349],
      [319, 360],
      [338, 455],
      [375, 590],
      [480, 500],
      [516, 461],
      [559, 525],
      [568, 590],
      [681, 580],
      [430, 601],
      [741, 825],
      [780, 548],
      [760, 601],
      [1024, 900],
      [1179, 1368],
      [850, 1340],
      [760, 1200],
      [1360, 850],
      [344, 790],
      [320, 568],
      [280, 653],
      [480, 308],
      [568, 320],
      [653, 280],
      [740, 360],
      [768, 1024],
      [853, 611],
      [912, 1368],
      [1280, 720],
      [820, 630],
      [390, 844],
      [430, 932],
      [1112, 834],
    ]) {
      await p.setViewportSize({ width: w, height: h });
      await p.waitForTimeout(340);
      await controls();
      // Test the complete plate, including the title, both axes, and the
      // bottom caption. Successful cell picks alone miss clipped legends.
      const blockers = await p.evaluate(() =>
        [
          ...document.querySelectorAll(
            "header,#map,#hud,#mini,#camera,#headbar,footer",
          ),
        ]
          .filter((el) => el.checkVisibility({ visibilityProperty: true }))
          .map((el) => {
            const { left, right, top, bottom } = el.getBoundingClientRect();
            return { name: el.id || el.tagName, left, right, top, bottom };
          }),
      );
      for (const n of [1, 5, 16]) {
        const { box, position, offset } = maskView(n, 1, w, h);
        const camera = new PerspectiveCamera(42, w / h, 0.02, 200);
        camera.position.copy(position).add(offset);
        camera.lookAt(position);
        camera.updateMatrixWorld();
        let minX = w,
          maxX = 0,
          minY = h,
          maxY = 0;
        for (const { x } of [box.min, box.max])
          for (const { y } of [box.min, box.max])
            for (const { z } of [box.min, box.max]) {
              const point = new Vector3(x, y, z).project(camera);
              const px = (1 + point.x) * w * 0.5,
                py = (1 - point.y) * h * 0.5;
              minX = Math.min(minX, px);
              maxX = Math.max(maxX, px);
              minY = Math.min(minY, py);
              maxY = Math.max(maxY, py);
            }
        for (const el of blockers)
          assert(
            el.left >= maxX + 1 ||
              el.right <= minX - 1 ||
              el.top >= maxY + 1 ||
              el.bottom <= minY - 1,
            JSON.stringify({ w, h, n, el, minX, maxX, minY, maxY }),
          );
      }
      const cam = new PerspectiveCamera(42, w / h, 0.02, 200);
      const { position, offset } = maskView(16, 1, w, h);
      cam.position.copy(position).add(offset);
      cam.lookAt(position);
      cam.updateMatrixWorld();
      const narrow = w / h < 0.76;
      const { panelX, mid, center, size } = deck(16, narrow);
      const step = size / 16;
      if (w === 344) {
        // The Q column lies outside the rim of the mask. Count actual
        // violet strokes on the composited page at the projected centers.
        const rows = Array.from({ length: 16 }, (_, q) => {
          const v = new Vector3(
            -0.97 + panelX - 0.104,
            0.62 + railLift(narrow, true) + mid + (7.5 - q) * step,
            center - size * 0.5 - 0.246,
          ).project(cam);
          return [
            Math.round((1 + v.x) * 0.5 * w),
            Math.round((1 - v.y) * 0.5 * h),
          ];
        });
        await p.mouse.move(2, 4);
        const image = await p.screenshot();
        const strokes = await p.evaluate(
          async ({ src, rows }) => {
            const img = new Image();
            img.src = "data:image/png;base64," + src;
            await img.decode();
            const canvas = document.createElement("canvas");
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext("2d", { willReadFrequently: true });
            ctx.drawImage(img, 0, 0);
            return rows.map(([x, y]) => {
              const { data } = ctx.getImageData(x - 8, y - 6, 17, 12);
              let count = 0;
              for (let i = 0; i < data.length; i += 4)
                if (data[i] >= 92 && data[i + 2] >= 141) count++;
              return count;
            });
          },
          { rows, src: image.toString("base64") },
        );
        console.log("Fold query strokes", strokes.join(" "));
        assert(Math.min(...strokes) >= 15, "Dim fold query labels");
      }
      const points = [];
      for (const [q, row] of model.layers[1].rows.entries())
        for (const [k, weight] of row.heads[2].weights.entries()) {
          const height = 0.04 + Math.min(0.234, step) * weight;
          const v = new Vector3(
            -0.97 + panelX - height,
            0.62 + railLift(narrow, true) + mid + (7.5 - q) * step,
            center + (k - 7.5) * step,
          ).project(cam);
          points.push({
            x: Math.round((1 + v.x) * 0.5 * w),
            y: Math.round((1 - v.y) * 0.5 * h),
            tag:
              "Q" +
              (q + 1) +
              " → K" +
              (k + 1) +
              " · " +
              (weight ? (weight * 100).toFixed(2) + "%" : "Masked"),
          });
        }
      const misses = await p.evaluate((pts) => {
        const c = document.getElementById("world"),
          tip = document.getElementById("tip");
        const misses = [];
        for (const { x, y, tag } of pts) {
          c.dispatchEvent(
            new PointerEvent("pointermove", { clientX: x, clientY: y }),
          );
          const el = document.elementFromPoint(x, y);
          if (tip.hidden || !tip.textContent.startsWith(tag) || el !== c)
            misses.push({ x, y, tag, got: tip.textContent, blocked: el?.id });
        }
        return misses;
      }, points);
      assert(
        !misses.length,
        JSON.stringify({
          w,
          h,
          count: misses.length,
          first: misses.slice(0, 5),
        }),
      );
      contacts += points.length;
      const collisions = await p.evaluate(async (pts) => {
        await new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        );
        const tip = document.getElementById("tip");
        if (tip.hidden || getComputedStyle(tip).visibility === "hidden")
          return null;
        const r = tip.getBoundingClientRect();
        return pts.filter(
          ({ x, y }) => x > r.left && x < r.right && y > r.top && y < r.bottom,
        ).length;
      }, points);
      if (w === 1360 || w === 344) assert.notEqual(collisions, null);
      if (collisions !== null) assert.equal(collisions, 0);
      if ([1360, 344, 568].includes(w)) {
        await proof("matrix-" + w);
        for (const [q, k] of [
          [15, 0],
          [15, 1],
          [0, 15],
          [14, 14],
        ]) {
          const { x, y } = points[q * 16 + k];
          await p.touchscreen.tap(x, y);
          await p.waitForSelector(".heat .chosen");
          assert.equal(await index("head"), 2);
          assert.equal(await index("token"), q);
          assert.equal(await index("layer"), 1);
          const edge = await p.innerText("#edge");
          assert(edge.includes("K" + (k + 1) + " “t" + k + "”"), edge);
          await p.tap("#close");
          await mode(true);
          taps++;
        }
        await p.tap("#share");
        const hash = new URL(await p.inputValue("#snapshotUrl")).hash;
        assert(
          hash.startsWith("#flight/matrix/2?view=1") && hash.includes("h=3"),
        );
        await p.keyboard.press("Escape");
        await p.tap("#maskZoom");
        await mode(false);
        await p.evaluate((h) => (location.hash = h), hash);
        await p.waitForSelector('#maskZoom[aria-pressed="true"]');
        await mode(true);
      }
    }
    await p.fill("#prompt", "a b c");
    await p.locator("#prompt").blur();
    await p.waitForFunction(() =>
      document.getElementById("meta").textContent.includes("3 tokens"),
    );
    await mode(true);
    await p.evaluate(async () => {
      const pad = {
        axes: [0, 0, 0, 0],
        buttons: Array.from({ length: 16 }, () => ({
          pressed: false,
          value: 0,
        })),
      };
      Object.defineProperty(navigator, "getGamepads", { value: () => [pad] });
      pad.buttons[11].pressed = true;
      const next = () =>
        new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        );
      await next();
      pad.buttons[11].pressed = false;
      await next();
    });
    await mode(false);
    console.log(
      contacts,
      "matrix hits,",
      taps,
      "exact touchscreen taps and 4 shared views. Rotation, keyboard, right stick and prompt changes passed",
    );
  },
);
