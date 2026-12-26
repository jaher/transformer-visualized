import { Vector3, Color, MathUtils } from "three";

// The same curves set the ribbon vertices and their moving highlights.
// Start on the key/value side. The weighted value arrives at its query.
// The short closed path nearly fills the viewport on approach to a
// terminal. Keep an integral number of samples between its extrema.
export const loopSteps = 40;
export function selfArc(x, from, to) {
  const loop = from === to,
    height = loop ? 0.46 : 1.5 + Math.abs(to - from) * 0.75;
  return (t, p = new Vector3()) => {
    const arc = Math.sin(Math.PI * t);
    return p.set(
      x + (loop ? 0.14 * Math.sin(2 * Math.PI * t) : 0.08 * arc),
      0.62 + height * arc,
      from + (to - from) * t,
    );
  };
}
export function encoderArc(x, from, to) {
  const height = 0.71 + 0.57 * Math.abs(to - from);
  return (t, p = new Vector3()) =>
    p.set(
      x + 0.13 * Math.sin(2 * Math.PI * t),
      3.226 + height * Math.sin(Math.PI * t),
      from + (to - from) * t,
    );
}
export function bridgeArc(x, shift, weight) {
  const height = 5.04 + 0.61 * weight;
  return (t, p = new Vector3()) =>
    p.set(
      x + shift * (1 - t),
      4.09 - 3.39 * t + height * Math.sin(t ** 1.7 * Math.PI),
      -7.1 + 4.4 * t,
    );
}

export const stepsPerPulse = 7;
export const stride = 13;
// One active bank at a time. The decoder has at most 4*16*17/2
// unmasked edges. A source bank shows both end queries. The bridge
// represents the final target query and every input position.
export const maxPulses = (4 * 16 * 17) / 2;

export function exchanges(visible, selection, rise) {
  const paths = {
    self: [[], [], []],
    encoder: [[], [], []],
    cross: [[], [], []],
  };
  const cursor = new Vector3();
  const palette = new Map();
  function register(type, l, head, token, key, weight, tint, point) {
    if (!palette.has(tint)) palette.set(tint, new Color(tint));
    paths[type][l].push({
      l,
      head,
      token,
      key,
      weight,
      tint: palette.get(tint),
      point,
    });
  }
  function write(frame, output) {
    const { step, phase } = frame;
    const kind = step.transfer;
    if (!kind) return 0;
    const self = kind === "self";
    const height = self ? rise.getComponent(step.layer) : 0;
    const last = Math.max(1, step.tokens.length - 1);
    let offset = 0;
    for (const edge of paths[kind][step.layer]) {
      const { l, head, token, key, weight, tint, point } = edge;
      if (token < step.skip || weight <= 0) continue;
      if (
        self &&
        (!visible(edge) ||
          (selection.x === l * 4 + head + 1 &&
            selection.z >= 0 &&
            selection.z !== key))
      )
        continue;
      // The timing separates neighboring heads for legibility. Intensity
      // and width encode probability, not the speed of a computation.
      const front = 1.2 * phase - (0.11 * token) / last - 0.03 * head;
      const power = Math.sqrt(weight);
      for (let i = 0; i < stepsPerPulse; i++) {
        const d = i / (stepsPerPulse - 1);
        const time = front - d * 0.105;
        if (time < 0 || time >= 1.042) continue;
        point(Math.min(1, time), cursor);
        const fade =
          MathUtils.smoothstep(time, 0, 0.036) *
          (1 - MathUtils.smoothstep(time, 1, 1.042));
        const energy = (0.11 + 1.56 * power) * fade * (1 - 0.9 * d) ** 2;
        const width = (0.53 + 0.56 * power) * (1 - 0.45 * d);
        output[offset++] = cursor.x;
        output[offset++] = cursor.y + height;
        output[offset++] = cursor.z;
        output[offset++] = -8;
        output[offset++] = width;
        output[offset++] = time;
        output[offset++] = weight;
        output[offset++] = tint.r * energy;
        output[offset++] = tint.g * energy;
        output[offset++] = tint.b * energy;
        output[offset++] = head;
        output[offset++] = token;
        output[offset++] = key;
      }
    }
    if (offset > output.length)
      throw new Error("Attention pulse capacity exceeded");
    return offset / stride;
  }
  return { register, write, pipes: [] };
}
