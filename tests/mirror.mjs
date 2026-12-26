import assert from "node:assert/strict";
import { PerspectiveCamera, Vector3 } from "three";
import { reflectedView, reflection } from "../mirror.mjs";

// With the same lens, an object in a reflected camera must land at the
// screen coordinates of its virtual image, with the Y orientation reversed.
// Cover off-center projection, rolled cameras and portrait fields of view.
const ground = -4.43;
const point = new Vector3();
const mirror = new PerspectiveCamera();
let samples = 0,
  peak = 0;
for (const [width, height] of [
  [344, 790],
  [1360, 850],
  [820, 630],
  [1280, 720],
]) {
  for (const dock of [0, 1, -1]) {
    for (let k = 0; k < 45; k++) {
      const theta = k * 0.31;
      const camera = new PerspectiveCamera(42, width / height, 0.09, 180);
      camera.position.set(
        -1.6 + Math.sin(theta) * 28,
        3 + 18 * Math.abs(Math.sin(k * 0.93)),
        Math.cos(theta) * 28,
      );
      camera.lookAt(-1.6, 0, 0);
      camera.rotateZ(0.34 * Math.sin(theta * 3));
      if (dock)
        camera.setViewOffset(
          width,
          height,
          dock * width * 0.17,
          -dock * height * 0.09,
          width,
          height,
        );
      camera.updateMatrixWorld();
      reflectedView(camera, ground, mirror);
      for (const h of [ground, -0.88, 4.5, 8.3]) {
        point.set(12 * Math.cos(k * 0.275), h, -6 + 8 * Math.sin(k * 0.47));
        const a = point.clone().project(mirror);
        const b = point.clone();
        b.y = ground * 2 - b.y;
        b.project(camera);
        b.y = -b.y;
        peak = Math.max(peak, a.distanceTo(b));
        samples++;
      }
    }
  }
}
assert(peak < 1e-10, peak);

let count = 0,
  failed = false,
  clips = 0,
  target;
const scene = {},
  base = { visible: true, material: { uniforms: {} }, position: { y: ground } };
const floor = reflection(scene, base);
const uniforms = floor.uniforms;
const camera = new PerspectiveCamera();
camera.position.set(-16, 13, 31);
camera.lookAt(-1, 0, 0);
camera.updateMatrixWorld();
let submissions = 0;
const renderer = {
  getContext() {
    return {
      flush() {
        submissions++;
        assert(base.visible);
      },
    };
  },
  setRenderTarget(t) {
    target = t;
  },
  render(s, c) {
    assert.equal(s, scene);
    assert.notEqual(camera, c);
    assert(!base.visible);
    ++count;
    if (failed) throw new Error("context interrupted");
  },
};
function run(fast = false, weight = 1, software = true) {
  floor.render(
    renderer,
    camera,
    (height, reduced, eye) => {
      assert.equal(height, 107);
      assert(reduced);
      assert.equal(eye.position.y, 2 * ground - camera.position.y);
      clips++;
    },
    1360,
    850,
    weight,
    fast,
    software,
  );
  assert(base.visible);
  return uniforms.strength.value;
}
assert.equal(run(true), 0);
assert.equal(run(), 1);
assert.equal(submissions, 1);
assert.equal(target.width, 272);
assert.equal(target.height, 107);
assert(!target.texture.generateMipmaps);
const before = uniforms.mirrorView.value.clone();
camera.position.x += 0.11;
assert.equal(run(true), 1);
assert(uniforms.mirrorView.value.equals(before));
assert.equal(run(false, 0), 0);
assert.equal(count, 1);
floor.reset();
assert.equal(run(true), 0);
assert.equal(run(false, 0.5), 0.5);
assert(!uniforms.mirrorView.value.equals(before));
camera.position.y = -5;
assert.equal(run(), 0);
assert.equal(count, 2);
assert.equal(submissions, 2);
camera.position.y = 4;
assert.equal(run(), 1);
assert.equal(submissions, 3);
assert.equal(run(false, 1, false), 1);
assert.equal(submissions, 3);
floor.reset();
failed = true;
assert.throws(() => run(), /context interrupted/);
assert(base.visible);
assert.equal(count, clips);
assert.equal(submissions, 3);
console.log(
  samples,
  "reflections matched with peak NDC error",
  peak,
  "Preview reuse, invalidation, clipping and interruption passed",
);
