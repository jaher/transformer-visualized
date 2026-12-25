const assert = require("node:assert/strict");
require("./district.cjs")("dual", async ({ p, proof, fold }) => {
  const { decode } = await import("../decoder.mjs");
  const { playback } = await import("../trace.mjs");
  const m = decode(await p.inputValue("#prompt"), {
    architecture: "Encoder–decoder",
  });
  const rows = playback(m, 8000).steps;
  await p.evaluate(() => {
    window.pad = {
      axes: [0, 0, 0, 0],
      buttons: Array.from({ length: 16 }, () => ({ pressed: false, value: 0 })),
    };
    Object.defineProperty(navigator, "getGamepads", { value: () => [pad] });
  });
  const pad = (n) =>
    p.evaluate(async (n) => {
      const next = () => new Promise((ok) => requestAnimationFrame(ok));
      window.pad.buttons[n].pressed = true;
      await next();
      await next();
      window.pad.buttons[n].pressed = false;
      await next();
      await next();
    }, n);
  await p.click("#tour");
  await p.click("#tourActivity");
  assert.equal(await p.innerText("#resumeSignal"), "▶ Resume tour");
  let peak = 0,
    values = 0;
  async function verify(i) {
    const op = rows[i];
    const got = await p.evaluate(() => ({
      step: document.querySelector("#stepName").textContent,
      row: Array.from(document.querySelectorAll("#flowCells button"), (el) =>
        Number(el.dataset.value),
      ),
      token: +document.querySelector("#packetLane").value,
      prev: document.querySelector("#priorStep").disabled,
      next: document.querySelector("#nextStep").disabled,
      paused: document.querySelector("#pause").textContent,
    }));
    assert.equal(got.step, i + 1 + " / " + rows.length + " · " + op.label);
    assert.equal(got.prev, i === 0);
    assert.equal(got.next, i === rows.length - 1);
    assert.equal(got.paused, "Play");
    const expected = op.values.length
      ? op.values[got.token - op.focus]
      : op.label === "Logits"
        ? m.logits
        : m.probabilities;
    assert.equal(got.row.length, expected.length);
    // Transcendental functions can differ by a few ulps across JS engines.
    got.row.forEach((v, k) => {
      const delta = Math.abs(v - expected[k]);
      assert(delta < 1e-12, got.step + " component " + k + " error " + delta);
      peak = Math.max(peak, delta);
      values++;
    });
  }
  const next = async (id = "nextStep") =>
    p.evaluate((id) => document.getElementById(id).click(), id);
  for (let i = 0; i < rows.length; i++) {
    if (i) await next();
    if (i === 3) {
      await p.selectOption("#packetLane", { index: 0 });
      await p.click("#flowCells button:nth-child(4)");
      assert((await p.textContent("#datum")).includes("C4 = "));
      await p.keyboard.press("ArrowRight");
      assert.match(await p.textContent("#datum"), /C5 = /);
      await p.keyboard.press("ArrowDown");
      assert.equal(await p.inputValue("#packetLane"), "1");
      await pad(15);
      assert.match(await p.textContent("#datum"), /C6 = /);
      await pad(12);
      assert.equal(await p.inputValue("#packetLane"), "0");
      await proof("guide-source");
    }
    await verify(i);
    if (i === 26) {
      await p.click("#close");
      await p.waitForSelector("#tourActivity");
      assert.match(await p.innerText("#counter"), /^4 \/ 25/);
      await p.locator("#pause").blur();
      await p.keyboard.press("i");
      await verify(i);
    }
    if (i === 31) {
      await p.keyboard.press("]");
      await verify(i + 1);
      await p.keyboard.press("[");
      await verify(i);
      await proof("guide-weight");
      await p.keyboard.press("Escape");
      await proof("guide");
      await fold();
      await proof("guide-fold");
      await p.tap("#tourActivity");
      await verify(i);
      await proof("guide-weight-fold");
      await pad(5);
      await verify(i + 1);
      await pad(4);
      await verify(i);
      await pad(1);
      assert(await p.locator("#tourActivity").isVisible());
      await pad(0);
      await verify(i);
    }
  }
  await proof("guide-sample");
  await p.tap("#priorStep");
  await verify(rows.length - 2);
  await p.tap("#resumeSignal");
  assert(await p.locator("aside").isHidden());
  assert.equal(await p.textContent("#pause"), "Pause");
  await p.tap("#pause");
  assert.equal(await p.textContent("#pause"), "Play");
  await p.tap("#next");
  assert.match(await p.textContent("#phase"), /Sampled/);
  assert(await p.locator("#narrator").isHidden());
  await p.tap("#tour");
  await p.selectOption("#route", "Attention");
  await p.tap("#tourActivity");
  await p.tap("#settings");
  assert(await p.locator("#narrator").isHidden());
  assert(await p.locator("#checkpoint").isVisible());
  await p.tap("#close");
  await p.tap("#tour");
  await p.tap("#tourActivity");
  assert.match(await p.textContent("#stepName"), /1 \/ 9 · Position/);
  await p.tap("#close");
  await p.tap("#tour");
  console.log(
    values,
    "values, peak error",
    peak,
    "All",
    rows.length,
    "tour tensors matched, including source, token, keyboard and touch steps, pause, resume, completion and restart.",
  );
});
