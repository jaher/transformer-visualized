// The lifted dial geometry and the pulse tips share one layout so they
// stay registered when the token count changes or the deck is rising.
import { Color } from "three";
import { phaseRadius, axle, pairs } from "./position.mjs";
import { stepsPerPulse, stride } from "./exchange.mjs";
export const dialX = -10.75,
  dialY = 2.99;
const mint = new Color("#54ffd8"),
  violet = new Color("#d09bff"),
  rose = new Color("#ff699a");
const silver = new Color("#8cdfff");
export function positionDial(n, i) {
  const cols = n > 6 ? Math.ceil(n / 2) : n;
  const pitch = Math.min(2.01, 6.96 / cols),
    r = pitch * 0.44;
  const row = Math.floor(i / cols);
  const x = pitch * ((i % cols) - (Math.min(cols, n - row * cols) - 1) / 2);
  const y = 0.51 + r + row * (pitch + 0.28);
  return { x, y, r, pitch };
}
export const dialArm = (r, b) => r * (b ? 0.39 : 0.71);
export const spoke = (r, value) => r * (0.43 + 0.25 * value);

// A RoPE sweep starts with projection and reaches the fixed hand as its
// row is deposited in KV. It illustrates the rotation angle, never an API
// that mutates embeddings. Sine and cosine enter one step earlier, at input.
export function winding({ step, phase }, bank, out, n = 0, lift = 0) {
  const { slots, offsets, position } = bank;
  const m = pairs(position);
  const polar = position === "RoPE";
  if (
    step.source ||
    !m ||
    phase <= 0 ||
    phase >= 1 ||
    step.section !== (polar ? "KV cache" : "Position")
  )
    return n;
  const count = slots.length;
  let k = n * stride;
  const face = lift > 0;
  for (let i = step.skip; i < count; i++) {
    const end = polar ? (i + 1 - step.skip) / (count - step.skip) : 1;
    const t = Math.min(1, phase / end);
    const fade = Math.max(
      0,
      Math.min(1, t * 10, (1 - phase) * 10, 1 - (phase - end) * 10),
    );
    if (!fade) continue;
    const d = face ? positionDial(count, i) : null;
    const spokes = !polar && face;
    for (let j = 0; j < (spokes ? 16 : m); j++) {
      const value = spokes ? offsets[i][j] : i / 10000 ** (j / m);
      const angle = spokes ? (j * Math.PI) / 8 : value;
      const tint = spokes
        ? value < 0
          ? rose
          : mint
        : polar
          ? j
            ? violet
            : mint
          : silver;
      const spread = spokes ? 0.38 : Math.min(0.31, 1.32 / (0.2 + angle));
      for (let h = 0; h < stepsPerPulse; h++) {
        const tail = h / (stepsPerPulse - 1);
        const u = t - tail * spread;
        if (u < 0) break;
        const theta = spokes ? angle : u * angle;
        const r = face
          ? polar
            ? dialArm(d.r, j)
            : spoke(d.r, value) * u
          : phaseRadius(j, m);
        const dx = r * Math.cos(theta),
          dy = r * Math.sin(theta);
        if (face) {
          out[k++] = dialX - (polar ? 0.193 + j * 0.04 : 0.182) * lift;
          out[k++] = dialY + (d.y + dy) * lift;
          out[k++] = (d.x + dx) * lift;
        } else {
          out[k++] = axle.x + dx;
          out[k++] = axle.y + dy;
          out[k++] = slots[i].center;
        }
        const radius = polar ? 0.56 : spokes ? 0.29 : 0.25;
        const power =
          fade *
          (1 - 0.91 * tail) ** 2 *
          (polar ? 1.24 : 0.57) *
          (face ? lift : 1);
        out[k++] = -8;
        out[k++] = radius * (1 - 0.42 * tail);
        out[k++] = u;
        out[k++] = value;
        out[k++] = tint.r * power;
        out[k++] = tint.g * power;
        out[k++] = tint.b * power;
        out[k++] = i;
        out[k++] = j;
        out[k++] = polar ? 13 : spokes ? 15 : 14;
      }
    }
  }
  if (k > out.length) throw new Error("Position pulse capacity exceeded");
  return k / stride;
}
