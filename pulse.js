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
  return (trace, bank, lift) => {
    const n = trace?.step.transfer
      ? bank.write(trace, a)
      : trace?.step.section === "Output"
        ? arrive(trace, bank.readout, a, lift)
        : trace
          ? charge(trace, bank.pipes, a)
          : 0;
    pulses.visible = n > 0;
    if (!n) return;
    geometry.setDrawRange(0, n);
    data.clearUpdateRanges();
    data.addUpdateRange(0, n * stride);
    data.needsUpdate = true;
  };
}
