const assert = require("node:assert/strict");
require("./district.cjs")("0", async ({ p, index, fold, proof }) => {
  const { decode } = await import("../decoder.mjs");
  const { cylinders, rail } = await import("../reactor.mjs");
  const prompt = await p.inputValue("#prompt");
  let hits = 0;
  for (const [width, mlp] of [
    [1360, "SwiGLU"],
    [344, "MoE"],
  ]) {
    if (width === 344) await fold();
    const { height } = p.viewportSize();
    const model = decode(prompt, { mlp });
    async function focus(pose) {
      const hash =
        "#flight/0?view=1&mlp=" +
        mlp +
        "&pose=" +
        pose.map((v) => Number(v.toFixed(6))).join(",");
      return await p.evaluate(async (hash) => {
        await new Promise((resolve) => {
          addEventListener(
            "hashchange",
            () => requestAnimationFrame(() => requestAnimationFrame(resolve)),
            { once: true },
          );
          location.hash = hash;
        });
        const tip = document.querySelector("#tip");
        document.querySelector("#world").dispatchEvent(
          new PointerEvent("pointermove", {
            clientX: innerWidth / 2,
            clientY: innerHeight / 2,
          }),
        );
        return tip.hidden ? "" : tip.textContent;
      }, hash);
    }
    const click = async () => {
      if (width === 344) await p.touchscreen.tap(width / 2, height / 2);
      else await p.mouse.click(width / 2, height / 2);
      await p.waitForSelector("#mlpEquation", { timeout: 3000 });
      hits++;
    };
    await focus([2.283, 0.36, 1.7, 0, 1.14, width === 344 ? 13.57 : 9.8]);
    await proof("cells-" + width);
    for (const [l, layer] of model.layers.entries()) {
      const row = layer.rows.at(-1);
      const set = cylinders(row, l, model.tokens.length - 1);
      for (const b of [0, 1, 2, 3]) {
        const side = (b + l) % 2 === 0 ? 1 : -1;
        const c = set.find((c) => c.active && c.b === b && c.side === side);
        const text = await focus([c.x, c.tip, c.z, 0, 0.96 * side, 0.004]);
        assert.equal(text, c.caption + " · Inspect block " + (l + 1));
        await click();
        assert.equal(await index("layer"), l);
        assert.equal(await index("token"), model.tokens.length - 1);
        assert.equal(await index("neuron"), c.key.neuron);
        assert.equal(await index("channel"), c.key.index);
        const eq = await p.innerText("#mlpEquation");
        for (const v of [row.product[c.key.neuron], row.down[c.key.index]])
          assert(eq.includes(v.toFixed(4)), eq);
        await p.click("#close");
      }
      if (mlp === "MoE") {
        const x = rail(l, row.expert);
        const text = await focus([x, 3.821, 3.39, 0, 0.1, 2.25]);
        assert.equal(
          text,
          "Expert " +
            (row.expert + 1) +
            " · routed · " +
            (row.routing[row.expert] * 100).toFixed(2) +
            "% · Inspect block " +
            (l + 1),
        );
        await click();
        assert(
          (await p.textContent("aside")).includes(
            "Router · expert " + (row.expert + 1),
          ),
        );
        await p.click("#close");
      }
    }
  }
  console.log(
    hits,
    "direct gate, up, product, down and expert taps selected the matching last-token row and contribution",
  );
});
