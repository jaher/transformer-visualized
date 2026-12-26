const assert = require("node:assert/strict");
require("./district.cjs")("dual", async ({ p, fold, index, proof }) => {
  const { decode } = await import("../decoder.mjs");
  const { sourceCells, canopy } = await import("../furnace.mjs");
  const fill = async (id, n) => p.selectOption("#" + id, { index: n });
  let hits = 0,
    terms = 0;
  for (const [width, mlp, length] of [
    [1360, "SwiGLU", 3],
    [344, "MoE", 16],
  ]) {
    if (width === 344) await fold();
    const { height } = p.viewportSize();
    const cfg = {
      architecture: "Encoder–decoder",
      mlp,
      source: Array.from({ length }, (_, j) => "r" + j).join(" "),
    };
    const { encoder } = decode("light", cfg);
    const aim = async (...values) => {
      const pose = values.map((v) => Number(v.toFixed(6))).join(",");
      const hash =
        "#flight/dual?" +
        new URLSearchParams({ view: "1", ...cfg, prompt: "light", pose });
      return p.evaluate(async (hash) => {
        await new Promise((f) => {
          addEventListener(
            "hashchange",
            () => requestAnimationFrame(() => requestAnimationFrame(f)),
            { once: true },
          );
          location.hash = hash;
        });
        document.querySelector("#world").dispatchEvent(
          new PointerEvent("pointermove", {
            clientX: innerWidth / 2,
            clientY: innerHeight / 2,
          }),
        );
        const tip = document.querySelector("#tip");
        return tip.hidden ? "" : tip.textContent;
      }, hash);
    };
    async function check(l, q, neuron, indexC) {
      assert.equal(await p.inputValue("#section"), "Encoder MLP");
      assert.equal(await index("sourceToken"), q);
      assert.equal(await index("token"), 0);
      assert(await p.isDisabled("#token"));
      assert(await p.isDisabled("#head"));
      assert(await p.isHidden("#head"));
      assert(await p.isHidden("#token"));
      assert((await p.innerText("#summation")).includes("last source token"));
      assert.equal(await index("layer"), l);
      assert.equal(await index("neuron"), neuron);
      assert.equal(await index("channel"), indexC);
      const row = encoder.layers[l].rows[q];
      const expected =
        row.product[neuron] *
        row.downWeights[indexC][neuron] *
        row.routing[row.expert];
      const actual = Number(await p.getAttribute("#routedTerm", "title"));
      assert(Math.abs(actual - expected) < 1e-10, actual + " vs " + expected);
      const eq = await p.innerText("#mlpEquation");
      for (const value of [row.gate[neuron], row.up[neuron], row.down[indexC]])
        assert(eq.includes(value.toFixed(4)), eq);
      terms++;
    }
    await aim(
      1.9,
      2.67,
      -11,
      ...(width === 344 ? [0.56, 10.11, 6.73] : [0.84, 5.86, 5.63]),
    );
    await p.mouse.move(width / 2, height / 2);
    await proof("encoder-mlp-" + width);
    for (const [l, { rows }] of encoder.layers.entries()) {
      const cells = sourceCells(rows.at(-1), l, length - 1);
      const [a, b] = cells.filter((c) => c.active);
      for (const c of [
        cells[7 + l],
        cells[43 + l],
        {
          x: (a.x + b.x) * 0.5,
          tip: canopy + 0.195,
          z: (a.z + b.z) * 0.5,
          key: a.key,
          caption: "N" + (a.d + 1) + " → C" + (b.d + 1),
        },
      ]) {
        const text = await aim(c.x, c.tip, c.z, 0, 0.96, 0.004);
        assert(text.startsWith(c.caption + " · "), text + " vs " + c.caption);
        if (width === 344) await p.touchscreen.tap(width / 2, height / 2);
        else await p.mouse.click(width / 2, height / 2);
        await p.waitForSelector("#mlpEquation", { timeout: 3200 });
        hits++;
        const { neuron, index: indexC } = c.key;
        await check(l, length - 1, neuron, indexC);
        if (c === cells[7 + l]) {
          await fill("sourceToken", 0);
          await check(l, 0, neuron, indexC);
          await fill("channel", 9);
          await p.locator(".weights32 button").nth(27).click();
          await check(l, 0, 27, 9);
          if (l === 1) await proof("encoder-terms-" + width);
          await p.selectOption("#section", { label: "Feed-forward" });
          assert(await p.isEnabled("#token"));
          assert(await p.isVisible("#token"));
          assert(await p.isHidden("#sourceToken"));
        }
        await p.click("#close");
      }
    }
  }
  console.log(
    hits,
    "encoder product, output and wire hits,",
    terms,
    "routed terms including prompt/source lengths 1/16 passed",
  );
});
