import { Vector3 } from "three";
import { fitSubject } from "./head-view.mjs";
import { scoreRow } from "./score-row.mjs";
const point = (...v) => new Vector3(...v);
export const twoPi = Math.PI * 2,
  top = Math.PI * 0.5;
export const hubY = 11.74;
export const hubX = (layer) => -7.97 + 7 * layer;
export const polar = (r, a, z = 0) =>
  point(r * Math.cos(a), r * Math.sin(a), z);
export const local = (layer, x, y, z) => point(hubX(layer) - z, hubY + y, x);
export const ringFront = 0.451;
export const bladeFront = 0.301;

export function rotor(model, layer, h = 0, q = -1, k = -1) {
  const row = scoreRow(model, layer, h, q);
  const selected = row.terms[k] ? k : row.best;
  const step = twoPi / row.terms.length;
  const max = Math.max(
    1e-10,
    ...row.terms.flatMap((t) => t.products.map(Math.abs)),
  );
  let start = top;
  const width = Math.min(step * 0.945, 1.23);
  const expWidth = Math.min(width * 0.91, 0.815);
  const blades = row.terms.map((term) => {
    const u = top - step * term.k;
    const stop = start - term.weight * twoPi;
    const products = term.products.map((v, i) => {
      const a = u - (i - 1.5) * Math.min(0.109, step * 0.209);
      return { v, a, depth: 0.032 + (0.315 * Math.abs(v)) / max };
    });
    const expStart = u - 0.5 * expWidth;
    const item = {
      ...term,
      u,
      start,
      stop,
      products,
      expStart,
      expEnd: expStart + term.exp * expWidth,
    };
    start = stop;
    return item;
  });
  return { row, selected, step, blades, width, expWidth };
}
// Outer sectors have equal targets, even for a blocked key. The inner
// sectors partition exactly one turn in proportion to probability.
export function bladeAt({ blades, step, selected }, p) {
  const r = Math.hypot(p.x, p.y);
  if (r > 3.64) return -1;
  if (r < 1.29) return selected;
  const angle = Math.atan2(p.y, p.x);
  const clock = (top - angle + twoPi) % twoPi;
  if (r < 1.765) {
    let i = blades.findIndex((b) => clock < top - b.stop && b.weight > 0);
    return i < 0 ? blades.findLast((b) => b.weight > 0).k : i;
  }
  return Math.floor(clock / step + 0.5) % blades.length;
}
export function rotorView(layer, w, h) {
  const center = local(layer, 0, 0, 0);
  const narrow = w / h < 0.78,
    compact = h <= 460;
  const normal = (
    narrow ? point(-1, 0.096, 0.104) : point(-1, 0.156, 0.279)
  ).normalize();
  const pts = [];
  for (let i = 0; i < 64; i++)
    for (const z of [-0.58, 0.74]) {
      const a = (i * twoPi) / 64;
      pts.push(point(-z, 3.78 * Math.sin(a), 3.78 * Math.cos(a)));
    }
  const left = w > 850 && h > 680 ? 174 : 47;
  const rightEdge = w - (w > 760 ? 77 : 47);
  const top = compact
    ? 61
    : h <= 600
      ? w <= 560
        ? 125
        : 79
      : narrow
        ? 0.11 * h + 98
        : w < 1000
          ? 152
          : 96;
  const bottom =
    h -
    (h > 560 ? 49 : 20) -
    (compact
      ? 121
      : h <= 600
        ? 151
        : w < 761
          ? 0.02 * h + 168
          : 0.04 * h + 170);
  return fitSubject(
    center,
    pts,
    normal,
    w,
    h,
    { left, rightEdge, top, bottom },
    8.9,
  );
}
