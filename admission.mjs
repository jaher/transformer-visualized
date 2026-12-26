import { Vector3, Color } from "three";
import { stepsPerPulse, stride } from "./exchange.mjs";
import { nose } from "./cartridge.mjs";
export const level = (d) => 4.79 - d * 0.218;
export const depthAt = (selected, scale) =>
  0.08 + (selected ? 0.36 * scale : 0);
export const lengthAt = (value, scale) =>
  0.072 + ((0.385 * Math.abs(value)) / Math.sqrt(3)) * scale;
export const lookupY = 0.862;
const cursor = new Vector3();
const hot = new Color("#ffda8d"),
  cool = new Color("#77cdf8"),
  rose = new Color("#ff699a");
const fromRow = ({ d }) => (d < 8 ? -1 : 1);

// Read each value across the face, curl onto the shoulder and
// traverse the two edge rails without crossing the word plaque.
export function inject(slot, cell, u, target = new Vector3()) {
  const { p, energy } = cell;
  const top = slot.y0 + 0.756;
  const edge = slot.center + fromRow(cell) * (slot.span * 0.5 - 0.031);
  const at = (amount) =>
    p.z + slot.pitch * 0.49 * (1.54 * energy * amount - 0.77);
  if (u < 0.25) return target.set(nose - 0.012, p.y, at(u * 4));
  if (u < 0.52) {
    const t = (u - 0.25) / 0.27;
    return target.set(
      nose - 0.012,
      p.y + (top - p.y) * t,
      at(1) + (edge - at(1)) * t,
    );
  }
  return target.set(nose - 0.012 + (2.752 * (u - 0.52)) / 0.48, top, edge);
}

// A position packet already contains the sum. RoPE never alters those
// input components. The rotation is applied later to queries and keys.
export function transport(slot, cell, u, target = new Vector3()) {
  inject(slot, cell, 1, target);
  const row = (slot.y0 ? 3.068 : 0) + ((cell.d % 8) - 3.5) * 0.094;
  target.x += (-9.6 - target.x) * u;
  target.y += (row - target.y) * u + 0.29 * Math.sin(Math.PI * u);
  target.z += (slot.center + fromRow(cell) * 0.047 - target.z) * u;
  return target;
}

// Bars are on a separate lift above the token rack, rotated -90°
// about y. In its Position step, trace the two signed addends and sum.
export function admission({ step, phase }, bank, out, lift = 0) {
  const embedding = step.section === "Input";
  if (
    !bank ||
    !!step.source !== !!bank.source ||
    (!embedding && step.section !== "Position")
  )
    return 0;
  const { slots, selection, offsets } = bank;
  const count = slots.length,
    scale = Math.min(1, 6 / count / 0.9);
  const t = slots[selection.t] ? selection.t : count - 1;
  const d = Math.max(0, selection.d);
  let k = 0;
  function glow(i, d, kind, value, tint, u, a, energy, strength, r) {
    out[k++] = cursor.x;
    out[k++] = cursor.y;
    out[k++] = cursor.z;
    out[k++] = -8;
    out[k++] = r * (0.62 + 0.38 * energy) * (1 - 0.39 * a);
    out[k++] = u;
    out[k++] = value;
    const gain = strength * energy * (1 - 0.83 * a) ** 2;
    out[k++] = gain * tint.r;
    out[k++] = gain * tint.g;
    out[k++] = gain * tint.b;
    out[k++] = i;
    out[k++] = d;
    out[k++] = kind;
  }
  const fade = Math.max(0, Math.min(1, phase * 16, (1 - phase) * 16));
  if (lift && !embedding) {
    if (t < step.skip) return 0;
    const terms = [slots[t].cells[d].value, offsets[t][d], step.values[t][d]];
    for (let id = 0; id < 3; id++) {
      const v = terms[id],
        tint =
          v < 0
            ? rose
            : id === 0
              ? slots[t].cells[d].paint
              : id === 1
                ? cool
                : hot;
      const time = id === 2 ? (phase - 0.5) * 2 : phase * 2;
      if (time < 0 || time >= 1 || v === 0) continue;
      for (let j = 0; j < stepsPerPulse; j++) {
        const a = j / (stepsPerPulse - 1),
          u = time - a * 0.38;
        if (u < 0) break;
        cursor.set(
          -13 - 1.812 * lift,
          lookupY + 0.219 * lift,
          ((id - 1) * 2.064 + v * 0.288 * u) * lift,
        );
        glow(
          t,
          d,
          10 + id,
          v,
          tint,
          u,
          a,
          Math.sqrt(Math.tanh(Math.abs(v))),
          Math.min(1, time * 10, (1 - time) * 10) * 1.37,
          0.58,
        );
      }
    }
  } else {
    for (let i = step.skip; i < count; i++) {
      const slot = slots[i];
      for (const c of slot.cells) {
        const v = step.values[i][c.d];
        if (!v) continue;
        const energy = Math.sqrt(Math.tanh(Math.abs(v)));
        const tint = embedding ? c.paint : v < 0 ? rose : cool;
        const stagger = (c.d % 8) * 0.011;
        const front = 1.077 * phase - stagger;
        if (front < 0 || front >= 1) continue;
        const focus = lift && t === i && d === c.d;
        const power =
          Math.min(fade, front * 17, (1 - front) * 17) *
          (focus ? 2.18 : lift ? 0.8 : embedding ? 0.636 : 0.443);
        for (let j = 0; j < stepsPerPulse; j++) {
          const a = j / (stepsPerPulse - 1),
            u = front - 0.094 * a;
          if (u < 0) break;
          if (lift) {
            const depth =
              depthAt(i === t, scale) + 0.029 + lengthAt(v, scale) + 0.038;
            const sign = v < 0 ? -1 : 1;
            cursor.set(
              -13 - lift * depth,
              lookupY + level(c.d) * lift,
              lift *
                (slot.center +
                  0.89 * Math.min(0.94, 6 / count) * 0.352 * u * sign),
            );
          } else if (embedding) inject(slot, c, u, cursor);
          else transport(slot, c, u, cursor);
          glow(
            i,
            c.d,
            embedding ? 8 : 9,
            v,
            tint,
            u,
            a,
            energy,
            power,
            focus ? 0.571 : 0.388,
          );
        }
      }
    }
  }
  if (k > out.length) throw new Error("Embedding pulse capacity exceeded");
  return k / stride;
}
