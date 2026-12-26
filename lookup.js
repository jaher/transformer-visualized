import { level, depthAt, lengthAt } from "./admission.mjs";
import { Color, Vector3 } from "three";
const V = (...args) => new Vector3(...args);
const blue = "#71beff",
  mint = "#56f5d6",
  rose = "#ff87b2",
  gold = "#ffd591",
  dark = "#0a1931",
  steel = "#263d5a",
  trim = "#577399",
  ivory = "#ecffff";
const ink = (color, brightness) => new Color(color).multiplyScalar(brightness);
export function lookup(
  model,
  _layer,
  { box, hit, packet, strand },
  plaque,
  chosen,
  d,
) {
  // Each column sits over its token's lane. Heights run down from channel
  // one, with one magnitude scale across all tokens in a prompt.
  const { tokens, embeddings, offsets, input } = model;
  const n = tokens.length,
    pitch = Math.min(0.94, 6 / n),
    width = pitch * 0.89;
  // Keep the projection of one contact inside its lane at dense pitches.
  const scale = Math.min(1, pitch / 0.9);
  const span = n * pitch;
  const pos = (i) => (i - (n - 1) / 2) * pitch;
  const y = level;
  const active = d >= 0 ? d : 0;
  const a = embeddings[chosen][active],
    b = offsets[chosen][active],
    c = input[chosen][active];
  const name = (i) => Array.from(tokens[i]).slice(0, 13).join("");
  const target = (token, key) => ({
    l: 0,
    head: 0,
    section: "Input",
    token,
    key,
    caption:
      "E" +
      (token + 1) +
      " · C" +
      (key + 1) +
      " · " +
      tokens[token] +
      " · " +
      embeddings[token][key].toFixed(5),
  });
  const left = -span * 0.5;
  box(0, 0.02, 0.06, Math.max(2.85, span + 0.64), 0.214, 1.78, dark);
  for (let i = 0; i < n; i++) {
    const x = pos(i),
      selected = chosen === i;
    const baseColor = selected ? mint : blue;
    const depth = depthAt(selected, scale);
    const tone = selected ? 1 : 0.59;
    box(x, 2.61, depth - 0.24, width, 5.07, 0.41, steel);
    box(x, 3.1, depth - 0.012, width * 0.94, 3.71, 0.083, dark);
    box(x, 1.05, depth - 0.125, width + 0.02, 0.325, 0.66, steel);
    box(x, 0.35, depth - 0.19, width + 0.02, 0.33, 0.51, steel);
    box(x, 1.04, depth + 0.212, width * 0.77, 0.047, 0.043, baseColor, true);
    packet(
      V(x, 0.05, depth + 0.098),
      V(x, 1.04, depth + 0.098),
      baseColor,
      0.58,
      0.22 * i,
      0.51,
    );
    for (const side of [-1, 1]) {
      box(
        x + side * width * 0.464,
        3.08,
        depth + 0.024,
        0.026,
        3.76,
        0.092,
        trim,
      );
      box(
        x + side * width * 0.464,
        3.08,
        depth + 0.084,
        0.015,
        3.72,
        0.028,
        ink(baseColor, tone * 0.37),
        true,
      );
    }
    box(
      x,
      5.183,
      depth - 0.02,
      width + 0.043,
      0.404,
      0.68,
      selected ? trim : steel,
    );
    box(
      x,
      5.395,
      depth - 0.018,
      width * 0.87,
      0.02,
      0.55,
      ink(baseColor, tone),
      true,
    );
    const title = pitch < 0.61 ? String(i + 1).padStart(2, "0") : name(i);
    plaque(
      title,
      selected ? mint : ivory,
      x,
      5.181,
      depth + 0.327,
      width * 0.99,
      0.267,
    );
    hit(x, 5.182, width, 0.42, target(i, active), depth, 0.674);
    for (let j = 0; j < 16; j++) {
      const value = embeddings[i][j],
        t = Math.abs(value) / Math.sqrt(3);
      const locked = active === j && selected;
      const shade = value < 0 ? rose : mint;
      const length = lengthAt(value, scale),
        h = locked ? 0.168 : 0.133;
      const port = depth + 0.029 + length;
      const mid = y(j);
      box(
        x,
        mid,
        depth + 0.029 + length * 0.5,
        width * 0.786,
        h,
        length,
        locked ? trim : steel,
      );
      box(
        x,
        mid,
        port + 0.007,
        width * 0.783,
        h * 0.85,
        0.028,
        ink(shade, tone * (0.058 + 0.42 * t)),
        true,
      );
      box(
        x + width * 0.185 * Math.sign(value),
        mid,
        port + 0.023,
        width * 0.312,
        h * 0.4,
        0.012,
        locked ? ivory : ink(shade, tone * (0.38 + 0.58 * t)),
        true,
      );
      hit(
        x,
        mid,
        width * 0.96,
        0.218,
        target(i, j),
        depth + 0.029 + length * 0.5,
        length + 0.03,
      );
      if (locked) {
        for (const sign of [-1, 1])
          box(
            x,
            mid + sign * 0.098,
            port,
            width * 0.89,
            0.021,
            0.054,
            gold,
            true,
          );
        const out = V(x, mid, port + 0.03);
        const midline = V(x + width * 0.483, mid, 1.37);
        strand(
          [
            out,
            midline,
            V(x + width * 0.483, 1.061, 1.37),
            V(-2.04, 0.91, 1.37),
            V(-2.04, 0.66, 1.39),
          ],
          0.02,
          gold,
          0.68,
        );
      }
    }
  }
  for (let j = 0; j < 16; j++) {
    const base = left - 0.201;
    box(base, y(j), 0.134, 0.333, 0.196, 0.447, dark);
    plaque(
      String(j + 1).padStart(2, "0"),
      j === active ? gold : blue,
      base,
      y(j),
      0.362,
      0.286,
      0.183,
    );
    hit(base, y(j), 0.324, 0.216, target(chosen, j), 0.134, 0.448);
  }
  box(0, 0.416, 1.41, 6.31, 0.66, 0.473, dark);
  box(0, 0.07, 1.45, 6.35, 0.039, 0.416, trim);
  for (const [i, [title, value, color]] of [
    ["E", a, mint],
    ["P", b, blue],
    ["IN", c, gold],
  ].entries()) {
    const x = (i - 1) * 2.064;
    box(x, 0.434, 1.65, 1.82, 0.56, 0.18, steel);
    plaque(title + " " + value.toFixed(4), color, x, 0.458, 1.746, 1.71, 0.339);
    box(x, 0.219, 1.75, 1.76, 0.048, 0.03, dark);
    const amount = value * 0.288;
    if (Math.abs(amount) > 0.00001)
      box(
        x + amount * 0.5,
        0.219,
        1.782,
        Math.abs(amount),
        0.037,
        0.021,
        value < 0 ? rose : color,
        true,
      );
    box(x, 0.219, 1.798, 0.018, 0.081, 0.016, ivory, true);
    hit(x, 0.43, 1.85, 0.53, target(chosen, active), 1.662, 0.237);
  }
  for (const s of [-1, 1]) {
    const x = s * 1.036;
    box(x, 0.435, 1.716, 0.151, 0.031, 0.031, ivory, true);
    if (s === -1) box(x, 0.435, 1.716, 0.029, 0.146, 0.031, ivory, true);
    else box(x, 0.357, 1.716, 0.151, 0.031, 0.031, ivory, true);
  }
  box(0, 0.91, 1.57, 2, 0.26, 0.169, steel);
  plaque(
    "C" + (active + 1) + " / " + name(chosen),
    ivory,
    0,
    0.909,
    1.667,
    1.92,
    0.217,
  );
}
