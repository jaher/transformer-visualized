const assert = require("node:assert/strict");
const close = (a, b) => {
  assert.equal(a.length, b.length);
  a.forEach((x, j) => assert(Math.abs(x - b[j]) < 1e-10, x + " vs " + b[j]));
};
require("./district.cjs")("0", async ({ p, proof, fold }) => {
  const { decode, projectionTerms } = await import("../decoder.mjs");
  const { playback } = await import("../trace.mjs");
  const prompt = "The future of intelligence is",
    source = "A distant signal";
  let traces = 0,
    terms = 0;
  for (const narrow of [false, true]) {
    if (narrow) await fold();
    for (const [attention, precision, position, encoder] of [
      ["MHA", "FP32", "RoPE", false],
      ["GQA", "FP8", "RoPE", false],
      ["MQA", "INT8", "Sinusoidal", false],
      ["MLA", "INT4", "RoPE", false],
      ["MLA", "FP8", "RoPE", true],
    ]) {
      const cfg = {
        attention,
        precision,
        position,
        architecture: encoder ? "Encoder–decoder" : "Decoder",
        source,
      };
      const model = decode(prompt, cfg),
        net = encoder ? model.encoder : model;
      const timeline = playback(model, 8000);
      const step = timeline.steps.findIndex(
        (s) =>
          s.source === encoder && s.label.includes("Q · ") && s.layer === 1,
      );
      assert(step > 0);
      const pos = Math.round(
        (1000 * timeline.seek(step)) / (timeline.duration + timeline.prefill),
      );
      const hash =
        "#flight/0?" + new URLSearchParams({ ...cfg, view: "1", prompt });
      await p.evaluate(
        (hash) =>
          new Promise((resolve) => {
            addEventListener(
              "hashchange",
              () => requestAnimationFrame(() => resolve()),
              { once: true },
            );
            location.hash = hash;
          }),
        hash,
      );
      await p.evaluate((pos) => {
        document.getElementById("run").click();
        const bar = document.getElementById("scrub");
        bar.value = pos;
        bar.dispatchEvent(new Event("input"));
      }, pos);
      await p.waitForFunction(
        () =>
          document.getElementById("readout").textContent.includes("queries") ||
          document.getElementById("readout").textContent.includes("reused"),
      );
      await p.click("#readout");
      const tab = p.locator("#roles button");
      const fields = [
        "Q",
        "K",
        "V",
        ...(attention === "MLA" ? ["Latent"] : []),
      ];
      assert.deepEqual(await tab.allTextContents(), fields);
      const token = net.tokens.length - 2;
      await p.selectOption("#packetLane", String(token));
      for (const [j, field] of fields.entries()) {
        const click = (el) => (narrow ? el.tap() : el.click());
        await click(tab.nth(j));
        const row = net.layers[1].cache[token];
        const expect = field === "Latent" ? row.latent : row[field].flat();
        const cells = p.locator("#flowCells button");
        const a = await cells.evaluateAll((els) =>
          els.map((e) => Number(e.dataset.value)),
        );
        close(a, expect);
        const k = expect.length - 2 + (j % 2);
        await click(cells.nth(k));
        const calc = projectionTerms(net, 1, token, field, k);
        assert.equal(
          await p.textContent("#datum"),
          "C" + (k + 1) + " = " + a[k],
        );
        if (j === 0) await click(p.locator("#dotTerms summary"));
        const table = await p
          .locator("#dotTerms tbody tr")
          .evaluateAll((rows) =>
            rows.map((r) =>
              Array.from(r.cells, (c) => Number(c.dataset.exact)),
            ),
          );
        assert.equal(table.length, calc.input.length);
        for (const [i, c] of table.entries()) {
          assert(c[1] * c[2] === c[3]);
          close(c, [i + 1, calc.input[i], calc.weights[i], calc.terms[i]]);
          terms++;
        }
        const bar = p.locator("#dotTerms tbody button").first();
        await click(bar);
        assert.equal(await bar.getAttribute("aria-pressed"), "true");
        const [i, x, y, z] = table[0];
        assert.equal(
          await p.textContent("#factor"),
          "i = " + i + " · " + x + " × " + y + " = " + z,
        );
        await click(bar);
        assert.equal(await p.locator("#factor").isVisible(), false);
        const math = await p.locator(".dotMath").textContent();
        assert.equal(math.includes("RoPE"), calc.angle !== null);
        if (calc.storage) assert(math.includes(calc.storage));
        if (calc.reconstructed) assert(math.includes("stored latent"));
        const wide = await p
          .locator("#content")
          .evaluate((e) => e.scrollWidth - e.clientWidth);
        assert(wide <= 1, wide + "px overflow");
        if (
          (attention === "GQA" && field === "K") ||
          (attention === "MLA" && !encoder && field === "V")
        ) {
          await p
            .locator("#dotTerms summary")
            .evaluate((el) => el.scrollIntoView({ block: "start" }));
          await proof("products-" + attention + "-" + (narrow ? 344 : 1360));
        }
        traces++;
      }
      await p.click("#nextStep");
      assert.equal(await p.locator("#roles").isVisible(), false);
      assert.equal(await p.locator("#dotTerms").isVisible(), false);
      await p.keyboard.press("Escape");
      await p.click("#run");
    }
  }
  console.log(
    traces +
      " live encoder and decoder projection taps and " +
      terms +
      " exact product rows passed",
  );
});
