const assert = require("node:assert/strict");
require("./district.cjs")("6/2", async ({ p, proof, fold, target, index }) => {
  const { decode } = await import("../decoder.mjs");
  const prompt = await p.inputValue("#prompt");
  async function check(model, l, i, d) {
    const r = model.layers[l].rows[i];
    const start = l ? model.layers[l - 1].rows[i].output : model.input[i];
    const line = await p.innerText("#residualEquation");
    const sum = (a, b, c) =>
      a[d].toFixed(4) + " + (" + b[d].toFixed(4) + ") = " + c[d].toFixed(4);
    assert(line.includes(sum(start, r.attention, r.selfResidual)), line);
    if (r.cross)
      assert(
        line.includes(sum(r.selfResidual, r.cross.update, r.residual)),
        line,
      );
    assert(line.includes(sum(r.residual, r.down, r.output)), line);
    assert.equal(await p.locator("#data .term").count(), r.cross ? 7 : 5);
  }
  await proof("residual");
  await target("Channel 9 ·", [621, 840, 542, 696, 4]);
  assert.equal(await p.inputValue("#section"), "Residual");
  assert.equal(await index("channel"), 8);
  const model = decode(prompt);
  await check(model, 1, 4, 8);
  for (let i = 0; i < 16; i++) {
    await p.selectOption("#channel", { index: i });
    await check(model, 1, 4, i);
  }
  await p.selectOption("#layer", { index: 0 });
  assert(p.url().endsWith("#flight/6/1"));
  await p.selectOption("#token", { index: 2 });
  await check(model, 0, 2, 15);
  await proof("residual-inspector");
  await p.click("#close");
  await p.evaluate(() => (location.hash = "flight/dual"));
  await p.waitForSelector("#sourceNav");
  await p.click('[title="Residual"]');
  await proof("cross-add");
  await fold();
  await proof("cross-add-fold");
  const caption = await target("Channel ", [77, 262, 438, 493, 3], true);
  const d = parseInt(caption.split(" ")[1]) - 1;
  assert.equal(await index("channel"), d);
  await check(decode(prompt, { architecture: "Encoder–decoder" }), 1, 4, d);
  await proof("residual-fold");
  console.log(
    "All 16 live residual additions, layer and token selection, dual cross update and fold contact tap passed",
  );
});
