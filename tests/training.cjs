const assert = require("node:assert/strict");
require("./district.cjs")("9", async ({ p, proof, target, fold, index }) => {
  const { decode } = await import("../decoder.mjs");
  const { trainer } = await import("../training.mjs");
  const tutor = trainer(),
    model = tutor.attach(decode(await p.inputValue("#prompt")));
  const stage = (name) =>
    p
      .locator('[title="' + name + '"]')
      .first()
      .click();
  const solution = async () => {
    const { target, current, next, before, after } = model.lesson;
    const line = await p.innerText("#loss");
    assert(line.includes(before.toFixed(5) + " → " + after.toFixed(5)), line);
    assert(
      line.includes(
        (100 * current[target]).toFixed(3) +
          "% → " +
          (100 * next[target]).toFixed(3) +
          "%",
      ),
      line,
    );
  };
  const projection = async () => {
    await stage("Output");
    await p.click("#inspect");
    for (let i = 0; i < model.ranking.length; i++) {
      const r = model.ranking[i];
      await p.selectOption("#candidate", { index: i });
      const text = await p.innerText("#logit");
      assert(
        text.includes(r.logit.toFixed(4)) &&
          text.includes((100 * r.p).toFixed(3) + "%"),
        text,
      );
    }
    await p.click("#close");
  };
  await proof("training");
  await p.click("#train-step");
  tutor.change(model, "step");
  assert.match(await p.innerText("#meta"), /1 SGD/);
  await proof("trained");
  await projection();
  await stage("Training");
  await target("world · ", [624, 844, 437, 615, 4]);
  assert.equal(await index("learn-target"), 9);
  tutor.change(model, { target: 9 });
  await solution();
  await p.selectOption("#learn-method", { label: "Clip 1.0" });
  await p.selectOption("#learn-rate", { label: "η 0.05" });
  tutor.change(model, { method: "Clip 1.0", rate: 0.05 });
  await solution();
  await p.click("#learn-step");
  tutor.change(model, "step");
  await solution();
  await proof("training-clip");
  await p.click("#learn-reset");
  tutor.change(model, "reset");
  await solution();
  await p.click("#close");
  await projection();
  await p.evaluate(() => (location.hash = "node/techniques-label-smoothing"));
  await p.waitForSelector(".try");
  await p.click(".try");
  await fold();
  await proof("training-fold");
  await target("light · ", [91, 175, 377, 476, 3], true);
  tutor.change(model, { target: 5, method: "Smooth 0.1" });
  assert.equal(await index("learn-method"), 1);
  await solution();
  await p.tap("#learn-step");
  tutor.change(model, "step");
  await solution();
  await proof("train-step-fold");
  await p.reload();
  await p.waitForSelector("#boot", { state: "hidden" });
  await p.waitForSelector("#train-reset");
  assert(await p.isDisabled("#train-reset"));
  console.log(
    "One-step loss, all 19 updated logits and probabilities, reset, clipping, smoothing, fold taps and fresh reload passed",
  );
});
