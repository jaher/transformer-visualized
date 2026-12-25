const { PerspectiveCamera, Vector3 } = require("three");
const assert = require("node:assert/strict");
const v = (...args) => new Vector3(...args);
require("./district.cjs")("1", async ({ p, fold }) => {
  const { decode } = await import("../decoder.mjs");
  const prompt = Array.from({ length: 16 }, (_, i) => "token" + (i + 1)).join(
    " ",
  );
  const model = decode(prompt);
  await p.fill("#prompt", prompt);
  await p.waitForFunction(
    () => document.querySelector("#lane")?.options.length === 16,
  );
  await p.locator("#prompt").blur();
  for (const [width, height] of [
    [1360, 850],
    [344, 790],
  ]) {
    if (width === 344) await fold();
    const camera = new PerspectiveCamera(42, width / height, 0.09, 180);
    const aim = v(-13.48, 2.82, 0);
    const offset = (
      width < 500 ? v(-11.8, 1.64, 0.92) : v(-12.56, 2.46, 3.76)
    ).multiplyScalar(
      Math.max(1, (1.03 * height) / width, Math.min(1.41, 720 / height)),
    );
    camera.position.copy(offset).add(aim);
    camera.lookAt(aim);
    camera.updateMatrixWorld();
    await p.waitForTimeout(440);
    for (const chosen of Array.from({ length: 16 }, (_, j) => j)) {
      await p.selectOption("#lane", { index: chosen });
      const points = model.embeddings.flatMap((row, i) =>
        row.map((value, j) => {
          const depth =
            0.08 +
            0.029 +
            0.072 +
            ((chosen === i ? 0.36 : 0) +
              (0.385 * Math.abs(value)) / Math.sqrt(3)) *
              (0.375 / 0.9) +
            0.012;
          const point = v(
            -13 - depth,
            0.862 + 4.79 - j * 0.218,
            (i - 7.5) * 0.375,
          ).project(camera);
          return {
            x: Math.round((1 + point.x) * 0.5 * width),
            y: Math.round((1 - point.y) * 0.5 * height),
            id: "E" + (i + 1) + " · C" + (j + 1) + " · ",
          };
        }),
      );
      const misses = await p.evaluate((points) => {
        const c = document.querySelector("#world"),
          tip = document.querySelector("#tip");
        const missed = [];
        for (const { x, y, id } of points) {
          c.dispatchEvent(
            new PointerEvent("pointermove", { clientX: x, clientY: y }),
          );
          if (
            tip.hidden ||
            !tip.textContent.startsWith(id) ||
            document.elementFromPoint(x, y) !== c
          )
            missed.push([id, x, y, tip.textContent.substring(0, 14)]);
        }
        return missed;
      }, points);
      assert.equal(
        misses.length,
        0,
        JSON.stringify({ width, chosen, misses: misses.slice(0, 3) }),
      );
    }
    console.log(width, "16 × 256 embedding channel hits, clear of controls");
  }
});
