import { CatmullRomCurve3, Spherical, Vector3, MathUtils } from "three";
const path = (points) =>
  new CatmullRomCurve3(
    points.map((p) => new Vector3(...p)),
    false,
    "catmullrom",
    0.5,
  );
// Look-ahead targets and camera positions use the same normalized clock.
// The central aisle has a clear band between y=.30 and y=.48.
const route = path([
  [-22, 10, 19],
  [-22, 7, 13],
  [-21, 6, 8],
  [-19, 4.9, 5],
  [-17.3, 3.2, 3.1],
  [-15.3, 1.7, 1.3],
  [-13.2, 1.06, 0.3],
  [-11.42, 0.6, 0.17],
  [-10, 0.41, 0.16],
  [-8.3, 0.397, 0.14],
  [-6.6, 0.395, 0.08],
  [-4.85, 0.396, 0.06],
  [-3.1, 0.399, 0.1],
  [-1.5, 0.4, 0.18],
  [-0.82, 0.39, 0.67],
  [-0.84, 0.39, 2.2],
  [-0.88, 0.52, 4.46],
  [-0.68, 1.42, 6.8],
  [0.26, 3.08, 8.36],
  [1.42, 5, 9.03],
  [3.14, 7, 8.82],
  [5.05, 8, 8.1],
  [7.32, 8, 7.9],
  [9.87, 7.6, 8.33],
  [12.6, 7.2, 9.59],
  [15.2, 6.6, 10],
  [17.5, 6.27, 9.83],
  [19, 6, 9],
]);
const target = path([
  [-13, 0, 0],
  [-13, 0.05, 0],
  [-13, 0.15, 0],
  [-13, 0.3, 0],
  [-12.8, 0.42, 0],
  [-12, 0.44, 0],
  [-10.4, 0.4, 0.1],
  [-8, 0.42, 0.14],
  [-6.1, 0.4, 0.14],
  [-4.4, 0.4, 0.18],
  [-3, 0.41, 0.18],
  [-1.7, 0.41, 0.21],
  [0.13, 0.4, 0.15],
  [1.6, 0.4, 0.12],
  [2.3, 0.41, 0.15],
  [2.55, 0.43, 0.35],
  [2.36, 0.6, 1],
  [2.15, 0.88, 1.4],
  [2.17, 1, 1.6],
  [2.6, 1.3, 1.6],
  [3.9, 1.38, 1.38],
  [6, 1.5, 0.73],
  [7.7, 1.47, 0.36],
  [9.65, 1.3, 0.15],
  [12, 1.3, 0],
  [13.6, 1.32, 0],
  [13.77, 1.24, 0],
  [13.8, 1.18, 0],
]);
// Source path on the same clock as the decoder. The last eight spans
// sweep back to the decoder while the encoder's normalized memory waits.
const sourceRoute = path([
  [-29, 23, 8],
  [-26, 19, 3],
  [-23, 14, -1.5],
  [-20, 10, -4.6],
  [-18, 8.7, -6.12],
  [-16.27, 9.12, -6.41],
  [-14.4, 9.65, -6.35],
  [-12.77, 10.1, -6.11],
  [-11.36, 10.67, -6.27],
  [-9.9, 10.96, -6.82],
  [-8.46, 10.86, -7.65],
  [-6.98, 10.28, -8.34],
  [-5.76, 9.62, -8.98],
  [-4.45, 9.37, -9.66],
  [-2.87, 9.14, -10.17],
  [-1.11, 9.22, -10.01],
  [0.67, 9.54, -9.42],
  [2.56, 10.27, -8.65],
  [4.52, 11.25, -7.11],
  [6.78, 12.03, -5.91],
  [9.28, 12.18, -4.63],
  [11.71, 11.52, -3.72],
  [13.46, 11.28, -2.02],
  [14.1, 11.67, 0.8],
  [12.2, 14.3, 5.6],
  [7.34, 17, 11.65],
  [0.04, 18.4, 17.26],
  [-8.43, 17.96, 21.35],
  [-15.61, 16.12, 23.2],
  [-20.15, 13.19, 22.14],
  ...route.points.map((p) => p.toArray()),
]);
const sourceAim = path([
  [-9.6, 2.7, -10],
  [-11.05, 2.9, -10.5],
  [-12.2, 3.12, -11],
  [-13.2, 3.71, -11],
  [-12.7, 4.07, -11],
  [-11.07, 4.52, -11],
  [-9.17, 4.91, -11],
  [-7.98, 5.22, -11],
  [-6.8, 5.25, -11],
  [-5.27, 5.24, -11],
  [-3.66, 5.25, -11],
  [-2.33, 5.25, -11],
  [-1.23, 5.26, -11],
  [-0.26, 5.26, -11],
  [1.05, 5.26, -11],
  [2.8, 5.28, -11],
  [4.27, 5.29, -11],
  [5.29, 5.31, -11],
  [6.21, 5.36, -11],
  [7.66, 5.82, -11],
  [9.36, 6.87, -11],
  [10.76, 7.29, -11],
  [11.23, 7.37, -11],
  [10.51, 6.73, -10.7],
  [7.7, 5.16, -9.34],
  [4.35, 3.97, -7.1],
  [0.15, 3.22, -5.4],
  [-4.56, 2.42, -3.7],
  [-8.97, 1.13, -1.77],
  [-12.12, 0.33, -0.53],
  ...target.points.map((p) => p.toArray()),
]);
const ease = (t) => t * t * (3 - 2 * t);
export function ridePose(
  initial,
  elapsed,
  duration,
  prefill,
  tokens,
  aspect,
  height,
) {
  const t = Math.min(1, Math.max(0, elapsed / (duration + prefill)));
  const mix = ease(Math.min(1, (elapsed * 6) / duration));
  const to = (prefill ? sourceAim : target).getPoint(t),
    eye = (prefill ? sourceRoute : route).getPoint(t);
  if (prefill) {
    const span = (30 * elapsed) / prefill;
    const shoulder =
      MathUtils.smoothstep(span, 0, 3.65) *
      (1 - MathUtils.smoothstep(span, 22, 26));
    const radius = Math.hypot(
      0.83,
      0.5 * (0.641 + (tokens - 1) * Math.min(0.86, 5 / tokens)),
    );
    const clear = MathUtils.clamp(
      1 - (2 * (height < 465 ? 119 : 177)) / height,
      0.3,
      0.7,
    );
    const tangent = Math.tan((21 * Math.PI) / 180);
    const desired = Math.max(
      (radius + 0.61) / (tangent * aspect) + 1.17,
      (radius + 0.18) / (tangent * clear) + 0.64,
    );
    const length = eye.distanceTo(to);
    const x = desired - length;
    // Smooth maximum. A sharp switch to a wider composition is felt as
    // a bump in the camera velocity on a portrait display.
    const pullback = 0.5 * (x + Math.hypot(x, 0.84));
    eye
      .sub(to)
      .setLength(length + pullback * shoulder)
      .add(to);
  }
  if (mix < 1) {
    // Interpolate the bearing on a fixed branch. A continuously
    // changing shortest arc can jump by a full turn if the trip begins
    // looking back at the arch from the opposite side.
    const a = new Spherical().setFromVector3(
      initial.eye.clone().sub(initial.center),
    );
    const b = new Spherical().setFromVector3(eye.clone().sub(to));
    const bearing = -Math.PI / 4,
      turn = 2 * Math.PI;
    a.theta += turn * Math.round((bearing - a.theta) / turn);
    to.lerp(initial.center, 1 - mix);
    eye
      .setFromSphericalCoords(
        MathUtils.lerp(a.radius, b.radius, mix),
        MathUtils.lerp(a.phi, b.phi, mix),
        MathUtils.lerp(a.theta, b.theta, mix),
      )
      .add(to);
  }
  return { to, eye };
}
