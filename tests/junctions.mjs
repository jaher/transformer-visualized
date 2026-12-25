import assert from "node:assert/strict";
import { junctions, bypassPoint } from "../junctions.mjs";
import { decode } from "../decoder.mjs";
import { sequence } from "../trace.mjs";
let total = 0,
  negative = 0;
for (const architecture of ["Decoder", "Encoder–decoder"])
  for (const mlp of ["SwiGLU", "MoE"])
    for (const precision of ["FP32", "FP8", "INT8", "INT4"])
      for (const attention of ["MHA", "MQA", "GQA", "MLA"]) {
        const model = decode("The future of intelligence is clear to me", {
          architecture,
          mlp,
          precision,
          attention,
        });
        const trace = sequence(model).filter((s) => s.section === "Residual");
        for (const i of model.tokens.keys()) {
          const list = junctions(model, i);
          assert.equal(list.length, model.encoder ? 9 : 6);
          assert.equal(list.length, trace.length);
          let prev = model.input[i];
          for (const [j, k] of list.entries()) {
            const stage = trace[j],
              next = stage.values[i];
            assert.equal(k.at, stage.x);
            assert.equal(k.l, stage.layer);
            const delta = next.map((x, d) => x - prev[d]);
            const peak = Math.max(...delta.map(Math.abs));
            const d = k.channel;
            assert.equal(k.after, next[d]);
            assert.equal(k.before, prev[d]);
            assert.equal(k.before + k.update, k.after);
            assert(Math.abs(peak - Math.abs(k.update)) < 1e-12);
            assert(Math.abs(k.rms - Math.hypot(...delta) / 4) < 1e-12);
            if (k.update < 0) negative++;
            for (const side of [-1, 1]) {
              const at = bypassPoint((k.at + 12) / 24, 1.5, side);
              assert(Math.abs(at[0] - k.at) < 1e-12);
              assert(Math.abs(at[1] - 0.237) < 0.17);
            }
            total++;
            prev = next;
          }
        }
      }
assert(negative > 0 && negative < total);
console.log(
  total,
  "addition sites matched the actual trace, largest absolute deltas and RMS, including",
  negative,
  "negative changes",
);
