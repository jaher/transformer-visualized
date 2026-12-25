import assert from "node:assert/strict";
import { decode, rotate, dot, softmax, sample } from "../decoder.mjs";
const close = (a, b) => assert(Math.abs(a - b) < 1e-9);
const x = [1, 2, 3, 4],
  r = rotate(x, 9);
close(dot(x, x), dot(r, r));
close(softmax([2000, 2000])[0], 0.5);
for (const attention of ["MHA", "GQA", "MQA", "MLA"])
  for (const norm of ["LayerNorm", "RMSNorm"])
    for (const mask of ["Causal", "Window 4"])
      for (const mlp of ["MoE", "SwiGLU"]) {
        const cfg = { attention, norm, mask, mlp };
        const a = decode("a b c d e", cfg),
          b = decode("a b c d e f", cfg, a);
        assert.equal(b.reuse, 5);
        assert.deepEqual(b.layers, decode("a b c d e f", cfg).layers);
        close(
          b.probabilities.reduce((x, y) => x + y),
          1,
        );
        assert.equal(sample(b, 0), b.ranking[0].token);
        for (const { rows, cache } of b.layers)
          rows.forEach((row, i) => {
            row.heads.forEach(({ weights, group, scores }, h) => {
              close(
                weights.reduce((x, y) => x + y),
                1,
              );
              weights.forEach((w, j) => {
                if (j > i || (mask === "Window 4" && i - j >= 4))
                  assert.equal(w, 0);
                else
                  close(scores[j], dot(cache[i].Q[h], cache[j].K[group]) / 2);
              });
            });
            row.product.forEach((v, d) =>
              close(
                v,
                (row.up[d] * row.gate[d]) / (1 + Math.exp(-row.gate[d])),
              ),
            );
            row.output.forEach((v, d) =>
              close(v, row.residual[d] + row.down[d]),
            );
          });
      }
console.log(
  "32 decoder configurations and incremental cache equivalence passed",
);
