import { Vector3, Quaternion, Matrix4 } from "three";
import { flightPath, flightEase } from "../flight-path.mjs";
import assert from "node:assert/strict";

const v = (...xyz) => new Vector3(...xyz);
const eps = 1e-8;
const up = v(0, 1, 0);
const aim = (eye, target) =>
  new Quaternion().setFromRotationMatrix(new Matrix4().lookAt(eye, target, up));
let peak = 0;
for (let i = 0; i < 6000; i++) {
  const a = i / 6000;
  const velocity = 6000 * (flightEase((i + 1) / 6000) - flightEase(a));
  assert(velocity >= 0);
  peak = Math.max(peak, velocity);
  assert(Math.abs(flightEase(a) + flightEase(1 - a) - 1) < 1e-12);
}
assert(peak <= 1.5 + eps);
assert(flightEase(0.0001) < 2e-11);
assert.equal(flightEase(-0.1), 0);
assert.equal(flightEase(1.1), 1);

// The most difficult routes are transfers between opposite faces of a
// station, and from a ground-level view to a steep overhead control.
const offsets = [
  v(-8, 0.5, 0),
  v(8, 0.5, 0),
  v(0, 0.5, -9),
  v(0, 0.5, 9),
  v(-8, 11, 0),
  v(8, 11, 0),
  v(0, 1, 1e-4),
  v(0, -1, -1e-4),
  v(0, -1, 1e-4),
  v(0, 1, -1e-4),
  v(-27, 11, 39),
  v(22, 3, -8),
  v(0.65, 0, 0),
  v(0, 0, -139),
];
const centers = [v(-10, 2, -11), v(12, 5, 1), v(1, -3, 6)];
let highest = 0,
  frames = 0,
  trips = 0;
const eye = v(),
  target = v(),
  local = v(),
  sample = v(),
  resumed = v();
for (const start of offsets)
  for (const finish of offsets)
    for (const from of centers)
      for (const to of centers) {
        const departure = from.clone().add(start),
          destination = to.clone().add(finish);
        const path = flightPath(departure, from, to, finish, 139);
        const back = flightPath(destination, to, from, start, 139);
        trips++;
        let prior = aim(departure, from);
        for (let i = 0; i <= 72; i++) {
          const t = i / 72;
          path(t, eye, target);
          back(1 - t, sample, resumed);
          assert(
            eye.distanceTo(sample) < eps && target.distanceTo(resumed) < eps,
          );
          if (i === 0) assert(eye.equals(departure) && target.equals(from));
          if (i === 72) assert(eye.equals(destination) && target.equals(to));
          local.subVectors(eye, target);
          assert(local.length() >= 0.65 - eps && local.length() <= 139 + eps);
          assert(Math.hypot(local.x, local.z) > 1e-6);
          const current = aim(eye, target);
          highest = Math.max(highest, (prior.angleTo(current) * 180) / Math.PI);
          prior = current;
          frames++;
        }
      }
assert(highest < 5.5);
console.log(
  trips,
  "reversible camera paths,",
  frames,
  "samples, maximum orientation step",
  highest,
  "degrees at 60 Hz",
);
