import { ridePose } from "./voyage.mjs";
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
  function update(elapsed, duration, prefill, tokens) {
    if (!initial) return;
    const { to, eye } = ridePose(
      initial,
      elapsed,
      duration,
      prefill,
      tokens,
      camera.aspect,
      innerHeight,
    );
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
