import { Vector3, Color } from "three";
import { gateBase } from "./norm-view.mjs";
import { gateResult, gateX } from "./normalization.mjs";
import { stride, stepsPerPulse } from "./exchange.mjs";

const violet = new Color("#ca98ff"),
  mint = new Color("#6cffe1");
const v = (...c) => new Vector3(...c);
const point = v();
// Read the very same four corners and normalized lengths as the material.
// The front, roof and back express a common input/output pair in local axes.
export function stripTrack(lamp, normal) {
  const { center, vertices, values, before, after, key } = lamp;
  const half = vertices[1].clone().sub(vertices[0]).multiplyScalar(0.21);
  const vertical = vertices[3].clone().sub(vertices[0]).multiplyScalar(0.3975);
  const a = center.clone().sub(half).addScaledVector(normal, 0.009);
  const b = a.clone().addScaledVector(vertical, values[0][2]);
  const c = center.clone().add(half).addScaledVector(normal, 0.009);
  const d = c.clone().addScaledVector(vertical, values[0][3] - 12);
  return {
    a,
    b,
    c,
    d,
    before,
    after,
    channel: key.channel,
    arch: normal.clone().multiplyScalar(0.088),
  };
}

export function raisedGate(model, layer, token, where) {
  const { input, stat, site } = gateResult(model, layer, token, where);
  const scale =
    1.44 / Math.max(1, ...input.map(Math.abs), ...stat.output.map(Math.abs));
  const tracks = input.map((before, channel) => {
    const z = (channel - 7.5) * 0.403,
      after = stat.output[channel];
    const a = v(-0.24, 1.87, z - 0.077),
      b = v(-0.24, 1.87 + before * scale, z - 0.077);
    const c = v(-0.24, 1.87, z + 0.077),
      d = v(-0.24, 1.87 + after * scale, z + 0.077);
    return { a, b, c, d, before, after, channel, arch: v(-0.38, 0, 0) };
  });
  return {
    layer,
    token,
    site,
    tracks,
    origin: v(gateX(layer), gateBase, 0),
    scale,
  };
}

// The light travels from the input baseline to its tip, arcs to the
// output baseline and then climbs or descends the signed output bar.
// Only its spatial coordinates interpolate. The carried value switches
// from the actual input to the actual normalized result halfway across.
export function gatePoint({ a, b, c, d, arch }, u, out = v()) {
  if (u <= 0.28) return out.lerpVectors(a, b, u / 0.28);
  if (u >= 0.72) return out.lerpVectors(c, d, (u - 0.72) / 0.28);
  const t = (u - 0.28) / 0.44;
  return out.lerpVectors(b, c, t).addScaledVector(arch, 4 * t * (1 - t));
}

export function normalizePulse({ step, phase }, layers, face, lift, out) {
  if (step.section !== "Normalization" || phase <= 0 || phase >= 1) return 0;
  const detail =
    lift > 0 &&
    !step.source &&
    face &&
    face.layer === step.layer &&
    face.site === step.site;
  const tracks = detail ? face.tracks : layers[step.layer][step.site];
  const token = detail ? face.token : step.tokens.length - 1;
  if (!tracks || token < step.skip) return 0;
  let k = 0;
  for (const track of tracks) {
    const i = track.channel;
    const front = phase * 1.06 - 0.004 * i;
    if (front <= 0 || front >= 1) continue;
    const fade =
      Math.min(1, front * 16, (1 - front) * 17) * (detail ? lift : 0.744);
    for (let j = 0; j < stepsPerPulse; j++) {
      const t = j / (stepsPerPulse - 1);
      const u = front - t * 0.094;
      if (u < 0) break;
      const input = u < 0.5;
      gatePoint(track, u, point);
      if (detail) point.multiplyScalar(lift).add(face.origin);
      const tint = input ? violet : mint;
      const raw = input ? track.before : track.after;
      const energy =
        fade * (0.63 + 0.72 * Math.min(1, Math.abs(raw))) * (1 - 0.87 * t) ** 2;
      out[k++] = point.x;
      out[k++] = point.y;
      out[k++] = point.z;
      out[k++] = -8;
      out[k++] = (detail ? 0.54 : 0.136) * (1 - 0.4 * t);
      out[k++] = u;
      out[k++] = raw;
      out[k++] = tint.r * energy;
      out[k++] = tint.g * energy;
      out[k++] = tint.b * energy;
      out[k++] = token;
      out[k++] = i;
      out[k++] = input ? 21 : 22;
    }
  }
  if (k > out.length) throw new Error("Normalization pulse capacity exceeded");
  return k / stride;
}
