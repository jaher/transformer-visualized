import assert from "node:assert/strict";
import { decode } from "../decoder.mjs";
import { sequence } from "../trace.mjs";
import { sockets, nose } from "../cartridge.mjs";
import { admission, inject, transport } from "../admission.mjs";
import { sourceRack } from "../source-rack.mjs";
import { portZ } from "../inlet.mjs";
import { maxPulses, stride, stepsPerPulse } from "../exchange.mjs";
const data = new Float32Array(maxPulses * stepsPerPulse * stride);
const near = (a, b) => assert(Math.abs(a - b) < 2e-6, a + " vs " + b);
let paths = 0,
  scalars = 0,
  frames = 0,
  skipped = 0;
for (const n of [1, 5, 16])
  for (const checkpoint of ["Trained", "Initial"])
    for (const position of ["RoPE", "Sinusoidal", "None"])
      for (const [reused, source] of [
        [false, false],
        [true, false],
        [false, true],
      ]) {
        if (n === 1 && reused) continue;
        const cfg = { checkpoint, position };
        const words =
          "The future of intelligence is a world with many paths and all of the bright stars"
            .split(" ")
            .slice(0, n);
        const model = source
          ? decode("the", {
              ...cfg,
              architecture: "Encoder–decoder",
              source: words.join(" "),
            })
          : decode(
              words.join(" "),
              cfg,
              reused ? decode(words.slice(0, n - 1).join(" "), cfg) : null,
            );
        const m = source ? model.encoder : model;
        const slots = source
          ? sourceRack(model)
          : sockets(m, (i) => portZ(i, n));
        const selection = { t: n - 1, d: 8 };
        const bank = { source, slots, offsets: m.offsets, selection };
        const seq = sequence(model, source);
        for (const slot of slots) {
          for (const c of slot.cells) {
            for (const u of [0.25, 0.52])
              assert(
                inject(slot, c, u - 1e-7).distanceTo(
                  inject(slot, c, u + 1e-7),
                ) < 1.4e-6,
              );
            assert(
              inject(slot, c, 1).distanceTo(transport(slot, c, 0)) < 1e-11,
            );
            near(inject(slot, c, 0).x, nose - 0.012);
            near(inject(slot, c, 0).y, c.p.y);
            near(inject(slot, c, 1).y, (source ? 2.399 : 0) + 0.756);
            near(
              transport(slot, c, 1).y,
              (source ? 3.068 : 0) + ((c.d % 8) - 3.5) * 0.094,
            );
            near(
              transport(slot, c, 1).z,
              slot.center + (c.d < 8 ? -1 : 1) * 0.047,
            );
            near(inject(slot, c, 0).z, c.p.z - 0.49 * 0.77 * slot.pitch);
            near(
              inject(slot, c, 0.25).z - inject(slot, c, 0).z,
              1.54 * 0.49 * slot.pitch * c.energy,
            );
            near(transport(slot, c, 1).x, -9.6);
            paths++;
          }
        }
        for (const step of seq.slice(0, 2)) {
          assert.equal(step.skip, reused ? n - 1 : 0);
          assert.equal(
            admission(
              { step: { ...step, source: !source }, phase: 0.25 },
              bank,
              data,
            ),
            0,
          );
          for (const phase of [0.13, 0.376, 0.589, 0.746, 0.912])
            for (const lift of source ? [0] : [0, 0.32, 1]) {
              const count = admission({ step, phase }, bank, data, lift);
              const plus = lift > 0 && step.section === "Position";
              let heads = 0;
              const seen = new Set();
              for (let k = 0; k < count * stride; k += stride) {
                const i = data[k + 10],
                  d = data[k + 11],
                  op = data[k + 12];
                assert(i >= step.skip && i < n && d >= 0 && d < 16);
                assert.equal(data[k + 3], -8);
                assert(data[k + 4] > 0);
                assert(data[k + 5] >= 0 && data[k + 5] <= 1);
                let expected = step.values[i][d];
                if (plus) {
                  assert.equal(i, selection.t);
                  assert.equal(d, selection.d);
                  assert(phase < 0.5 ? op === 10 || op === 11 : op === 12);
                  if (op === 10) expected = m.embeddings[i][d];
                  if (op === 11) expected = m.offsets[i][d];
                  near(data[k], -13 - 1.812 * lift);
                  near(data[k + 1], 0.862 + 0.219 * lift);
                  near(
                    data[k + 2],
                    ((op - 11) * 2.064 + expected * 0.288 * data[k + 5]) * lift,
                  );
                } else assert.equal(op, step.section === "Input" ? 8 : 9);
                near(expected, data[k + 6]);
                if (!seen.has(i * 16 + d)) {
                  heads++;
                  seen.add(i * 16 + d);
                }
                scalars++;
              }
              if (!plus) {
                assert.equal(heads, (n - step.skip) * 16);
                skipped += 16 * step.skip;
              } else {
                assert.equal(heads, 1);
              }
              frames++;
              if (step.skip) {
                selection.t = 0;
                if (plus)
                  assert.equal(admission({ step, phase }, bank, data, lift), 0);
                selection.t = n - 1;
              }
            }
        }
      }
console.log(
  paths,
  "continuous channels,",
  scalars,
  "trace samples checked,",
  skipped,
  "cached channel updates excluded across",
  frames,
  "states",
);
