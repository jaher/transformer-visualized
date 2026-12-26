import assert from "node:assert/strict";
import * as T from "three";
import { faceSection } from "../metal.js";

// Recover local widths independently from the transformed edge lengths,
// including narrow trim and casings turned to face the source stack.
const box = new T.BoxGeometry();
const camera = new T.PerspectiveCamera(49, 1, 0.01, 130);
const pos = box.attributes.position;
let corners = 0,
  planes = 0;
for (let i = 0; i < 216; i++) {
  const w = 0.03 + ((i * 0.118) % 5),
    h = 0.005 + ((i * 0.047) % 3),
    d = 0.009 + ((i * 0.017) % 1);
  const q = new T.Quaternion().setFromEuler(
    new T.Euler(i * 0.041, i * 0.685, i * 0.107),
  );
  const build = new T.Matrix4().compose(
    new T.Vector3(2, -1, 0.55),
    q,
    new T.Vector3(w, h, d),
  );
  const mounted = new T.Matrix4().makeRotationY((((i % 3) - 1) * Math.PI) / 2);
  const lift = 0.013 + (0.987 * (i % 24)) / 23;
  mounted.scale(new T.Vector3(i % 2 ? lift : 1, i % 2 ? 1 : lift, 1));
  mounted.setPosition(2.5, i * 0.1, -9);
  camera.position.set(2 * Math.cos(i), 0.01 * i, 8 + Math.sin(i));
  camera.lookAt(0, 1, -5);
  camera.updateMatrixWorld();
  const normal = new T.Matrix3().getNormalMatrix(
    new T.Matrix4().multiplyMatrices(camera.matrixWorldInverse, mounted),
  );
  for (let f = 0; f < 6; f++) {
    const base = f * 4;
    const corners3 = [];
    const coords = [];
    for (let k = 0; k < 4; k++) {
      const point = new T.Vector3().fromBufferAttribute(pos, k + base);
      const values = [];
      faceSection(values, point, k + base, w, h, d);
      assert(values.every(Number.isFinite));
      assert.equal(values[2], Math.abs(values[0]));
      assert.equal(values[3], Math.abs(values[1]));
      assert(values[2] > 0 && values[3] > 0);
      coords.push(new T.Vector2(values[0], values[1]));
      corners3.push(point.applyMatrix4(build));
      corners++;
    }
    for (let a = 0; a < 4; a++)
      for (let b = 0; b < a; b++)
        assert(
          Math.abs(
            corners3[a].distanceTo(corners3[b]) -
              coords[a].distanceTo(coords[b]),
          ) < 1e-11,
        );
    const n = new T.Vector3()
      .fromBufferAttribute(box.attributes.normal, base)
      .applyQuaternion(q)
      .applyNormalMatrix(normal)
      .transformDirection(camera.matrixWorld);
    const points = corners3.map((c) => c.applyMatrix4(mounted));
    const axis = new T.Triangle(points[0], points[2], points[1]).getNormal(
      new T.Vector3(),
    );
    assert(n.dot(axis) > 1 - 1e-10);
    planes++;
  }
}
box.dispose();
console.log(
  corners,
  "unscaled box corners,",
  planes,
  "mounted normal directions and all face lengths passed",
);
