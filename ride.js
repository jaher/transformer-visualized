import { CatmullRomCurve3, Quaternion, Vector3 } from "three";
const path = (points) =>
  new CatmullRomCurve3(points.map((p) => new Vector3(...p)));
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
const ease = (t) => t * t * (3 - 2 * t);
export function tracking(world) {
  let initial;
  const { camera, controls } = world;
  function begin() {
    world.interrupt();
    controls.enableDamping = false;
    controls.update();
    controls.enableDamping = true;
    initial = { eye: camera.position.clone(), center: controls.target.clone() };
  }
  function update(u) {
    if (!initial) return;
    const t = Math.min(1, Math.max(0, u));
    const mix = ease(Math.min(1, t * 6));
    const to = target.getPoint(t),
      eye = route.getPoint(t);
    if (mix < 1) {
      const start = initial.eye.clone().sub(initial.center);
      const end = eye.clone().sub(to);
      const q = new Quaternion().setFromUnitVectors(
        start.clone().normalize(),
        end.clone().normalize(),
      );
      const distance = start.length() * (1 - mix) + end.length() * mix;
      to.lerp(initial.center, 1 - mix);
      eye
        .copy(start)
        .applyQuaternion(new Quaternion().slerp(q, mix))
        .setLength(distance)
        .add(to);
    }
    controls.target.copy(to);
    camera.position.copy(eye);
  }
  function end() {
    initial = null;
  }
  // A tap can freeze a moving vector. Gestures that actually move the
  // camera interrupt the ride in the pointer handlers.
  return { begin, update, end, active: () => !!initial };
}
