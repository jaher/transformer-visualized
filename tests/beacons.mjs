import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { files, stations } from "../stations.mjs";
const entries = stations(
  Object.fromEntries(
    Object.entries(files).map(([k, v]) => [
      k,
      JSON.parse(readFileSync("data/" + v + ".json")),
    ]),
  ),
);
assert.equal(entries.length, 256);
import * as T from "three";
import { diamonds } from "../beacons.mjs";
const mesh = new T.InstancedMesh(
  new T.OctahedronGeometry(0.122),
  new T.MeshBasicMaterial(),
  entries.length,
);
const color = new T.Color();
for (const [i, e] of entries.entries()) {
  mesh.setMatrixAt(i, new T.Matrix4().makeTranslation(...e.point));
  mesh.setColorAt(i, color.setHSL(e.stage / 11, 0.72, 0.5));
}
// Simulate the light-strip geometry ahead of the diamond vertices.
const pos = new Array(72).fill(1),
  rgb = pos.slice(),
  ids = [0, 1, 2, 3, 4, 5];
const { normalData, clip } = diamonds(mesh, entries.length).append(
  pos,
  rgb,
  ids,
);
const faces = [];
const point = (arr, i) => new T.Vector3().fromArray(arr, 3 * i);
assert(normalData.slice(0, 72).every((x) => x === 0));
for (let i = 24; i < pos.length / 3; i += 3) {
  const tri = new T.Triangle(...[0, 1, 2].map((j) => point(pos, i + j)));
  const plane = tri.getPlane(new T.Plane());
  const j = Math.floor((i - 24) / 24);
  mesh.getColorAt(j, color);
  for (let k = i; k < i + 3; k++) {
    assert(plane.normal.distanceTo(point(normalData, k)) < 1e-6);
    assert.deepEqual(color.toArray(), rgb.slice(k * 3, k * 3 + 3));
  }
  faces.push({
    i,
    plane,
    bounds: new T.Box3().setFromPoints([tri.a, tri.b, tri.c]),
  });
}
assert.equal(faces.length, 8 * entries.length);
const camera = new T.PerspectiveCamera(49, 1, 0.05, 190);
const active = Uint32Array.from(ids);
let total = 0,
  drawn = 0,
  required = 0;
for (const [j, e] of entries.entries()) {
  camera.aspect = j % 2 === 0 ? 1360 / 850 : 344 / 790;
  camera.updateProjectionMatrix();
  const target = new T.Vector3(...e.point);
  const angle = j * 2.399963;
  camera.position
    .setFromSphericalCoords(
      [0.143, 0.87, 2.5, 37][j % 4],
      0.3 + (Math.PI * 0.8 * (j % 11)) / 11,
      angle,
    )
    .add(target);
  camera.lookAt(target);
  camera.updateMatrixWorld();
  const frustum = new T.Frustum().setFromProjectionMatrix(
    new T.Matrix4().multiplyMatrices(
      camera.projectionMatrix,
      camera.matrixWorldInverse,
    ),
  );
  const n = clip(frustum, camera.position, active, 6);
  assert(n >= 6 && n <= ids.length && n % 3 === 0);
  assert.deepEqual(Array.from(active.slice(0, 6)), ids.slice(0, 6));
  const seen = new Set();
  for (let k = 6; k < n; k += 3) {
    assert.equal(active[k + 1], active[k] + 1);
    assert.equal(active[k + 2], active[k] + 2);
    seen.add(active[k]);
  }
  assert.equal(seen.size, (n - 6) / 3);
  for (const { i, plane, bounds } of faces) {
    if (
      !frustum.intersectsBox(bounds) ||
      plane.distanceToPoint(camera.position) <= 0
    )
      continue;
    assert(seen.has(i), "Missing face " + i + " at " + e.id);
    required++;
  }
  drawn += seen.size;
  total += faces.length;
}
assert(drawn < total / 2 && required > 4000);
console.log(
  entries.length +
    " camera positions, " +
    required +
    " front-facing candidates retained. Submitted " +
    drawn +
    " of " +
    total +
    " station triangles",
);
