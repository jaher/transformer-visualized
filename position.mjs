import { Color, Vector3, Sphere } from "three";
import { angles } from "./decoder.mjs";
import { portZ } from "./inlet.mjs";

export const axle = { x: -10.904, y: 1.812 };
const mint = "#54ffd8",
  violet = "#d09bff";
const shades = [
  "#41e9fe",
  "#69d4ff",
  "#84b3ff",
  "#bc9bff",
  "#f392ec",
  "#ff9eb2",
  "#ffbe79",
  "#faeb83",
];
export const pairs = (position) =>
  position === "RoPE" ? 2 : position === "Sinusoidal" ? 8 : 0;
export const phaseRadius = (k, m) =>
  m === 2 ? (k === 0 ? 0.663 : 0.351) : 0.69 - k * 0.079;
export function phasePair(width, i, k) {
  const theta = angles(width, i)[k];
  return { theta, sin: Math.sin(theta), cos: Math.cos(theta) };
}
export function phasePoint(m, t, k, z, scale = 1, target = new Vector3()) {
  const r = phaseRadius(k, m),
    { cos, sin } = phasePair(2 * m, t * scale, k);
  return target.set(axle.x + r * cos, axle.y + r * sin, z);
}
// Consecutive tokens share a continuous axis. The same frequencies
// drive the wires between stations and the markers at integer positions.
export function positionBank(model, { path, box, led, orb, zone, glow }) {
  const type = model.cfg.position;
  const n = model.tokens.length,
    m = pairs(type);
  const { x, y } = axle;
  const z = (i) => portZ(i, n);
  const center = (a) => new Vector3(x, y, a);
  const dark = "#19283f",
    steel = "#3b5b7e",
    ice = "#6f9abf";
  const ring = (a, r, thickness, color) => {
    path(
      (t) =>
        new Vector3(
          x + r * Math.cos(2 * Math.PI * t),
          y + r * Math.sin(2 * Math.PI * t),
          a,
        ),
      48,
      thickness,
      color,
    );
  };
  box(x, y, 0, 0.076, 0.076, 6.78, dark);
  for (const s of [-1, 1]) {
    box(x, y, 3.34 * s, 0.56, 0.574, 0.354, dark);
    box(x, y, 3.163 * s, 0.435, 0.436, 0.095, steel);
    led(x, y, 3.103 * s, 0.312, 0.316, 0.045, m ? mint : ice);
    ring(s * 3.134, 0.332, 0.029, ice);
    ring(s * 3.191, 0.383, 0.016, steel);
  }
  const pin = m === 2 ? 0.08 : 0.032;
  for (let j = 0; j < n; j++) {
    const origin = center(z(j));
    orb(x, y, z(j), m ? 0.061 : 0.087, m ? ice : steel);
    if (m === 2) {
      ring(z(j), 0.685, 0.013, steel);
      ring(z(j), 0.33, 0.01, dark);
    }
    if (!m) {
      zone(
        "Position",
        0,
        x,
        y,
        z(j),
        0.242,
        0.242,
        0.23,
        0,
        j,
        model.tokens[j] + " · Position disabled",
      );
      continue;
    }
    for (let b = 0; b < m; b++) {
      const p = phasePoint(m, j, b, z(j));
      const tone = m === 2 ? (b === 0 ? mint : violet) : shades[b];
      const color = new Color(tone);
      orb(p.x, p.y, p.z, pin, tone);
      if (m === 2) {
        path(
          (t) => origin.clone().lerp(p, t),
          1,
          0.024,
          color.clone().multiplyScalar(0.64),
        );
        glow(p.x, p.y, p.z, 0.54, color);
      } else {
        const from = phasePoint(m, j, b, z(j)).lerp(origin, 0.105);
        path(
          (t) => from.clone().lerp(p, t),
          1,
          0.015,
          color.clone().multiplyScalar(0.39),
        );
      }
      const theta = angles(2 * m, j)[b];
      const name =
        model.tokens[j] +
        " · Pair " +
        (b + 1) +
        " · " +
        theta.toFixed(5) +
        " rad";
      const r = m === 2 ? 0.103 : 0.039;
      const bound = new Sphere(p, r),
        hit = new Vector3();
      zone(
        "Position",
        0,
        p.x,
        p.y,
        p.z,
        2 * r,
        2 * r,
        2 * r,
        0,
        j,
        name,
        -1,
        { rotor: b },
        (ray) =>
          ray.intersectSphere(bound, hit)
            ? hit.distanceTo(ray.origin)
            : Infinity,
      );
    }
  }
  if (n < 2) return;
  for (let k = 0; k < m; k++) {
    const tone = m === 2 ? (k === 0 ? mint : violet) : shades[k];
    const strength = m === 2 ? 0.95 : k < 2 ? 0.74 : 0.48;
    const count =
      Math.max(3, Math.ceil((angles(2 * m, n - 1)[k] * 11) / (n - 1))) *
      (n - 1);
    path(
      (t) => phasePoint(m, (n - 1) * t, k, z((n - 1) * t)),
      count,
      m === 2 ? 0.04 : 0.019,
      new Color(tone).multiplyScalar(strength),
    );
  }
}
