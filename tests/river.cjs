const assert = require("node:assert/strict");
require("./district.cjs")("0", async ({ p, index, fold, proof }) => {
  const { decode } = await import("../decoder.mjs");
  const { junctions, bypassPoint } = await import("../junctions.mjs");
  let hits = 0;
  const text = await p.inputValue("#prompt");
  for (const [width, architecture] of [
    [1360, "Decoder"],
    [344, "Encoder–decoder"],
  ]) {
    if (width === 344) await fold();
    const { height } = p.viewportSize();
    const model = decode(text, { architecture });
    const sites = junctions(model);
    const base =
      "#flight/0?view=1&architecture=" +
      encodeURIComponent(architecture) +
      "&pose=";
    async function focus(x, y, z, side = 1) {
      const pos = [x, y, z, 0, 0.28, side * (width === 344 ? 4.29 : 5.61)].map(
        (v) => +v.toFixed(6),
      );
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
            location.hash = hash;
          }),
        base + pos.join(","),
      );
      const tip = await p.evaluate(async () => {
        const c = document.querySelector("#world");
        c.dispatchEvent(
          new PointerEvent("pointermove", {
            clientX: innerWidth / 2,
            clientY: innerHeight / 2,
          }),
        );
        await new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        );
        const ret = document.querySelector("#tip");
        return ret.hidden ? "" : ret.innerText;
      });
      return tip;
    }
    const click = async (j) => {
      if (width === 344) await p.touchscreen.tap(width / 2, height / 2);
      else await p.mouse.click(width / 2, height / 2);
      await p.waitForSelector("#residualEquation", { timeout: 3000 });
      assert.equal(await index("layer"), j.l);
      assert.equal(await index("token"), j.token);
      assert.equal(await index("channel"), j.channel);
      const eq = await p.innerText("#residualEquation");
      assert(
        eq.includes(
          j.name +
            " · " +
            j.before.toFixed(4) +
            " + (" +
            j.update.toFixed(4) +
            ") = " +
            j.after.toFixed(4),
        ),
        eq,
      );
      await p.click("#close");
      hits++;
    };
    for (const [i, j] of sites.entries()) {
      // The bridge is between the rear viewpoint and the adder. Verify
      // both paths into every junction in the two-stack machine.
      for (const side of model.encoder ? [-1, 1] : [i % 2 ? -1 : 1]) {
        const z = bypassPoint((j.at + 12) / 24, 1.5, side)[2];
        const label = await focus(j.at, 0.237, z + side * 0.26, side);
        assert(
          label.startsWith(
            j.name +
              " add · C" +
              (j.channel + 1) +
              " · Δ " +
              j.update.toFixed(4),
          ),
          j.at + " " + side + " " + label,
        );
        if (i === 0) {
          await p.mouse.move(width / 2, height / 2);
          await proof("river-" + width);
        }
        await click(j);
      }
    }
    for (const x of [-8.32, -4.56, 2.4]) {
      const j = sites.find((j) => j.at >= x);
      const point = bypassPoint((x + 12) / 24, 2, 1);
      const label = await focus(...point);
      assert(
        label.startsWith("Skip to " + j.name + " · C" + (j.channel + 1)),
        x + " " + label,
      );
      await click(j);
    }
  }
  console.log(
    hits,
    "desktop/fold adder and skip paths matched final-token operations and selected channels",
  );
});
