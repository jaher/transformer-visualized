const assert = require("node:assert/strict");
require("./district.cjs")(
  "7/2",
  async ({ p, proof, choose, fold, target, index }) => {
    const { decode } = await import("../decoder.mjs");
    await proof("swiglu");
    const prompt = await p.inputValue("#prompt");
    const gate = await target("Gate ", [380, 630, 345, 577]);
    const unit = parseInt(gate.split(" ")[1]) - 1;
    assert.equal(await p.inputValue("#section"), "Feed-forward");
    assert.equal(await index("layer"), 1);
    assert.equal(await index("neuron"), unit);
    assert(
      gate.includes(decode(prompt).layers[1].rows.at(-1).gate[unit].toFixed(4)),
    );
    await p.click("#close");
    await choose("MoE");
    await proof("experts");
    const down = await target("Down ", [770, 985, 340, 565]);
    const out = parseInt(down.split(" ")[1]) - 1;
    assert.equal(await index("channel"), out);
    await p.selectOption("#layer", { index: 2 });
    assert(p.url().endsWith("#flight/7/3"));
    await p.selectOption("#token", { index: 2 });
    await p.selectOption("#neuron", { index: 31 });
    await p.selectOption("#channel", { index: 15 });
    const row = decode(prompt, { mlp: "MoE" }).layers[2].rows[2];
    const terms = row.product.map((v, i) => v * row.downWeights[15][i]);
    const eq = await p.innerText("#mlpEquation");
    for (const value of [
      row.gate[31],
      row.up[31],
      row.product[31],
      row.downWeights[15][31],
      terms[31],
      row.routing[row.expert],
      row.down[15],
    ])
      assert(eq.includes(value.toFixed(4)), eq);
    assert.equal(await p.locator("#data .term").count(), 7);
    await proof("expert-inspector");
    await p.click("#close");
    await fold();
    await p.tap('[title="Feed-forward"]');
    await proof("experts-fold");
    await target("Up ", [75, 162, 330, 456, 4], true);
    assert.equal(await p.inputValue("#section"), "Feed-forward");
    await proof("expert-inspector-fold");
    console.log(
      "SwiGLU and MoE towers, top-1 routing, 32 × 16 coefficients, layer navigation and fold taps passed",
    );
  },
);
