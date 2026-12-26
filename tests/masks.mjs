import assert from "node:assert/strict";
import { decode } from "../decoder.mjs";
import { scoreRow } from "../score-row.mjs";
import { choices } from "../view-link.mjs";
import { itinerary } from "../story.mjs";
const near = (a, b) => assert(Math.abs(a - b) < 2e-12, a + " vs " + b);
const masks = {
  Causal: [16, false],
  "Window 4": [4, false],
  "Window 2": [2, false],
  "Window 8": [8, false],
  "Sink + 2": [2, true],
  "Sink + 4": [4, true],
};
assert.deepEqual(choices.mask, Object.keys(masks));
let tested = 0,
  masked = 0,
  sinks = 0,
  reused = 0,
  cross = 0;
const words = Array.from({ length: 16 }, (_, k) => "t" + (k + 1));
for (const [mask, [width, anchor]] of Object.entries(masks)) {
  for (const attention of ["MHA", "MQA", "GQA", "MLA"]) {
    for (const precision of ["FP32", "INT4"]) {
      let previous;
      const cfg = {
        mask,
        attention,
        precision,
        architecture: "Encoder–decoder",
        source: "red green blue gold violet",
        layout: "Paged",
      };
      for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]) {
        const prompt = words.slice(0, n).join(" ");
        const model = decode(prompt, cfg, previous);
        assert.equal(model.reuse, n - 1);
        reused += model.reuse;
        if ([3, 5, 9, 16].includes(n)) {
          const other = decode(prompt, cfg);
          assert.deepEqual(model.logits, other.logits);
          for (const [l, layer] of model.layers.entries()) {
            assert.equal(layer.store.count, n);
            assert.deepEqual(layer.rows, other.layers[l].rows);
            for (let q = 0; q < n; q++) {
              // Rebuild the expected index set without consulting policy().
              const visible = words.slice(Math.max(0, q - width + 1), q + 1);
              if (anchor && !visible.includes("t1")) visible.unshift("t1");
              for (let h = 0; h < 4; h++) {
                const row = scoreRow(model, l, h, q);
                const raw = row.terms.map(
                  ({ K }) => K.reduce((s, x, d) => s + x * row.Q[d], 0) / 2,
                );
                const exps = raw.map((v, k) =>
                  visible.includes(words[k]) ? Math.exp(v) : 0,
                );
                const denominator = exps.reduce((s, v) => s + v, 0);
                const expected = [0, 0, 0, 0];
                for (const { k, weight, mask: why, V, score } of row.terms) {
                  const active = visible.includes(words[k]);
                  assert.equal(score, active ? raw[k] : -Infinity);
                  assert.equal(
                    why,
                    active ? "" : k > q ? "Future key" : "Outside window",
                  );
                  if (!active) {
                    assert.equal(weight, 0);
                    masked++;
                  }
                  if (k === 0 && anchor && q >= width) {
                    assert(weight > 0);
                    sinks++;
                  }
                  const w = exps[k] / denominator;
                  near(weight, w);
                  V.forEach((v, d) => (expected[d] += w * v));
                  tested++;
                }
                expected.forEach((x, d) => near(row.value[d], x));
                for (const term of scoreRow(model, l, h, q, "Cross-attention")
                  .terms) {
                  assert.equal(term.mask, "");
                  assert(term.weight > 0);
                  cross++;
                }
              }
            }
            for (const source of model.encoder.layers[l].rows)
              for (const h of source.heads)
                assert(h.scores.every(Number.isFinite));
          }
        }
        previous = model;
      }
      const caption = itinerary(previous).find(
        (x) => x.title === "Four attention heads",
      ).caption;
      assert.equal(caption.includes("K1 as a sink"), anchor);
    }
  }
}
const whole = words.join(" ");
const fresh = decode(
  whole,
  { mask: "Sink + 4" },
  decode(words.slice(0, -1).join(" "), { mask: "Window 4" }),
);
assert.equal(fresh.reuse, 0);
assert.deepEqual(fresh.logits, decode(whole, { mask: "Sink + 4" }).logits);
console.log({ tested, masked, sinks, reused, cross });
