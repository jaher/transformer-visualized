import assert from "node:assert/strict";
import { decode } from "../decoder.mjs";
import { sequence } from "../trace.mjs";
import { sweep, contact } from "../sweep.mjs";
import { stride, maxPulses, stepsPerPulse } from "../exchange.mjs";
import { rotor, hubX, hubY, ringFront } from "../rotor.mjs";
let samples = 0,
  states = 0,
  hidden = 0,
  masked = 0,
  visible = 0;
const out = new Float32Array(maxPulses * stepsPerPulse * stride);
const near = (a, b) => assert(Math.abs(a - b) < 3e-6, a + " vs " + b);
for (const n of [1, 5, 16])
  for (const attention of ["MHA", "GQA", "MQA", "MLA"])
    for (const mask of ["Causal", "Window 4"]) {
      const terms = Array.from({ length: n }, (_, i) => "t" + i);
      const cfg = { mask, attention, precision: "INT4" };
      const m = decode(terms.join(" "), cfg);
      const incremental = decode(
        terms.join(" "),
        cfg,
        n === 1 ? null : decode(terms.slice(0, -1).join(" "), cfg),
      );
      const steps = sequence(m);
      for (const [l, step] of steps
        .filter((t) => t.transfer === "self")
        .entries())
        for (const h of [0, 3]) {
          for (const q of new Set([0, n - 1])) {
            const wheel = rotor(m, l, h, q);
            const cached = rotor(incremental, l, h, q);
            const add = sequence(incremental).find(
              (x) => x.layer === l && x.transfer === "self",
            );
            const active = sweep({ step: add, phase: 0.454 }, cached, out);
            assert.equal(active > 0, q >= add.skip);
            hidden += +(q < add.skip);
            for (const ignored of steps)
              if (step !== ignored)
                assert.equal(
                  sweep({ step: ignored, phase: 0.5 }, wheel, out),
                  0,
                );
            const head = m.layers[l].rows[q].heads[h];
            const x = hubX(l);
            for (let f = 0; f <= 50; f++) {
              const phase = f / 50;
              const total = sweep({ step, phase }, wheel, out);
              if (!f || f === 50) assert.equal(total, 0);
              else assert(total > 0);
              const first = new Set();
              for (let j = 0; j < total * stride; j += stride) {
                assert.equal(out[j + 3], -8);
                assert(out[j + 4] > 0);
                const u = out[j + 5],
                  v = out[j + 6],
                  k = out[j + 10],
                  type = out[j + 12];
                assert.equal(out[j + 11], h);
                assert(out[j + 7] + out[j + 8] + out[j + 9] > 0);
                const b = wheel.blades[k];
                const key = k * 100 + type;
                const r = Math.hypot(out[j + 1] - hubY, out[j + 2]);
                const shift = ((phase - u) * (stepsPerPulse - 1)) / 0.047;
                near(
                  phase - (0.047 * Math.round(shift)) / (stepsPerPulse - 1),
                  u,
                );
                assert(
                  shift >= -0.00001 && shift <= stepsPerPulse - 1 + 0.00001,
                );
                if (!first.has(-k - 1) && (!b.mask || phase < 0.35))
                  near(phase, u);
                first.add(-k - 1);
                first.add(key);
                if (type < 24) {
                  const d = type - 20;
                  near(v, wheel.row.Q[d] * b.K[d]);
                  if (u < 0.155) near(x - out[j], 0.325 + b.products[d].depth);
                } else if (type === 24) {
                  near(v, b.raw);
                } else {
                  assert(!b.mask);
                  if (type === 25) {
                    near(v, Math.exp(head.scores[k] - wheel.row.max));
                    if (u < 0.56) near(r, 2.17);
                  } else if (type === 26) {
                    near(v, head.weights[k]);
                    near(r, 1.54);
                    near(x - out[j], ringFront + 0.038);
                  } else {
                    const d = type - 27;
                    assert(d >= 0 && d < 4);
                    near(v, head.weights[k] * b.V[d]);
                    if (u > 0.99)
                      assert(
                        Math.abs(
                          Math.sin(
                            Math.atan2(out[j + 1] - hubY, out[j + 2]) -
                              contact(d),
                          ),
                        ) < 0.25,
                      );
                  }
                }
                samples++;
              }
              if (f === 40) {
                for (const b of wheel.blades) {
                  assert.equal(first.has(b.k * 100 + 26), !b.mask);
                  if (b.mask) masked++;
                  else visible++;
                }
              }
              states++;
            }
          }
        }
    }
console.log(
  samples,
  "samples,",
  states,
  "states,",
  masked,
  "masked and",
  hidden,
  "reused rows excluded,",
  visible,
  "probability arcs traced",
);
