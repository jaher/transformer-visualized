import assert from "node:assert/strict";
import { decode } from "../decoder.mjs";
import { ignite } from "../source-feed.mjs";
import { sourceCells } from "../furnace.mjs";
import { charge } from "../gating.mjs";
import { sequence, playback } from "../trace.mjs";
import { maxPulses, stepsPerPulse, stride } from "../exchange.mjs";

let count = 0,
  frames = 0,
  paths = 0;
const near = (a, b, tol = 1e-5) =>
  assert(Math.abs(a - b) < tol, a + " vs " + b);
const data = new Float32Array(maxPulses * stepsPerPulse * stride);
const join = (a, b) => {
  near(a.end, b.start, 1e-10);
  near(a.point(1).distanceTo(b.point(0)), 0, 1e-10);
};
for (const mlp of ["SwiGLU", "MoE"])
  for (const attention of ["MHA", "GQA", "MQA", "MLA"])
    for (const size of [1, 4, 16]) {
      const cfg = {
        architecture: "Encoder–decoder",
        attention,
        mlp,
        source: Array.from({ length: size }, (_, i) => "i" + i).join(" "),
      };
      const model = decode("the", cfg);
      assert(
        !playback(decode("the sky", cfg, model), 8000).steps.some(
          (s) => s.source,
        ),
      );
      const trace = model.encoder.layers.map(({ rows }, l) => {
        const row = rows.at(-1);
        return ignite(row, l, sourceCells(row, l, size - 1));
      });
      for (const step of sequence(model, true)) {
        if (step.section !== "Feed-forward") {
          assert.equal(charge({ step, phase: 0.44 }, [], data, trace), 0);
          continue;
        }
        const row = model.encoder.layers[step.layer].rows.at(-1);
        const group = trace[step.layer],
          id = (b, d, k) => b * 1000 + d * 10 + k;
        const byKey = new Map(group.map((a) => [id(a.b, a.d, a.kind), a]));
        assert.equal(group.length, byKey.size);
        assert.equal(group.length, mlp === "MoE" ? 180 : 179);
        paths += group.length;
        for (const pipe of group) {
          const { kind, b, d, value, key } = pipe;
          if (kind === 4) {
            const projected = byKey.get(id(b, d, 0));
            join(projected, pipe);
            join(pipe, byKey.get(id(2, d, 0)));
            const v = row.gate[d];
            near(value, b === 1 ? row.up[d] : v / (1 + Math.exp(-v)), 1e-12);
          } else if (kind === 3) {
            near(value, row.routing[row.expert], 1e-12);
            assert.equal(d, row.expert);
          } else if (kind === 2) {
            const n = key.neuron,
              c = key.index;
            near(
              value,
              row.product[n] * row.downWeights[c][n] * row.routing[row.expert],
              1e-12,
            );
            join(byKey.get(id(2, n, 0)), byKey.get(id(2, n, 1)));
            join(byKey.get(id(2, n, 1)), pipe);
            join(pipe, byKey.get(id(3, c, 1)));
            join(byKey.get(id(3, c, 1)), byKey.get(id(3, c, 0)));
          } else
            near(value, [row.gate, row.up, row.product, row.down][b][d], 1e-12);
        }
        for (let i = 0; i < 100; i++) {
          const phase = (i + 0.55) / 100;
          const n = charge({ step, phase }, [], data, trace);
          assert(n > 0 && n * stride <= data.length);
          for (let j = 0; j < n * stride; j += stride) {
            const [x, y, z, type, width, t, value, r, g, b, bank, d, kind] =
              data.subarray(j, j + stride);
            assert.equal(type, -8);
            assert(width > 0 && r + g + b > 0);
            const path = byKey.get(id(bank, d, kind));
            const pos = path.point(t);
            near(x, pos.x);
            near(y, pos.y);
            near(z, pos.z);
            near(value, path.value);
            assert(
              t >= 0 &&
                t <= (phase - path.start) / (path.end - path.start) + 1e-5,
            );
            count++;
          }
          frames++;
        }
      }
    }
console.log(
  count,
  "source GPU inputs on",
  paths,
  "pins, cylinders and connecting leads over",
  frames,
  "frames",
);
