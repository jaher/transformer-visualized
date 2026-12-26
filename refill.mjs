import { Vector3 } from "three";
import { centerX, span, shelf, roof } from "./bookshelf.mjs";
import { stride, stepsPerPulse } from "./exchange.mjs";
const marker = new Vector3();
const lerp = (from, to, u) => from + (to - from) * u;
export const railX = centerX - span - 0.031;
// The two faces mirror one value. Read the exact length of each LED,
// then carry the value up its wall. Join the paths on the roof contact.
// The lift runs in the 0.059-unit gap even at 16 source positions.
export function deposit(row, c, sign, u, out = new Vector3()) {
  const h = shelf(c.d);
  const width = row.depth * 0.5 + 0.012;
  const z = row.z + sign * width;
  const start = centerX - sign * 0.71 * 0.77;
  const end = start + sign * 0.71 * 1.54 * c.energy;
  if (u < 0.2) {
    const a = u / 0.2;
    return out.set(railX, lerp(3.068, h, a), lerp(row.z, z, a));
  }
  if (u < 0.34) return out.set(lerp(railX, start, (u - 0.2) / 0.14), h, z);
  if (u < 0.56) return out.set(lerp(start, end, (u - 0.34) / 0.22), h, z);
  if (u < 0.85) {
    const a = (u - 0.56) / 0.29;
    return out.set(lerp(end, c.p.x, a), lerp(h, roof + 0.025, a), z);
  }
  return out.set(c.p.x, roof + 0.025, lerp(z, c.p.z, (u - 0.85) / 0.15));
}
export function refill({ step, phase }, bank, out) {
  if (!step.source || !step.memory || phase <= 0 || phase >= 1) return 0;
  const rows = bank.storage;
  let k = 0;
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    for (const c of row.cells) {
      const value = step.values[i][c.d];
      if (!value) continue;
      const front = phase * 1.063 - (c.d % 4) * 0.021;
      if (front <= 0 || front >= 1) continue;
      const strength =
        Math.min(1, front * 14, (1 - front) * 14) * Math.sqrt(c.energy);
      for (let sign = -1; sign <= 1; sign += 2) {
        for (let j = 0; j < stepsPerPulse; j++) {
          const a = j / (stepsPerPulse - 1),
            u = front - 0.07 * a;
          if (u < 0) break;
          deposit(row, c, sign, u, marker);
          const gain = strength * (1 - 0.85 * a) ** 2 * (u < 0.2 ? 0.42 : 0.85);
          out[k++] = marker.x;
          out[k++] = marker.y;
          out[k++] = marker.z;
          out[k++] = -8;
          out[k++] = (0.24 + 0.168 * Math.sqrt(c.energy)) * (1 - 0.5 * a);
          out[k++] = u;
          out[k++] = value;
          out[k++] = gain * c.tint.r;
          out[k++] = gain * c.tint.g;
          out[k++] = gain * c.tint.b;
          out[k++] = i;
          out[k++] = c.d;
          out[k++] = sign < 0 ? 15 : 16;
        }
      }
    }
  }
  if (k > out.length) throw new Error("Source memory pulse capacity exceeded");
  return k / stride;
}
