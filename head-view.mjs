import { Vector3 } from "three";
const V = (...args) => new Vector3(...args);
export const railLift = (narrow, matrix = false) =>
  narrow ? (matrix ? 13.42 : 9.43) : 5.64;
export function deck(n, narrow) {
  const pitch = Math.min(0.94, 6 / n),
    len = Math.max(n * pitch, 2);
  const size = narrow ? Math.min(2.94, 2.22 + 0.095 * n) : n > 9 ? 2.74 : 2.36;
  const rise = railLift(narrow);
  const center = narrow ? 0.816 : len * 0.5 + size * 0.5 + 0.53;
  const panelX = narrow ? -2.63 : -0.37;
  const mid = narrow ? -size * 0.5 - 2.89 : 1.64;
  const span = Math.max(4.08, Math.min(5.4, len));
  return { pitch, len, size, rise, center, panelX, mid, span };
}
// Points in local coordinates covering the three assemblies and the
// tallest full-context arcs. Keep the pose when only the mask changes.
export function hull(n, narrow) {
  const { pitch, len, size, center, panelX, mid, span } = deck(n, narrow);
  const points = [];
  function box(x0, x1, y0, y1, z0, z1) {
    for (const x of [x0, x1])
      for (const y of [y0, y1])
        for (const z of [z0, z1]) points.push(V(x, y, z));
  }
  box(-1.62, 1.47, -0.884, 0.111, -len * 0.5 - 0.32, len * 0.5 + 0.11);
  box(-1.7, -1.28, -2.33, -0.82, -span * 0.5 - 0.09, span * 0.5 + 0.09);
  box(
    panelX - 0.29,
    panelX + 0.29,
    mid - size * 0.5 - 0.35,
    mid + size * 0.5 + 0.47,
    center - size * 0.5 - 0.15,
    center + size * 0.5 + 0.15,
  );
  const distance = pitch * (n - 1);
  for (let i = 0; i <= 16; i++) {
    const a = i / 16,
      y =
        (n === 1 ? 0.46 : 1.5 + 0.75 * distance) * Math.sin(a * Math.PI) +
        0.072;
    for (const x of [-1.21, 1.23]) points.push(V(x, y, distance * (a - 0.5)));
  }
  return points;
}
export function headView(n, layer, w, h) {
  const narrow = w / h < 0.76;
  const { rise } = deck(n, narrow);
  const center = V(-7.97 + 7 * layer, 0.62 + rise, 0);
  const normal = (
    narrow ? V(-14.22, 3.84, 4.18) : V(-11.9, 3.75, 5.9)
  ).normalize();
  const top =
    h <= 460
      ? 60
      : h <= 600
        ? w <= 560
          ? 135
          : 78
        : narrow
          ? 0.12 * h + 99
          : w < 1000
            ? 152
            : 93;
  const bottom =
    h -
    (h <= 460
      ? 124
      : h <= 600
        ? 153
        : w < 761
          ? 0.02 * h + 168
          : 0.04 * h + 172);
  const left = w > 850 && h > 680 ? 174 : 46,
    rightEdge = w - (w > 760 ? 77 : 47);
  return fitSubject(
    center,
    hull(n, narrow),
    normal,
    w,
    h,
    { left, rightEdge, top, bottom },
    8.9,
  );
}
// The points are relative to center. normal is the chosen viewing direction.
export function fitSubject(
  center,
  points,
  normal,
  w,
  h,
  { left, rightEdge, top, bottom },
  minimum,
) {
  const right = V()
      .crossVectors(V(0, 1, 0), normal)
      .normalize(),
    up = V().crossVectors(normal, right);
  const f = (0.5 * h) / Math.tan((21 * Math.PI) / 180);
  // Solving the perspective inequalities as intervals for the camera's
  // lateral displacement gives a distance that clears all four edges.
  function fit(axis, min, max) {
    const lo = min / f,
      hi = max / f;
    let a = -Infinity,
      b = Infinity;
    for (const point of points) {
      const coord = point.dot(axis),
        depth = point.dot(normal);
      a = Math.max(a, coord + hi * depth);
      b = Math.min(b, coord + lo * depth);
    }
    return {
      d: (a - b) / (hi - lo),
      shift: (d) => (a + b - (hi + lo) * d) * 0.5,
    };
  }
  const x = fit(right, left - w * 0.5, rightEdge - w * 0.5),
    y = fit(up, h * 0.5 - bottom, h * 0.5 - top);
  const d = Math.max(minimum, x.d, y.d);
  center.addScaledVector(right, x.shift(d)).addScaledVector(up, y.shift(d));
  return { position: center, offset: normal.multiplyScalar(d) };
}
