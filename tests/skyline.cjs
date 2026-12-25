const assert = require("node:assert/strict");
const { Vector3, PerspectiveCamera } = require("three");
require("./district.cjs")("8", async ({ p, proof }) => {
  const { decode } = await import("../decoder.mjs");
  const { tower, skylineCamera } = await import("../tower.mjs");
  const prompt = await p.inputValue("#prompt");
  let checks = 0;
  for (const [width, height] of [
    [1360, 850],
    [344, 790],
    [320, 568],
    [812, 375],
    [768, 1024],
    [1024, 768],
    [600, 920],
    [1280, 720],
  ]) {
    await p.setViewportSize({ width, height });
    await p.waitForTimeout(110);
    const camera = new PerspectiveCamera(42, width / height, 0.09, 180);
    const { target, offset } = skylineCamera(width, height);
    camera.position.set(...target).add(new Vector3(...offset));
    camera.lookAt(...target);
    camera.updateMatrixWorld();
    const study = width === 1360 || width === 344;
    for (const temperature of study ? [1, 2.5, 0.25] : [1]) {
      await p.fill("#temperature", String(temperature));
      const { ranking } = decode(prompt, { temperature });
      for (const scale of ["Root", "Linear"]) {
        await p.selectOption("#heightScale", scale);
        const cols = ranking.map(({ token, p, logit }, i) => {
          const { x, z, height: h } = tower(i, ranking, scale);
          const ratio = p / ranking[0].p;
          assert(
            Math.abs((h / 7.1) ** (scale === "Root" ? 2 : 1) - ratio) < 1e-10,
          );
          const a = new Vector3(x + 0.037, h - 2.121, z + 0.011).project(
            camera,
          );
          return {
            expected:
              token +
              " · " +
              (p > 0 && p < 0.00005 ? "<0.01" : (p * 100).toFixed(2)) +
              "% · logit " +
              logit.toFixed(3),
            x: (width * (1 + a.x)) / 2,
            y: (height * (1 - a.y)) / 2,
          };
        });
        const errors = await p.evaluate((cols) => {
          const c = document.getElementById("world"),
            tip = document.getElementById("tip");
          const errors = [];
          for (const { x, y, expected } of cols) {
            c.dispatchEvent(
              new PointerEvent("pointermove", { clientX: x, clientY: y }),
            );
            const element = document.elementFromPoint(x, y)?.id;
            if (
              element !== "world" ||
              tip.hidden ||
              tip.textContent !== expected
            )
              errors.push([expected, element, tip.textContent]);
          }
          c.dispatchEvent(new PointerEvent("pointerleave"));
          const fields = [
            ...document.querySelectorAll("#prediction>label"),
          ].map((e) => e.getBoundingClientRect());
          const [a, b] = fields;
          if (
            Math.min(a.right, b.right) > Math.max(a.left, b.left) &&
            Math.min(a.bottom, b.bottom) > Math.max(a.top, b.top)
          )
            errors.push(["controls overlap"]);
          return errors;
        }, cols);
        assert.deepEqual(
          errors,
          [],
          JSON.stringify({ width, height, scale, temperature, errors }),
        );
        checks += cols.length;
        if (
          temperature === 1 &&
          (study || (scale === "Root" && (width === 320 || width === 812)))
        ) {
          await proof("skyline-" + width + "-" + scale);
        }
        if (temperature === 1 && study && scale === "Root") {
          const { x, y } = cols.at(-1);
          if (width === 344) await p.touchscreen.tap(x, y);
          else await p.mouse.click(x, y);
          await p.waitForSelector("#candidate");
          assert.equal(
            await p.locator("#candidate").evaluate((c) => c.selectedIndex),
            18,
          );
          await p.click("#close");
        }
      }
    }
  }
  console.log(
    checks,
    "live roof hits and logits on both height scales, 8 viewports and a fold tap",
  );
});
