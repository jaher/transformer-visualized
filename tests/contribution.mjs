import assert from "node:assert/strict";
import { decode } from "../decoder.mjs";
import { routedColumn, levelRails } from "../contribution.mjs";
const near = (a, b) => assert(Math.abs(a - b) < 1e-10, a + " vs " + b);
let check = 0,
  signals = 0,
  rails = 0;
for (const checkpoint of ["Initial", "Trained"])
  for (const architecture of ["Decoder", "Encoder–decoder"])
    for (const mlp of ["SwiGLU", "MoE"])
      for (const attention of ["MHA", "GQA", "MQA", "MLA"]) {
        const m = decode("A token and a token", {
          checkpoint,
          architecture,
          mlp,
          attention,
        });
        for (const layer of m.layers)
          for (const row of layer.rows) {
            const terms = row.down.map((v, d) => routedColumn(row, d));
            const indicators = levelRails(row, 1.71 * 1.5);
            const scale = Math.max(...terms.flatMap((s) => [s.plus, -s.minus]));
            for (const [channel, o] of terms.entries()) {
              const { plus, minus, net, peak, route } = o;
              near(plus + minus, row.down[channel]);
              near(net, row.down[channel]);
              near(route, row.routing[row.expert]);
              let group = [0, 0];
              for (const [j, v] of o.terms.entries()) {
                near(
                  v,
                  (row.gate[j] *
                    row.up[j] *
                    row.downWeights[channel][j] *
                    route) /
                    (1 + Math.exp(-row.gate[j])),
                );
                group[+(v > 0)] += v;
                assert(Math.abs(v) <= peak);
                check++;
              }
              near(group[0], minus);
              near(group[1], plus);
              signals++;
            }
            for (const r of indicators) {
              const o = terms[r.channel];
              const v = o.terms[r.neuron];
              assert.equal(
                v,
                r.side < 0 ? Math.min(...o.terms) : Math.max(...o.terms),
              );
              assert(Math.sign(v) === r.side);
              near(r.sum, r.side < 0 ? o.minus : o.plus);
              near(r.h, (2.54 * Math.abs(r.sum)) / scale);
              assert(r.h > 0 && r.h < 2.541 && Math.abs(r.z) < 2.7);
              rails++;
            }
          }
      }
const row = {
  down: [0],
  routing: [1],
  expert: 0,
  product: Array(32).fill(0),
  downWeights: [Array(32).fill(1)],
};
assert.deepEqual(levelRails(row, 0), []);
assert.equal(routedColumn(row, 0).peak, 0);
console.log(
  check +
    " routed terms and " +
    rails +
    " signed rails matched all " +
    signals +
    " sums",
);
