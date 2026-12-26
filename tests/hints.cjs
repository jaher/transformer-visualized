const assert = require("node:assert/strict");
require("./district.cjs")("0", async ({ p }) => {
  const scenes = [
    "0?view=1&architecture=Encoder%E2%80%93decoder&pose=-6.91,0.237,3.86,0,0.28,4.29",
    "4/1",
    "8",
    "1",
    "dual",
    "cross/2",
  ];
  const go = async (target) => {
    await p.evaluate(
      (hash) =>
        new Promise((resolve) => {
          addEventListener(
            "hashchange",
            () =>
              requestAnimationFrame(() =>
                requestAnimationFrame(() => resolve()),
              ),
            { once: true },
          );
          location.hash = "#flight/" + hash;
        }),
      target,
    );
  };
  let good = 0,
    noRoom = 0;
  for (const [width, height] of [
    [1360, 850],
    [344, 790],
    [320, 568],
    [812, 375],
    [740, 680],
  ]) {
    await p.setViewportSize({ width, height });
    for (const scene of scenes) {
      await go(scene);
      const stats = await p.evaluate(async () => {
        const canvas = document.querySelector("#world"),
          tip = document.querySelector("#tip");
        const rect = (r) => [r.left, r.top, r.right, r.bottom].map(Math.round);
        const obstacles =
          "header,#map,#hud,#camera,#mini,#narrator,#prediction,aside,footer,#gatebar,#headbar,#readout,#labels button,#twins button";
        const errors = [];
        const poses = [
          [0.5, 0.5],
          [0.2, 0.5],
          [0.72, 0.5],
          [0.5, 0.38],
          [0.5, 0.63],
        ];
        let visible = 0,
          none = 0;
        for (const [u, v] of poses) {
          let x,
            y,
            hit = false;
          for (let d = 0; d <= 16 && !hit; d++) {
            x = Math.round(innerWidth * u) + (d % 4) * 8;
            y = Math.round(innerHeight * v) + Math.floor(d / 4) * 9;
            if (document.elementFromPoint(x, y) !== canvas) continue;
            canvas.dispatchEvent(
              new PointerEvent("pointermove", { clientX: x, clientY: y }),
            );
            if (!tip.hidden) hit = true;
          }
          if (!hit) continue;
          await new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          );
          if (tip.hidden || getComputedStyle(tip).visibility !== "visible") {
            none++;
            continue;
          }
          const box = tip.getBoundingClientRect();
          visible++;
          if (
            box.left < 0 ||
            box.right > innerWidth ||
            box.top < 0 ||
            box.bottom > innerHeight
          )
            errors.push(["outside", rect(box)]);
          if (
            x > box.left - 5 &&
            x < box.right + 5 &&
            y > box.top - 5 &&
            y < box.bottom + 5
          )
            errors.push(["hit", x, y, rect(box)]);
          if (tip.scrollWidth > tip.clientWidth + 1)
            errors.push(["clipped", rect(box), tip.innerText]);
          for (const el of document.querySelectorAll(obstacles)) {
            const r = el.getBoundingClientRect();
            if (
              !r.width ||
              !r.height ||
              getComputedStyle(el).visibility === "hidden"
            )
              continue;
            if (
              box.left < r.right &&
              box.right > r.left &&
              box.top < r.bottom &&
              box.bottom > r.top
            )
              errors.push([el.id || el.tagName, rect(box), rect(r)]);
          }
        }
        return { visible, none, errors };
      });
      if (scene === scenes[0]) {
        await p.mouse.move(width / 2, height / 2);
        await p.waitForTimeout(150);
        await p.screenshot({ path: "/tmp/proof/hint-" + width + ".png" });
      }
      assert(
        stats.visible > 0,
        width + " " + scene + " " + JSON.stringify(stats),
      );
      assert.deepEqual(
        stats.errors,
        [],
        width + " " + scene + " " + JSON.stringify(stats),
      );
      good += stats.visible;
      noRoom += stats.none;
      await p.mouse.move(8, 15);
    }
  }
  assert.equal(noRoom, 0);
  console.log(
    good,
    "in-frame captions across 5 displays and 6 scenes, no collisions or hidden targets",
  );
});
