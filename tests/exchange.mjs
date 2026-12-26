import { Vector3 } from "three";
import { decode } from "../decoder.mjs";
import { playback } from "../trace.mjs";
import {
  maxPulses,
  stepsPerPulse,
  stride,
  exchanges,
  encoderArc,
  selfArc,
  bridgeArc,
} from "../exchange.mjs";
import assert from "node:assert/strict";
const out = new Float32Array(maxPulses * stride * stepsPerPulse);
const selection = new Vector3(0, -1, -1),
  rise = new Vector3(0, 3.85, 0);
let inspected = 0,
  masked = 0;
function close(x, y) {
  assert(Math.abs(x - y) < 1e-5, x + " vs " + y);
}
for (const attention of ["MHA", "MQA", "GQA", "MLA"])
  for (const mask of ["Causal", "Window 4"])
    for (const length of [1, 6, 16]) {
      const words = Array.from({ length }, (_, i) => "T" + i);
      const cfg = {
        attention,
        mask,
        precision: "INT4",
        architecture: "Encoder–decoder",
        source: "Stars in the night sky",
      };
      const cold = decode(words.join(" "), cfg);
      for (const model of length === 1
        ? [cold]
        : [
            cold,
            decode(
              words.join(" "),
              cfg,
              decode(words.slice(0, -1).join(" "), cfg),
            ),
          ]) {
        const timeline = playback(model, 8000);
        const paths = exchanges(() => true, selection, rise);
        const steps = timeline.steps.filter((s) => s.transfer);
        assert.equal(steps.length, model.reuse ? 6 : 9);
        for (const step of steps) {
          const domain = step.source ? model.encoder : model;
          const { layer: l, transfer } = step,
            block = domain.layers[l];
          let expected = 0;
          const n = domain.tokens.length;
          for (const [q, row] of block.rows.entries()) {
            if (transfer === "encoder" && q !== 0 && q !== n - 1) continue;
            if (transfer === "cross" && q !== n - 1) continue;
            for (const [h, head] of (transfer === "cross"
              ? row.cross
              : row
            ).heads.entries())
              for (const [k, w] of head.weights.entries()) {
                const point =
                  transfer === "self"
                    ? selfArc(h, k, q)
                    : transfer === "encoder"
                      ? encoderArc(h, k, q)
                      : bridgeArc(h, k, w);
                const a = point(0),
                  b = point(1);
                if (transfer === "cross") {
                  close(a.x, h + k);
                  close(b.x, h);
                  close(a.z, -7.1);
                  close(b.z, -2.7);
                } else {
                  close(a.x, h);
                  close(b.x, h);
                  close(a.z, k);
                  close(b.z, q);
                }
                paths.register(transfer, l, h, q, k, w, "#fcb168", point);
                if (q >= step.skip && w > 0) expected++;
                else masked++;
              }
          }
          const count = paths.write({ step, phase: 0.5 }, out);
          assert.equal(count, expected * stepsPerPulse);
          for (let j = 0; j < count; j++) {
            const [x, y, z, id, r, t, w, red, green, blue, h, q, k] =
              out.subarray(stride * j, stride * (j + 1));
            const row = block.rows[q];
            close(
              w,
              (transfer === "cross" ? row.cross : row).heads[h].weights[k],
            );
            assert(
              id === -8 && r > 0 && w > 0 && red > 0 && blue > 0 && green > 0,
            );
            assert(q >= model.reuse || step.source);
            if (transfer === "self") {
              assert(q >= k && (mask === "Causal" || q - k < 4));
              close(z, k * (1 - t) + q * t);
              close(
                y,
                0.62 +
                  rise.getComponent(l) +
                  (k === q ? 0.46 : 1.5 + 0.75 * (q - k)) *
                    Math.sin(Math.PI * t),
              );
            }
            if (j % stepsPerPulse !== 0)
              assert(
                t < out[stride * (j - 1) + 5] && r < out[stride * (j - 1) + 4],
              );
            inspected++;
          }
          for (const phase of [0, 0.01, 0.12, 0.852, 0.96, 0.998, 1]) {
            const m = paths.write({ step, phase }, out);
            assert(
              m <= expected * stepsPerPulse &&
                out.subarray(0, m * stride).every(Number.isFinite),
            );
          }
        }
      }
    }
console.log(
  inspected +
    " beam samples matched, " +
    masked +
    " masked or previously computed edges skipped",
);
