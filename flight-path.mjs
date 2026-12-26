import { Vector3 } from "three";

const { atan2, PI, abs, max, min, sin, cos, hypot } = Math;
const elevation = ({ x, y, z }) => atan2(y, hypot(x, z));
// Keep the same 1.2 second travel time and peak rate as smoothstep.
// A cosine ramp gives zero velocity and acceleration at both endpoints.
export function flightEase(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const u = t > 0.5 ? 1 - t : t;
  const f =
    u < 1 / 3 ? 0.75 * (u - sin(3 * PI * u) / (3 * PI)) : 1.5 * u - 0.25;
  return t > 0.5 ? 1 - f : f;
}

// Interpolate bearings about the world's up axis. A shortest quaternion
// arc can cross a pole and invert the orbit controller's right vector.
export function flightPath(position, origin, destination, end, limit) {
  const from = origin.clone(),
    to = destination.clone();
  const initial = position.clone();
  const start = initial.clone().sub(from),
    finish = end.clone();
  const yaw = atan2(start.x, start.z);
  const delta = atan2(end.x, end.z) - yaw;
  const arc = atan2(sin(delta), cos(delta));
  const a = elevation(start),
    b = elevation(finish);
  const r = start.length(),
    s = finish.length();
  // Leave room to see the machine during a long lateral move. Do not
  // widen a pure zoom or overshoot the orbit controller's travel range.
  const distance = from.distanceTo(to);
  const sweep = sin(0.5 * abs(arc));
  const rise = max(
    0,
    min(1.34 - max(a, b), 0.21, distance * 0.007 + 0.128 * sweep),
  );
  const room = max(
    0,
    min(limit - max(r, s), 5, distance * 0.125 + min(r, s) * 0.115 * sweep),
  );
  const eye = new Vector3();
  return (t, camera, target) => {
    if (t <= 0) {
      target.copy(from);
      camera.copy(initial);
      return;
    }
    if (t >= 1) {
      target.copy(to);
      camera.copy(to).add(finish);
      return;
    }
    const k = flightEase(t);
    const lift = 4 * k * (1 - k);
    const theta = yaw + arc * k;
    const phi = a + (b - a) * k + rise * lift;
    const radius = r + (s - r) * k + room * lift;
    const flat = cos(phi) * radius;
    eye.set(sin(theta) * flat, sin(phi) * radius, cos(theta) * flat);
    target.lerpVectors(from, to, k);
    camera.copy(target).add(eye);
  };
}
