import assert from "node:assert/strict";
import { decode } from "../decoder.mjs";
import { scoreRow } from "../score-row.mjs";
const words = (n) => Array.from({ length: n }, (_, i) => "w" + i).join(" ");
const near = (x, y) => assert(Math.abs(x - y) < 1e-12, x + " vs " + y);
let rows = 0,
  keys = 0,
  masked = 0,
  contributions = 0;
for (const attention of ["MHA", "MQA", "GQA", "MLA"])
  for (const precision of ["FP32", "FP8", "INT8", "INT4"])
    for (const mask of ["Causal", "Window 4"])
      for (const [n, source] of [
        [1, 16],
        [5, 3],
        [16, 1],
        [16, 16],
      ]) {
        const cfg = {
          architecture: "Encoder–decoder",
          attention,
          precision,
          mask,
          source: words(source),
          layout: "Paged",
        };
        const model = decode(
          words(n),
          cfg,
          n === 1 ? null : decode(words(n - 1), cfg),
        );
        assert.equal(model.reuse, n - 1);
        for (const mode of ["Attention", "Cross-attention", "Encoder"])
          for (let l = 0; l < 3; l++)
            for (let h = 0; h < 4; h++) {
              const net = mode === "Encoder" ? model.encoder : model,
                block = net.layers[l];
              const cross = mode === "Cross-attention";
              const kv = cross ? block.memory : block.cache;
              for (let q = 0; q < net.tokens.length; q++) {
                const row = scoreRow(model, l, h, q, mode);
                assert.equal(row.terms.length, kv.length);
                const original = (cross ? block.rows[q].cross : block.rows[q])
                  .heads[h];
                const group = cross ? h : Math.floor((h * net.groups) / 4);
                assert.equal(row.group, group);
                const query = cross ? original.q : block.cache[q].Q[h];
                assert.deepEqual(row.Q, query);
                const sum = [0, 0, 0, 0];
                let total = 0;
                const raw = kv.map(({ K }, k) => {
                  const score =
                    K[group].reduce((s, v, i) => s + v * query[i], 0) / 2;
                  const applied =
                    mode === "Attention" &&
                    (k > q || (mask === "Window 4" && k <= q - 4))
                      ? -Infinity
                      : score;
                  const term = row.terms[k];
                  near(term.dot, score * 2);
                  near(term.raw, score);
                  assert.equal(term.score, applied);
                  assert.equal(
                    term.mask,
                    applied === -Infinity
                      ? k > q
                        ? "Future key"
                        : "Outside window"
                      : "",
                  );
                  return applied;
                });
                const max = Math.max(...raw);
                const denominator = raw.reduce(
                  (s, v) => s + Math.exp(v - max),
                  0,
                );
                near(row.max, max);
                near(row.sum, denominator);
                assert.equal(row.best, raw.indexOf(max));
                for (const item of row.terms) {
                  const { k } = item;
                  const exp = Math.exp(raw[k] - max);
                  near(item.exp, exp);
                  near(item.weight, exp / denominator);
                  assert.equal(item.weight, original.weights[k]);
                  if (item.mask) {
                    assert.equal(item.weight, 0);
                    masked++;
                  }
                  for (let d = 0; d < 4; d++) {
                    near(item.products[d], query[d] * kv[k].K[group][d]);
                    near(item.contribution[d], kv[k].V[group][d] * item.weight);
                    sum[d] += item.contribution[d];
                    contributions++;
                  }
                  total += item.weight;
                  keys++;
                }
                near(total, 1);
                sum.forEach((x, d) => near(x, original.value[d]));
                rows++;
              }
            }
      }
console.log(
  rows,
  "softmax rows,",
  keys,
  "keys,",
  masked,
  "exclusions,",
  contributions,
  "weighted values and products matched",
);
