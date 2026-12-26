import { levelRails } from "./contribution.mjs";
import { chamberCells, banks } from "./reactor.mjs";
import * as T from "three";
import { strongest } from "./decoder.mjs";

const v = (...p) => new T.Vector3(...p);
const iron = "#25345c",
  navy = "#101e36",
  silver = "#a4bfe3",
  teal = "#46f7d4";
const paint = banks.map(([, , tint]) => tint);

// A tower is one scalar. Read a single product term across all four banks.
// Heights use independent scales because the ranges vary with the prompt.
export function chamber(
  model,
  l,
  { box, hit, beam, packet, cylinder },
  plaque,
  token,
  index,
  neuron,
) {
  const row = model.layers[l].rows[token];
  const out = Math.max(0, index),
    track = neuron < 0 ? strongest(row, index) : neuron;
  const terminals = [];
  banks.forEach(([, name], bank) => {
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
    plaque(name.toUpperCase(), tone, x, 0.41, 3.184, 1.58, 0.4);
    for (const cell of chamberCells(row, bank, selected)) {
      const { x: a, z, w, d, tip, base, active, strength, caption } = cell;
      const key = bank === 3 ? 32 + d : { neuron: d, index: out };
      const data = { section: "Feed-forward", l, head: 0, token, key, caption };
      cylinder(cell, data);
      if (active) {
        terminals.push(v(a, tip, z));
        box(a, tip + 0.07, z, 0.112, 0.135, 0.125, tone, true);
        hit(a, tip + 0.07, 0.112, 0.135, data, z, 0.125);
        for (const dx of [-1, 1]) {
          const foot = a + dx * (w + 0.017);
          box(foot, base + 0.035, z, 0.042, 0.096, 0.285, tone, true);
        }
      }
      if (active || strength > 0.46)
        packet(
          v(a - w, base, z),
          v(a - w, tip, z),
          tone,
          0.32 + 0.19 * strength,
          d * 0.614,
          0.27,
        );
    }
  });
  for (const rail of levelRails(row, 1.5 * 1.71)) {
    const { channel, neuron, x, y, z, h, sum, side } = rail;
    const tint = side > 0 ? teal : "#ff4777";
    const key = { neuron, index: channel };
    const caption =
      (side > 0 ? "Positive" : "Negative") +
      " · C" +
      (channel + 1) +
      " · " +
      sum.toFixed(4) +
      " · N" +
      (neuron + 1);
    box(x, y, z, 0.116, h, 0.177, iron);
    box(x, y, z, 0.075, h, 0.19, new T.Color(tint).multiplyScalar(0.66), true);
    box(x, y + h * 0.5, z, 0.142, 0.045, 0.211, tint, true);
    hit(
      x,
      y,
      0.143,
      h + 0.05,
      { section: "Feed-forward", l, head: 0, token, key, caption },
      z,
      0.213,
    );
  }
  const level = 3.97;
  // A pair of illuminated service rails ties the lift to the block.
  // Keep them below the deck and away from the active router.
  for (const s of [-1, 1]) {
    const z = 2.56 * s;
    for (let b = 0; b < 4; b++) {
      const x = (b - 1.5) * 0.676;
      const hue = paint[b];
      box(x, -1.16, z, 0.18, 2.36, 0.2, iron);
      box(x, -1.16, z + s * 0.102, 0.033, 2.36, 0.01, hue, true);
      box(x, -0.22, z, 0.31, 0.45, 0.34, navy);
      box(x, -0.439, z, 0.34, 0.046, 0.35, hue, true);
    }
    box(0, -0.016, z, 5.8, 0.14, 0.46, iron);
  }
  // Both input projections meet at the same product, then one weighted term
  // contributes to the sum at the output. Keep leads clear of the other towers.
  const pads = terminals.map((a, d) => {
    const b = v(a.x, level, a.z);
    beam(a, b, 0.029, paint[d]);
    if (d === 0 || d === 1) packet(a, b, paint[d], 0.65, 0);
    else packet(b, a, paint[d], 0.65, -0.65);
    // Touch the junction to inspect the same term even when a shorter
    // cylinder is obscured by a taller one in the row in front.
    const data = {
      section: "Feed-forward",
      l,
      token,
      head: 0,
      key: { neuron: track, index: out },
      caption:
        banks[d][1] +
        " " +
        ((d === 3 ? out : track) + 1) +
        " · " +
        row[banks[d][0]][d === 3 ? out : track].toFixed(4),
    };
    box(b.x, b.y - 0.055, b.z, 0.246, 0.165, 0.221, iron);
    box(b.x, b.y - 0.027, b.z, 0.251, 0.067, 0.226, paint[d], true);
    box(b.x, b.y + 0.062, b.z, 0.117, 0.11, 0.12, "#ecfaff", true);
    hit(b.x, b.y, 0.264, 0.274, data, b.z, 0.24);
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
