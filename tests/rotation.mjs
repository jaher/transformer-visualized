import { strict as assert } from "node:assert";
import { winding, positionDial } from "../rotation.mjs";
import { decode, angles } from "../decoder.mjs";
import { sequence } from "../trace.mjs";
import { recordsAt } from "../cache-flow.mjs";
import { maxPulses, stepsPerPulse, stride } from "../exchange.mjs";
import { sockets } from "../cartridge.mjs";
import { portZ } from "../inlet.mjs";
import { admission } from "../admission.mjs";
const close = (x, y) => assert(Math.abs(x - y) < 1e-9, x + " " + y);
const a = new Float64Array(maxPulses * stepsPerPulse * stride);
let samples = 0,
  max = 0,
  snapshots = 0,
  stops = 0,
  reused = 0;
for (const position of ["None", "RoPE", "Sinusoidal"]) {
  for (const n of [1, 3, 5, 6, 7, 9, 15, 16]) {
    const text = Array.from({ length: n }, (_, i) => "x" + i);
    for (const prefix of n > 1 ? [0, n - 1] : [0]) {
      const cfg = { position };
      const model = decode(
        text.join(" "),
        cfg,
        prefix ? decode(text.slice(0, prefix).join(" "), cfg) : null,
      );
      const slots = sockets(model, (i) => portZ(i, n));
      const bank = {
        slots,
        position,
        offsets: model.offsets,
        selection: { t: n - 1, d: 5 },
      };
      assert.equal(model.reuse, prefix);
      const polar = position === "RoPE";
      for (const step of sequence(model)) {
        const live =
          position !== "None" &&
          step.section === (polar ? "KV cache" : "Position");
        if (!live) {
          assert.equal(winding({ step, phase: 0.54 }, bank, a), 0);
          continue;
        }
        for (const lift of [0, 0.3, 1]) {
          const spokes = !polar && lift > 0,
            b = polar ? 2 : spokes ? 16 : 8;
          for (const phase of [
            0, 0.011, 0.214, 0.356, 0.419, 0.501, 0.627, 0.801, 0.966, 1,
          ]) {
            const frame = { step, phase };
            const count = admission(frame, bank, a);
            const written = winding(frame, bank, a, count, lift);
            assert(written <= maxPulses * stepsPerPulse);
            max = Math.max(max, written);
            snapshots++;
            if (!phase || phase === 1) {
              assert.equal(written, count);
              continue;
            }
            const head = new Set();
            for (let k = count * stride; k < written * stride; k += stride) {
              const [x, y, z, tag, r, u, v, red, green, blue, i, j, kind] =
                a.subarray(k, k + stride);
              assert.equal(tag, -8);
              assert(
                r > 0 &&
                  Math.max(red, green, blue) > 0 &&
                  i >= prefix &&
                  i < n &&
                  j >= 0 &&
                  j < b,
              );
              assert.equal(kind, polar ? 13 : spokes ? 15 : 14);
              const theta = spokes ? (j * Math.PI) / 8 : angles(2 * b, i)[j];
              close(v, spokes ? model.offsets[i][j] : theta);
              const index = i * b + j;
              if (!head.has(index)) {
                const at = polar
                  ? Math.min(
                      1,
                      (recordsAt(frame, step.layer) - prefix) /
                        (i + 1 - prefix),
                    )
                  : phase;
                close(u, at);
                head.add(index);
                if (prefix) reused++;
                if (u === 1) stops++;
              }
              const angle = spokes ? theta : theta * u;
              let cx, cy, radius;
              if (lift) {
                const dial = positionDial(n, i);
                cx = z / lift - dial.x;
                cy = (y - 2.99) / lift - dial.y;
                close(x, -10.75 - lift * (polar ? 0.193 + j * 0.04 : 0.182));
                radius =
                  dial.r * (polar ? (j ? 0.39 : 0.71) : (0.43 + 0.25 * v) * u);
              } else {
                cx = x + 10.904;
                cy = y - 1.812;
                radius = polar ? (j ? 0.351 : 0.663) : 0.69 - j * 0.079;
                close(z, portZ(i, n));
              }
              close(cx, radius * Math.cos(angle));
              close(cy, radius * Math.sin(angle));
              samples++;
            }
            assert(head.size >= b && head.size <= (n - prefix) * b);
          }
        }
      }
    }
  }
}
console.log(
  samples,
  "positional samples,",
  stops,
  "completed rotations,",
  reused,
  "incremental hands and spokes,",
  snapshots,
  "frames, peak",
  max,
  "of",
  maxPulses * stepsPerPulse,
);
