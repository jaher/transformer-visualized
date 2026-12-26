import assert from "node:assert/strict";
import { decode } from "../decoder.mjs";
import { bankLayout, recordsAt, bankStatus } from "../cache-flow.mjs";
import { sequence } from "../trace.mjs";
let runs = 0,
  totals = 0;
for (const attention of ["MHA", "GQA", "MQA", "MLA"])
  for (const precision of ["FP32", "FP8", "INT8", "INT4"])
    for (const layout of ["Dense", "Paged"])
      for (const count of [1, 3, 4, 5, 8, 11, 16]) {
        const words = Array.from({ length: count }, (_, i) => "W" + i);
        const cfg = { attention, precision, layout };
        const prev = decode(words.slice(0, -1).join(" "), cfg);
        for (const prefix of count > 1 ? [prev, null] : [null]) {
          const model = decode(words.join(" "), cfg, prefix);
          assert.equal(model.reuse, prefix ? count - 1 : 0);
          const steps = sequence(model),
            stores = model.layers.map((l) => l.store);
          let last = [model.reuse, model.reuse, model.reuse];
          for (const step of steps)
            for (const phase of [0, 0.25, 0.5, 0.99999, 1]) {
              const frame = { step, phase };
              for (const [i, store] of stores.entries()) {
                const now = recordsAt(frame, i),
                  used = Math.floor(now) * store.stride;
                const { slots, pitch, depth } = bankLayout(store);
                assert(used <= store.bytes && used >= 0);
                assert.equal(slots * store.stride, store.bytes);
                assert(pitch > 0 && pitch * slots <= 1.131 && depth > 0);
                assert(now >= last[i]);
                last[i] = now;
                if (step.section === "KV cache" && i === step.layer) {
                  const expected = model.reuse + (count - model.reuse) * phase;
                  assert.equal(now, expected);
                  const total = store.pages.reduce(
                    (a, b) => a + b.byteLength,
                    0,
                  );
                  const status = bankStatus(frame, model);
                  assert(status.endsWith(used + "/" + total + " B"));
                  assert(
                    status.startsWith(
                      Math.floor(expected) + "/" + count + " KV",
                    ),
                  );
                  totals++;
                }
              }
            }
          assert.deepEqual(last, [count, count, count]);
          runs++;
        }
      }
const pair = decode("A B C", {
  architecture: "Encoder–decoder",
  source: "red blue",
});
for (const step of sequence(pair, true))
  for (let i = 0; i < 3; i++) assert.equal(recordsAt({ step, phase: 1 }, i), 0);
console.log(
  runs,
  "cold and incremental passes,",
  totals,
  "staged writes matched all storage widths, scales, pages and reuse",
);
