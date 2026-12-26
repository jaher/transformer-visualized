import { contact } from "./sweep.mjs";
import { Color, Plane, Vector3 } from "three";
import {
  twoPi,
  rotor,
  polar,
  bladeAt,
  ringFront,
  bladeFront,
} from "./rotor.mjs";
const gold = "#ffd890",
  rose = "#ff668e",
  dark = "#101d36",
  metal = "#324964",
  silver = "#96accc",
  ink = "#060f20";
const headColors = ["#4df0db", "#74caff", "#c797ff", "#ff82bc"];
const shade = (c, n) => new Color(c).multiplyScalar(n);
const percent = (p) => (100 * p).toFixed(p > 0.99999 ? 0 : 2) + "%";
export function scoreDeck(model, l, tools, plaque, selection) {
  const h = Math.floor((selection.x - 1) / 4) === l ? (selection.x - 1) % 4 : 0;
  const wheel = rotor(model, l, h, selection.y, selection.z);
  const { blades, selected, row, width, expWidth } = wheel,
    chosen = blades[selected];
  const tone = headColors[h];
  const { dial, ring, box, beam } = tools;
  const arc = (r, width, z, c, a, b, lit = true) => {
    if (b - a > 1e-9) ring(0, 0, z, r, width, c, lit, a, b);
  };
  const bezel = (r, z, depth, color) => dial(0, 0, z, r, depth, color);
  // Staggered solid rims, radial fins and a raised bearing. The key
  // labels face the viewer and stay upright around the circumference.
  bezel(3.57, -0.27, 0.39, metal);
  bezel(3.585, -0.048, 0.117, dark);
  bezel(3.542, 0.07, 0.108, metal);
  bezel(3.49, 0.147, 0.102, ink);
  for (const [r, z, width, c] of [
    [3.548, -0.465, 0.022, tone],
    [3.56, 0.017, 0.012, gold],
    [3.495, 0.134, 0.028, tone],
    [3.453, 0.203, 0.029, metal],
    [2.976, 0.21, 0.021, silver],
    [2.417, 0.215, 0.018, metal],
    [1.834, 0.222, 0.012, tone],
  ])
    ring(0, 0, z, r, width, c, true);
  const fins = 96;
  for (let i = 0; i < fins; i++) {
    const a = (i * twoPi) / fins;
    const p = polar(3.575, a, -0.142);
    box(p.x, p.y, p.z, 0.125, 0.115, 0.46, i % 8 ? metal : silver, false, a);
    const k = polar(3.593, a, 0.101);
    box(
      k.x,
      k.y,
      k.z,
      0.071,
      0.056,
      0.026,
      i % 8 ? shade(tone, 0.26) : tone,
      true,
      a,
    );
  }
  bezel(1.812, 0.236, 0.203, dark);
  bezel(1.758, 0.374, 0.127, metal);
  bezel(1.301, 0.447, 0.232, ink);
  bezel(1.192, 0.581, 0.084, dark);
  ring(0, 0, 0.567, 1.258, 0.031, tone, true);
  ring(0, 0, 0.63, 1.143, 0.016, metal, true);
  // Read the fine ticks as fractions of a turn. Keep them off the
  // arc itself so a very small probability still has its own color.
  for (let i = 0; i < 100; i++) {
    const a = (twoPi * i) / 100;
    const p = polar(1.781, a, 0.436);
    box(
      p.x,
      p.y,
      p.z,
      i % 5 === 0 ? 0.081 : 0.036,
      0.013,
      0.016,
      i % 5 === 0 ? silver : metal,
      true,
      a,
    );
  }
  // The four output contacts follow the signed weighted mixture.
  row.value.forEach((value, d) => {
    const p = polar(1.275, contact(d), 0.576);
    box(p.x, p.y, p.z, 0.144, 0.181, 0.057, metal, false, contact(d));
    box(
      p.x,
      p.y,
      0.613,
      0.08,
      0.113,
      0.033,
      shade(
        value < 0 ? rose : "#72fadb",
        0.31 + 0.94 * Math.tanh(Math.abs(value)),
      ),
      true,
      contact(d),
    );
  });
  for (const b of blades) {
    const active = selected === b.k;
    const color = b.mask ? rose : active ? gold : tone;
    const a = b.u,
      lo = a - width * 0.5,
      hi = a + width * 0.5;
    arc(3.418, 1.516, 0.219, active ? metal : dark, lo, hi, false);
    arc(3.379, 0.044, 0.249, shade(color, active ? 1 : 0.38), lo, hi);
    arc(3.028, 0.024, 0.249, shade(color, active ? 0.9 : 0.26), lo, hi);
    for (const p of [lo, hi]) {
      beam(
        polar(1.906, p, 0.232),
        polar(3.42, p, 0.232),
        0.024,
        active ? gold : metal,
        active,
      );
    }
    const label = polar(3.205, a, 0.271);
    plaque(
      "K" + (b.k + 1),
      active ? gold : b.mask ? rose : "#eefbff",
      label.x,
      label.y,
      label.z,
      0.742,
      0.288,
    );
    const x = b.expStart;
    arc(2.272, 0.222, 0.257, ink, x, x + expWidth);
    arc(2.246, 0.163, 0.269, shade(color, 0.14), x, x + expWidth);
    arc(2.246, 0.163, 0.276, color, x, b.expEnd);
    if (b.mask) {
      const v = polar(2.17, a, 0.289);
      for (const turn of [-0.76, 0.76])
        box(v.x, v.y, v.z, 0.37, 0.052, 0.048, rose, true, a + turn);
    }
    for (const p of b.products) {
      const i = polar(2.682, p.a, 0.258);
      const tint = p.v < 0 ? rose : "#72fadb";
      box(i.x, i.y, 0.257, 0.437, 0.179, 0.058, metal, false, p.a);
      box(
        i.x,
        i.y,
        0.286 + p.depth * 0.5,
        0.364,
        0.164,
        p.depth,
        dark,
        false,
        p.a,
      );
      box(
        i.x,
        i.y,
        0.291 + p.depth,
        0.315,
        0.148,
        0.015,
        shade(tint, 0.21 + p.depth * 2.4),
        true,
        p.a,
      );
      const edge = polar(2.831, p.a);
      box(
        edge.x,
        edge.y,
        0.287 + 0.5 * p.depth,
        0.021,
        0.134,
        p.depth,
        shade(tint, 0.55),
        true,
        p.a,
      );
    }
    const amount = shade(active ? gold : tone, b.k % 2 ? 0.44 : 0.94);
    arc(1.727, 0.373, ringFront, active ? gold : amount, b.stop, b.start);
    if (b.weight > 0.007) {
      beam(
        polar(1.353, b.start, ringFront + 0.009),
        polar(1.73, b.start, ringFront + 0.009),
        0.021,
        ink,
      );
    }
  }
  const heading = "H" + (h + 1) + "  ·  Q" + (row.q + 1);
  plaque(heading, tone, 0, 0.702, 0.638, 1.31, 0.219);
  plaque("K" + (selected + 1), gold, 0, 0.367, 0.639, 0.782, 0.275);
  plaque(
    chosen.mask ? "MASK" : percent(chosen.weight),
    chosen.mask ? rose : "#f4ffff",
    0,
    -0.026,
    0.639,
    1.811,
    0.315,
  );
  plaque("Σ EXP", silver, 0, -0.421, 0.639, 1.03, 0.197);
  plaque(row.sum.toFixed(4), tone, 0, -0.728, 0.639, 1.27, 0.23);
  const target = new Vector3(),
    plane = new Plane(new Vector3(0, 0, 1), -bladeFront),
    inner = new Plane(new Vector3(0, 0, 1), -ringFront);
  tools.zones.push({
    resolve(ray) {
      if (!ray.intersectPlane(inner, target)) return;
      if (
        Math.hypot(target.x, target.y) > 1.765 &&
        !ray.intersectPlane(plane, target)
      )
        return;
      const k = bladeAt(wheel, target);
      if (k < 0) return;
      const b = blades[k];
      return {
        section: "Attention",
        l,
        token: row.q,
        key: k,
        head: h,
        caption:
          "Q" +
          (row.q + 1) +
          " → K" +
          (k + 1) +
          " · " +
          (b.mask
            ? b.mask + " · −∞"
            : percent(b.weight) + " · exp " + b.exp.toFixed(5)),
      };
    },
  });
  return wheel;
}
