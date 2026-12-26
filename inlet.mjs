import { Vector3 } from "three";
import { nose, laneWidth } from "./cartridge.mjs";
const point = (...v) => new Vector3(...v);
export function portZ(i, n) {
  return (i - (n - 1) / 2) * Math.min(0.94, 6 / n);
}
export function region(w, h) {
  const band = h < 625;
  return {
    left: w > 850 && h > 540 ? 168 : 46,
    right: w - 48,
    top: band ? (h < 472 ? 67 : 112) : w <= 760 ? 192 : 118,
    bottom: h - (h < 472 ? 142 : band ? 186 : 207),
  };
}
// Fit all eight corners between the controls. For a chosen eye direction,
// each projected edge is a linear inequality in camera distance and pan.
export function inlet(w, h, n, token, zoom = false) {
  const { left, right, top, bottom } = region(w, h);
  const mid = zoom ? portZ(token, n) : 0;
  const half = zoom
    ? laneWidth(n) * 0.62
    : portZ(n - 1, n) + laneWidth(n) * 0.5;
  const look = zoom ? point(-1, 0.079, 0.081) : point(-1, 0.728, 0.277);
  look.normalize();
  const side = point(0, 1, 0).cross(look).normalize(),
    up = look.clone().cross(side);
  const origin = point(zoom ? nose : -13, 0, mid);
  let near = -Infinity;
  const c = [];
  for (const x of [nose - 0.009, zoom ? nose + 0.09 : -11.63])
    for (const y of [-0.725, 0.725])
      for (const z of [-half, half]) {
        const p = point(x, y, z + mid).sub(origin),
          depth = p.dot(look);
        near = Math.max(near, depth);
        c.push([p.dot(side), p.dot(up), depth]);
      }
  const f = (0.5 * h) / Math.tan((21 * Math.PI) / 180);
  function range(i, a, b) {
    const low = Math.max(...c.map((p) => p[i] + p[2] * (b / f)));
    const high = Math.min(...c.map((p) => p[i] + p[2] * (a / f)));
    return {
      min: ((low - high) * f) / Math.max(b - a, 32),
      center: (d) => (low + high - ((a + b) * d) / f) * 0.5,
    };
  }
  const x = range(0, left - w / 2, right - w / 2),
    y = range(1, h / 2 - bottom, h / 2 - top);
  const d = Math.max(near + 0.7, x.min, y.min) * (zoom ? 1.026 : 1.041);
  return {
    position: origin
      .addScaledVector(side, x.center(d))
      .addScaledVector(up, y.center(d)),
    offset: look.multiplyScalar(d),
  };
}
