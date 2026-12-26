import assert from "node:assert/strict";
import {
  Frustum,
  Matrix4,
  PerspectiveCamera,
  Ray,
  Triangle,
  Vector3,
} from "three";
import { crossFrame } from "../gate-lamps.mjs";
import { portals } from "../hull.js";
import { stamp, sockets } from "../cartridge.mjs";
import { portZ } from "../inlet.mjs";
import { decode } from "../decoder.mjs";
import { reflectedView } from "../mirror.mjs";

// Test every triangle independently of the panel grouping, including
// a mirrored viewer below the floor and shallow approaches from either end.
const tmp = new Triangle(),
  v = new Vector3(),
  m = new Matrix4(),
  f = new Frustum();
let total = 0,
  expected = 0,
  submitted = 0,
  views = 0;
for (const n of [1, 5, 16]) {
  const frames = portals();
  frames.begin();
  for (const depth of [0, -11])
    for (const x of [-11, -9, -6, -3, 0, 3, 6, 9, 12]) {
      frames.add(x, "#6acdef", 0, depth, depth ? 0.64 : 1);
    }
  for (let layer = 0; layer < 3; layer++) {
    const { x, y, z, scale } = crossFrame(layer);
    const contact = frames.add(x, "#ffc066", y, z, scale, true);
    // The hollow centre exposes the bypass on either side of the bridge.
    // The metal at both jambs must still be pickable from either direction.
    for (const sign of [-1, 1])
      for (const side of [-1, 1]) {
        const ray = new Ray(
          new Vector3(x + 3.45 * side * scale, y, z + sign * 4),
          new Vector3(0, 0, -sign),
        );
        assert(Math.abs(contact(ray) - (4 - 0.191 * scale)) < 1e-5);
        ray.origin.x = x + 1.475 * side;
        assert.equal(contact(ray), Infinity);
        // The preceding MLP junction is 2.455 units off the centre.
        // Its 0.5-unit cap must also be visible beyond the outer jamb.
        for (const offset of [2.205, 2.455, 2.705]) {
          ray.origin.x = x + side * offset;
          assert.equal(contact(ray), Infinity);
        }
        ray.origin.x = x + side * 1.475;
        ray.direction.set(0.05 * side, 0.023, -sign).normalize();
        assert.equal(contact(ray), Infinity);
      }
  }
  const tokens = Array.from({ length: n }, (_, i) => "t" + i).join(" ");
  const model = decode(tokens);
  assert.equal(model.tokens.length, n);
  for (const slot of sockets(model, (i) => portZ(i, n)))
    stamp(slot, frames.facet);
  const clips = [];
  const geo = frames.finish(clips).geometry;
  assert.equal(clips.length, 1);
  const index = geo.index,
    source = index.array.slice(),
    pos = geo.getAttribute("position");
  // No two triangles in the fan share the same last vertex.
  const included = new Set();
  const camera = new PerspectiveCamera(42, 1, 0.09, 180),
    mirror = new PerspectiveCamera();
  for (let j = 0; j < 92; j++) {
    const angle = j * 2.4,
      r = 3 + (j % 12) * 3.5;
    camera.position.set(
      r * Math.cos(angle),
      -1 + 8 * Math.sin(j * 1.3),
      r * Math.sin(angle),
    );
    if (j < 10) camera.position.set(-11 + (j - 5) * 0.001, 0.013, 11);
    camera.lookAt(-11 + ((j * 3.4) % 23), 0.3, j % 4 === 1 ? -11 : 0);
    camera.aspect = j % 2 === 0 ? 1360 / 850 : 344 / 790;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    for (const view of [camera, reflectedView(camera, -4.43, mirror)]) {
      views++;
      f.setFromProjectionMatrix(
        m.multiplyMatrices(view.projectionMatrix, view.matrixWorldInverse),
      );
      clips[0](f, view.position);
      const count = geo.drawRange.count;
      assert.equal(count % 3, 0);
      included.clear();
      for (let i = 2; i < count; i += 3) included.add(index.array[i]);
      assert.equal(included.size, count / 3);
      submitted += count / 3;
      total += source.length / 3;
      for (let i = 0; i < source.length; i += 3) {
        tmp.a.fromBufferAttribute(pos, source[i]);
        tmp.b.fromBufferAttribute(pos, source[i + 1]);
        tmp.c.fromBufferAttribute(pos, source[i + 2]);
        if (tmp.getNormal(v).dot(view.position) - v.dot(tmp.a) < 0) continue;
        if (
          f.planes.some(
            (p) =>
              p.distanceToPoint(tmp.a) < 0 &&
              p.distanceToPoint(tmp.b) < 0 &&
              p.distanceToPoint(tmp.c) < 0,
          )
        )
          continue;
        expected++;
        assert(
          included.has(source[i + 2]),
          "Missing visible panel at view " + views,
        );
      }
    }
  }
  assert.deepEqual(pos.count, geo.getAttribute("normal").count);
}
assert(submitted >= expected && submitted < total * 0.52);
console.log(
  views,
  "views,",
  expected,
  "front-facing portal and cartridge triangles retained,",
  submitted,
  "of",
  total,
  "submitted",
);
