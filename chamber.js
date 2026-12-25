import * as T from "three";
import { strongest } from "./decoder.mjs";

const v = (...p) => new T.Vector3(...p);
const iron = "#25345c",
  navy = "#101e36",
  silver = "#a4bfe3",
  teal = "#46f7d4",
  hot = "#ff5b99";
const ordered = ["Gate", "Up", "SiLU × Up", "Down"];
const paint = ["#55c8ff", "#be8aff", "#58f6d4", "#ffad6b"];

// A tower is one scalar. Read a single product term across all four banks.
// Heights use independent scales because the ranges vary with the prompt.
export function chamber(
  model,
  l,
  { box, hit, beam, packet },
  plaque,
  token,
  index,
  neuron,
) {
  const row = model.layers[l].rows[token];
  const out = Math.max(0, index),
    track = neuron < 0 ? strongest(row, index) : neuron;
  const terminals = [];
  [row.gate, row.up, row.product, row.down].forEach((values, bank) => {
    const x = (bank - 1.5) * 1.71,
      tone = paint[bank],
      selected = bank === 3 ? out : track;
    box(x, 0.21, 0, 1.57, 0.44, 6.25, iron);
    box(x, 0.38, 0, 1.47, 0.22, 6.15, navy);
    box(x, 0.052, 0, 1.5, 0.04, 6.3, tone, true);
    for (const side of [-1, 1]) {
      const sx = x + side * 0.713;
      box(sx, 0.45, 0, 0.09, 0.22, 6.08, iron);
      box(sx, 0.564, 0, 0.024, 0.014, 6.06, tone, true);
      for (let j = 0; j < 16; j++)
        box(
          sx,
          0.565,
          (j - 7.5) * 0.35,
          0.084,
          0.02,
          0.024,
          j % 4 ? tone : silver,
          true,
        );
    }
    box(x, 0.39, 3.109, 1.62, 0.63, 0.144, iron);
    plaque(ordered[bank].toUpperCase(), tone, x, 0.41, 3.184, 1.58, 0.4);
    const limit = Math.max(0.00001, ...values.map(Math.abs));
    values.forEach((value, d) => {
      const a = bank === 3 ? x : x + (d < 16 ? -0.314 : 0.314),
        z = ((d % 16) - 7.5) * 0.35;
      const magnitude = Math.abs(value) / limit,
        h = 0.32 + 2.44 * magnitude,
        y = 0.52 + h * 0.5;
      const w = bank === 3 ? 0.88 : 0.44,
        picked = selected === d;
      const c = new T.Color(tone).multiplyScalar(
        picked ? 1.05 : 0.35 + 0.38 * magnitude,
      );
      box(
        a,
        0.53,
        z,
        w + 0.052,
        0.091,
        0.298,
        value < 0 ? hot : iron,
        value < 0,
      );
      box(a, y, z, w, h, 0.274, navy);
      box(a, y, z, w - 0.056, h + 0.016, 0.241, iron);
      box(
        a,
        0.52 + h,
        z,
        w + 0.012,
        0.067,
        0.294,
        picked ? "#ffffff" : c,
        true,
      );
      box(a - w / 2 - 0.002, y, z, 0.011, h, 0.056, c, true);
      box(a, y, z + 0.138, picked ? w * 0.74 : w * 0.18, h, 0.018, c, true);
      if (picked) {
        const roof = v(a, 0.565 + h, z);
        terminals.push(roof);
        box(a, y, z, w + 0.025, h, 0.228, tone, true);
        box(a, 0.62 + h, z, w * 0.42, 0.092, 0.165, tone, true);
      }
      if (picked || magnitude > 0.37)
        packet(
          v(a - w / 2 - 0.02, 0.51, z),
          v(a - w / 2 - 0.02, 0.5 + h, z),
          tone,
          0.32 + 0.19 * magnitude,
          d * 0.614,
          0.27,
        );
      hit(
        a,
        y,
        w + 0.043,
        h + 0.13,
        {
          section: "Feed-forward",
          l,
          head: 0,
          token,
          key: bank === 3 ? 32 + d : d,
          caption: ordered[bank] + " " + (d + 1) + " · " + value.toFixed(4),
        },
        z,
        0.31,
      );
    });
  });
  const level = 3.97;
  // Both input projections meet at the same product, then one weighted term
  // contributes to the sum at the output. Keep leads clear of the other towers.
  const pads = terminals.map((a, d) => {
    const b = v(a.x, level, a.z);
    beam(a, b, 0.029, paint[d]);
    if (d === 0 || d === 1) packet(a, b, paint[d], 0.65, 0);
    else packet(b, a, paint[d], 0.65, -0.65);
    box(b.x, b.y, b.z, 0.155, 0.155, 0.155, paint[d], true);
    return b;
  });
  const couple = (a, b, col, h) => {
    packet(a, b, col, 0.6, -0.34, 0.5, h);
    const path = new T.QuadraticBezierCurve3(
      a,
      a
        .clone()
        .lerp(b, 0.5)
        .add(v(0, h, 0)),
      b,
    );
    let last = a;
    for (let j = 1; j <= 20; j++) {
      const next = path.getPoint(j / 20);
      beam(last, next, 0.028, col);
      last = next;
    }
  };
  couple(pads[0], pads[2], paint[0], 1.55);
  couple(pads[1], pads[2], paint[1], 0.47);
  couple(pads[2], pads[3], paint[3], 1.12);
  if (row.routing.length > 1) {
    const y = 4.48;
    row.routing.forEach((prob, j) => {
      const x = (j - 1.5) * 1.72,
        z = -3.16,
        active = row.expert === j;
      const text = "E" + (j + 1) + " " + (prob * 100).toFixed(1) + "%",
        c = active ? teal : silver;
      box(x, 2.36, z, 0.056, 4.04, 0.07, iron);
      box(x, y, z, 1.61, 1.25, 0.34, navy);
      box(x, y - 0.42, z + 0.18, 1.45, 0.123, 0.06, iron);
      box(
        x - (1.45 * (1 - prob)) / 2,
        y - 0.42,
        z + 0.22,
        prob * 1.45,
        0.12,
        0.04,
        c,
        true,
      );
      box(x, y + 0.573, z, 1.61, 0.044, 0.41, active ? teal : iron, active);
      plaque(text, c, x, y + 0.11, z + 0.178, 1.52, 0.41);
      if (active) {
        const router = v(x, y - 0.46, z + 0.17);
        for (const to of [pads[0], pads[1]]) {
          beam(router, to, 0.021, teal);
          packet(router, to, teal, 0.62);
        }
      }
      hit(
        x,
        y,
        1.6,
        1.24,
        {
          section: "Feed-forward",
          l,
          token,
          head: 0,
          caption:
            "Expert " +
            (j + 1) +
            (active ? " · routed" : "") +
            " · " +
            (prob * 100).toFixed(2) +
            "%",
        },
        z,
        0.42,
      );
    });
  }
}
