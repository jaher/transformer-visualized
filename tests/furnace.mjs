import { strict as assert } from "node:assert";
import { decode } from "../decoder.mjs";
import { carrierHeight } from "../carrier.mjs";
import { intersectCell } from "../reactor.mjs";
import { canopy, sourceCells } from "../furnace.mjs";
let count = 0,
  neg = 0,
  margin = Infinity,
  pairs = 0;
for (const length of [1, 3, 9, 16])
  for (const mlp of ["SwiGLU", "MoE"])
    for (const attention of ["MHA", "GQA", "MQA", "MLA"]) {
      const source = Array.from({ length }, (_, j) => "t" + j).join(" ");
      const { encoder } = decode("beam", {
        architecture: "Encoder–decoder",
        source,
        mlp,
        attention,
      });
      for (const [l, { rows }] of encoder.layers.entries()) {
        for (const [q, row] of rows.entries()) {
          const cells = sourceCells(row, l, q);
          assert.equal(cells.length, 48);
          const route = row.routing[row.expert];
          const scores = row.downWeights.map((w) =>
            w.map((v, i) => Math.abs(v * row.product[i] * route)),
          );
          const lit = cells.filter((c) => c.active);
          assert.equal(lit.length, 2);
          const [p, o] = lit;
          assert.deepEqual(p.key, o.key);
          assert.equal(scores[o.d][p.d], Math.max(...scores.flat()));
          for (const c of cells) {
            assert.equal(c.key.query, q);
            assert(c.tip < canopy - 0.25);
            const { d, b, value, tip, x, z, w, depth } = c;
            const offset = x - (-9.6 + 7 * l);
            assert(offset - w > 3.25 + 0.191 * 0.891);
            assert(offset + w < 5.78 - 0.191 * 0.891);
            const actual = scores[c.key.index][c.key.neuron];
            if (b === 3) {
              assert.equal(c.key.index, d);
              assert.equal(actual, Math.max(...scores[d]));
              const total = row.downWeights[d].reduce(
                (a, v, i) => a + v * row.product[i],
                0,
              );
              assert.equal(value, total * route);
            } else {
              assert.equal(c.key.neuron, d);
              assert.equal(actual, Math.max(...scores.map((col) => col[d])));
              assert.equal(
                value,
                (row.gate[d] / (1 + Math.exp(-row.gate[d]))) * row.up[d],
              );
            }
            const max = Math.max(
              ...(b === 3 ? row.down : row.product).map(Math.abs),
            );
            assert(
              Math.abs((tip - c.base - 0.52) / 2.25 - Math.abs(value) / max) <
                1e-9,
            );
            // The leading edge of a carrier arrives 0.83 units before its centre.
            margin = Math.min(
              margin,
              carrierHeight(x - w - 0.83, true) -
                0.23 -
                (canopy + 0.78 / 4 + 0.018),
            );
            for (const b of cells)
              if (b !== c) {
                assert(
                  Math.abs(x - b.x) > w + b.w ||
                    Math.abs(z - b.z) > depth + b.depth,
                );
                pairs++;
              }
            const direction = { x: 0, y: -1, z: 0 };
            const ray = { origin: { x, y: tip + 1.2, z }, direction };
            assert(Math.abs(intersectCell(c, ray) - 1.2) < 1e-9);
            ray.origin.x += w * 0.92;
            ray.origin.z += depth * 0.92;
            assert.equal(intersectCell(c, ray), Infinity);
            count++;
            neg += +(value < 0);
          }
        }
      }
    }
assert(margin > 0.24);
console.log(
  count,
  "source activations,",
  neg,
  "negatives,",
  pairs,
  "separations and",
  margin.toFixed(3),
  "carrier clearance passed",
);
