import assert from "node:assert/strict";
import { decode } from "../decoder.mjs";
import { link } from "../links.mjs";
const eq = (x, y) => assert(Math.abs(x - y) < 1e-11, x + " vs " + y);
let n = 0;
for (const attention of ["MHA", "GQA", "MQA", "MLA"]) {
  const model = decode("these six target words go here", {
    source: "A far off signal",
    architecture: "Encoder–decoder",
    mask: "Window 4",
    precision: "INT4",
    attention,
  });
  for (const cross of [false, true]) {
    const net = cross ? model : model.encoder;
    for (const [l, block] of net.layers.entries()) {
      for (const [q, row] of block.rows.entries()) {
        const layer = cross ? row.cross : row;
        for (const [h, head] of layer.heads.entries()) {
          const sum = [0, 0, 0, 0],
            terms = [];
          const edges = model.encoder.tokens.map((_, k) =>
            link(model, cross, l, q, h, k),
          );
          for (const edge of edges) {
            const { k, K, V, Q, scaled, group } = edge;
            const g = cross ? h : Math.floor((h * net.groups) / 4);
            assert.equal(group, g);
            const cell = (cross ? block.memory : block.cache)[k];
            assert.equal(K, cell.K[g]);
            assert.equal(V, cell.V[g]);
            assert.equal(Q, cross ? head.q : block.cache[q].Q[h]);
            const score = Q.reduce((a, v, d) => a + v * K[d], 0) / 2;
            terms.push(Math.exp(score));
            eq(score, head.scores[k]);
            eq(
              scaled.reduce((a, x) => a + x, 0),
              score,
            );
            n++;
          }
          const total = terms.reduce((a, b) => a + b, 0);
          edges.forEach(({ contribution, weights, k, V }) => {
            eq(weights[k], terms[k] / total);
            assert(weights[k] > 0);
            contribution.forEach((v, d) => {
              eq(v, (V[d] * terms[k]) / total);
              sum[d] += v;
            });
          });
          sum.forEach((v, d) => eq(v, head.value[d]));
          const best = link(model, cross, l, q, h).k;
          assert.equal(head.weights[best], Math.max(...head.weights));
        }
      }
    }
  }
}
console.log(
  n,
  "source and cross head links match projected vectors, probabilities and summed contributions",
);
