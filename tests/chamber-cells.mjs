import assert from "node:assert/strict";
import { decode, strongest, dot } from "../decoder.mjs";
import { chamberBase, chamberCells, banks, support } from "../reactor.mjs";
const near = (x, y) => assert(Math.abs(x - y) < 1e-11);
let checked = 0,
  negative = 0;
for (const mlp of ["SwiGLU", "MoE"])
  for (const checkpoint of ["Trained", "Initial"])
    for (const architecture of ["Decoder", "Encoder–decoder"])
      for (const attention of ["MHA", "GQA", "MQA", "MLA"]) {
        const m = decode("The future of intelligence is", {
          mlp,
          checkpoint,
          architecture,
          attention,
        });
        for (const layer of m.layers)
          for (const r of layer.rows) {
            const output = (checked / 112) % 16;
            const neuron = strongest(r, output);
            const cells = banks.map((_, b) =>
              chamberCells(r, b, b === 3 ? output : neuron),
            );
            const [gate, up, product, down] = cells.map((set) =>
              set.find((c) => c.active),
            );
            near(
              product.value,
              (gate.value * up.value) / (1 + Math.exp(-gate.value)),
            );
            near(
              dot(r.downWeights[output], r.product) * r.routing[r.expert],
              down.value,
            );
            const list = cells.flat();
            assert.equal(list.length, 112);
            assert.equal(list.filter((c) => c.active).length, 4);
            for (const [i, c] of list.entries()) {
              assert.equal(c.value, r[banks[c.b][0]][c.d]);
              assert(c.base >= 0.5 && c.tip <= 3.281);
              assert(c.w > 0 && c.depth > 0);
              near(
                c.tip - c.base,
                0.34 +
                  (2.42 * Math.abs(c.value)) /
                    Math.max(1e-10, ...r[banks[c.b][0]].map(Math.abs)),
              );
              for (const other of list.slice(i + 1))
                assert(
                  Math.abs(c.x - other.x) > (c.w + other.w) * support ||
                    Math.abs(c.z - other.z) > (c.depth + other.depth) * support,
                );
              if (c.value < 0) negative++;
              checked++;
            }
            for (const p of r.routing)
              assert(chamberBase > 3.62 + 0.21 + 1.55 * p + 0.034 + 0.3);
          }
      }
console.log(
  checked +
    " chamber activations, " +
    negative +
    " negative caps. Heights, routes, sign, separation and expert clearance passed",
);
