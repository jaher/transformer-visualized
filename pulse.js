import { normalizePulse } from "./norm-motion.mjs";
import { sweep } from "./sweep.mjs";
import { refill } from "./refill.mjs";
import { winding } from "./rotation.mjs";
import { admission } from "./admission.mjs";
import { arrive } from "./arrival.mjs";
import { charge } from "./gating.mjs";
import * as T from "three";
import { stride, maxPulses, stepsPerPulse } from "./exchange.mjs";
// Reuse one allocation and the existing depth-tested glow shader. No
// uploads or extra calls outside active transfers.
export function pulseLayer(scene, material) {
  const a = new Float32Array(stride * maxPulses * stepsPerPulse);
  const data = new T.InterleavedBuffer(a, stride).setUsage(T.StreamDrawUsage);
  const geometry = new T.BufferGeometry();
  for (const [name, count, start] of [
    ["position", 3, 0],
    ["path", 4, 3],
    ["tint", 3, 7],
    ["edge", 3, 10],
  ])
    geometry.setAttribute(
      name,
      new T.InterleavedBufferAttribute(data, count, start),
    );
  const pulses = new T.Points(geometry, material);
  pulses.frustumCulled = false;
  pulses.visible = false;
  scene.add(pulses);
  return (trace, bank, focus) => {
    let n = 0;
    if (trace) {
      const { section, transfer } = trace.step;
      const wheel = transfer === "self" && focus.z === 14 ? bank.score() : null;
      if (wheel && wheel.row.layer === trace.step.layer)
        n = sweep(trace, wheel, a, focus.y);
      else if (transfer) n = bank.write(trace, a);
      else if (trace.step.memory) n = refill(trace, bank.source, a);
      else if (section === "Normalization")
        n = normalizePulse(
          trace,
          (trace.step.source ? bank.source : bank).gauges,
          bank.raisedGate(),
          focus.z === 3 ? focus.y : 0,
          a,
        );
      else if (section === "Output")
        n = arrive(trace, bank.readout, a, focus.z === 13 ? focus.y : 0);
      else if (section === "Input" || section === "Position")
        n = trace.step.source
          ? admission(trace, bank.source, a)
          : admission(trace, bank.entry, a, focus.z === 1 ? focus.y : 0);
      else n = charge(trace, bank.pipes, a, bank.sourcePipes);
      if (section === "KV cache" || (section === "Position" && focus.z !== 1)) {
        n = winding(trace, bank.entry, a, n, focus.z === 2 ? focus.y : 0);
      }
    } else if (focus.z === 14) {
      const wheel = bank.score();
      if (wheel?.preview > 0)
        n = sweep(
          {
            step: { layer: wheel.row.layer, transfer: "self", skip: 0 },
            phase: wheel.preview,
          },
          wheel,
          a,
          focus.y,
        );
    }
    pulses.visible = n > 0;
    if (!n) return;
    geometry.setDrawRange(0, n);
    data.clearUpdateRanges();
    data.addUpdateRange(0, n * stride);
    data.needsUpdate = true;
  };
}
