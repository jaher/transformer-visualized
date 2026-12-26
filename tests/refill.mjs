import { strict as assert } from "node:assert";
import { stride, stepsPerPulse, maxPulses } from "../exchange.mjs";
import { playback } from "../trace.mjs";
import { decode } from "../decoder.mjs";
import { centerX, span, roof, shelf, records } from "../bookshelf.mjs";
import { deposit, refill } from "../refill.mjs";
import { Vector3 } from "three";
const v = new Vector3();
const out = new Float32Array(stride * maxPulses * stepsPerPulse);
let samples = 0,
  transitions = 0,
  frames = 0,
  peak = 0,
  clearance = Infinity;
const near = (x, y) => assert(Math.abs(x - y) < 2e-6, x + " vs " + y);
for (const n of [1, 2, 5, 12, 16])
  for (const norm of ["RMSNorm", "LayerNorm"])
    for (const position of ["RoPE", "Sinusoidal"])
      for (const mlp of ["MoE", "SwiGLU"]) {
        const cfg = {
          architecture: "Encoder–decoder",
          norm,
          position,
          mlp,
          source: Array.from({ length: n }, (_, i) => "s" + i).join(" "),
        };
        const model = decode("I see", cfg);
        const timeline = playback(model, 8000);
        const recordsOf = records(model),
          bank = { storage: recordsOf };
        const steps = timeline.steps.filter((x) => x.memory);
        assert.equal(steps.length, 1);
        const step = steps[0];
        assert(step.source);
        const echo = playback(decode("I see the", cfg, model), 8000);
        assert(!echo.steps.some((x) => x.memory || x.source));
        for (const frame of [...timeline.steps, ...echo.steps])
          if (frame !== step)
            assert.equal(refill({ step: frame, phase: 0.5 }, bank, out), 0);
        let prev;
        for (const row of recordsOf) {
          if (prev)
            clearance = Math.min(
              clearance,
              row.z - row.depth / 2 - prev.z - prev.depth / 2 - 0.024,
            );
          prev = row;
          for (const c of row.cells)
            for (const side of [-1, 1]) {
              for (const boundary of [0.2, 0.34, 0.56, 0.85]) {
                const a = deposit(row, c, side, boundary - 1e-8);
                const b = deposit(row, c, side, boundary + 1e-8);
                assert(a.distanceTo(b) < 1e-6);
                transitions++;
              }
              const start = deposit(row, c, side, 0);
              assert(start.x < centerX - span && start.x > 10.32);
              near(start.y, 3.068);
              near(start.z, row.z);
              const finish = deposit(row, c, side, 1);
              near(finish.x, c.p.x);
              near(finish.y, roof + 0.025);
              near(finish.z, c.p.z);
              for (const a of [0, 0.16, 0.72, 1]) {
                const p = deposit(row, c, side, 0.34 + 0.22 * a);
                near(p.y, shelf(c.d));
                near(
                  p.x,
                  centerX + side * 0.71 * (-0.77 + 1.54 * c.energy * a),
                );
                near(p.z, row.z + side * (0.5 * row.depth + 0.012));
              }
            }
        }
        for (let frame = 0; frame <= 50; frame++) {
          const phase = frame / 50;
          const count = refill({ step, phase }, bank, out);
          if (frame === 0 || frame === 50) assert.equal(count, 0);
          peak = Math.max(peak, count);
          const track = new Set();
          for (let j = 0; j < count * stride; j += stride) {
            const token = out[j + 10],
              d = out[j + 11],
              side = out[j + 12] === 15 ? -1 : 1;
            const row = recordsOf[token],
              cell = row.cells[d];
            const u = out[j + 5];
            const p = deposit(row, cell, side, u, v);
            near(p.x, out[j]);
            near(p.y, out[j + 1]);
            near(p.z, out[j + 2]);
            assert(
              p.x <= centerX - span ||
                p.y > roof ||
                Math.abs(p.z - row.z) > row.depth * 0.5,
            );
            assert(out[j + 3] === -8 && out[j + 4] > 0);
            near(out[j + 6], model.encoder.context[token][d]);
            assert.equal(out[j + 8] < out[j + 9], cell.value < 0);
            assert(u >= 0 && u <= 1);
            track.add(token * 32 + 2 * d + (side > 0));
            samples++;
          }
          if (frame >= 7 && frame <= 43) assert.equal(track.size, n * 32);
          frames++;
        }
      }
assert(clearance > 0.035 && peak === 512 * stepsPerPulse);
console.log(
  transitions,
  "continuous junctions,",
  samples,
  "samples,",
  frames,
  "states, nearest inter-tower clearance",
  clearance.toFixed(4),
  "peak",
  peak,
  "of",
  out.length / stride,
);
