import assert from "node:assert/strict";
import {
  BufferGeometry,
  Float32BufferAttribute,
  Frustum,
  Matrix4,
  PerspectiveCamera,
  Triangle,
  Vector3,
} from "three";
import { decode } from "../decoder.mjs";
import { masks } from "../matrix.js";
import { reflectedView } from "../mirror.mjs";
import { visibleStars, matrixStrips } from "../screen-cull.mjs";

// Arbitrary orbit angles, off-axis panel projections and the inverted
// floor camera. Verify visible pixels against independently projected
// star centers plus their full point sizes and triangle clipping planes.
const camera = new PerspectiveCamera(42, 1, 0.09, 180);
const mirror = new PerspectiveCamera();
const project = new Matrix4(),
  frustum = new Frustum();
let seed = 8101;
function rand() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}
const positions = [];
const point = new Vector3(),
  tri = new Triangle();
for (let i = 0; i < 5400; i++) {
  point
    .set(rand() - 0.5, rand() - 0.5, rand() - 0.5)
    .setLength(24 + 56 * rand());
  positions.push(...point.toArray());
}
const sky = new BufferGeometry();
sky.setAttribute("position", new Float32BufferAttribute(positions, 3));
const clipSky = visibleStars(sky);
let lit = 0,
  skyDrawn = 0,
  views = 0,
  cells = 0,
  triangles = 0,
  sent = 0;
for (const n of [1, 5, 16]) {
  const m = decode(Array.from({ length: n }, (_, i) => "t" + i).join(" "));
  const { geometry: g } = masks(new Vector3()).build(m);
  const index = g.index.array.slice();
  const clipTiles = matrixStrips(g, n, m.ranking.length, m.final.output.length);
  const drawn = new Set();
  for (let i = 0; i < 80; i++) {
    const w = i % 2 === 0 ? 1360 : 344,
      h = i % 2 === 0 ? 850 : 790;
    const c = new Vector3(29 * rand() - 15, 7 * rand() - 2, 15 * rand() - 12);
    const off = new Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).setLength(
      0.66 + rand() ** 2 * 116,
    );
    camera.position.copy(c).add(off);
    camera.lookAt(c);
    const f = 0.33 + 0.67 * rand();
    camera.setViewOffset(
      w * f,
      h * f,
      ((f - 1) * w) / 2 + (rand() - 0.5) * w * 0.38,
      ((f - 1) * h) / 2 + (rand() - 0.5) * h * 0.36,
      w,
      h,
    );
    camera.updateMatrixWorld();
    for (const v of [camera, reflectedView(camera, -4.43, mirror)]) {
      views++;
      const width = v === camera ? w : Math.ceil(w / 5),
        height = v === camera ? h : Math.ceil(h / 8);
      project.multiplyMatrices(v.projectionMatrix, v.matrixWorldInverse);
      frustum.setFromProjectionMatrix(project);
      clipSky(frustum, 8 / (height * Math.abs(v.projectionMatrix.elements[5])));
      skyDrawn += sky.drawRange.count;
      const stars = sky.index.array;
      let next = 0;
      for (let k = 0; k < 5400; k++) {
        const displayed = next < sky.drawRange.count && stars[next] === k;
        if (displayed) next++;
        point
          .fromBufferAttribute(sky.attributes.position, k)
          .applyMatrix4(project);
        if (
          Math.abs(point.x) > 1 + 7 / width ||
          Math.abs(point.y) > 1 + 7 / height ||
          Math.abs(point.z) > 1
        )
          continue;
        assert(displayed, "Missing star " + k + " in view " + views);
        lit++;
      }
      assert.equal(next, sky.drawRange.count);
      clipTiles(frustum);
      assert(g.drawRange.count % 6 === 0);
      drawn.clear();
      for (let k = 0; k < g.drawRange.count; k += 6) {
        const a = g.index.array[k];
        assert(a % 4 === 0);
        if (k) assert(g.index.array[k - 6] < a);
        for (let j = 0; j < 6; j++)
          assert.equal(g.index.array[k + j], index[(a / 4) * 6 + j]);
        drawn.add(a);
      }
      sent += g.drawRange.count / 3;
      triangles += index.length / 3;
      for (let k = 0; k < index.length; k += 3) {
        tri.a.fromBufferAttribute(g.attributes.position, index[k]);
        tri.b.fromBufferAttribute(g.attributes.position, index[k + 1]);
        tri.c.fromBufferAttribute(g.attributes.position, index[k + 2]);
        if (
          frustum.planes.some(
            (p) =>
              p.distanceToPoint(tri.a) < 0 &&
              p.distanceToPoint(tri.b) < 0 &&
              p.distanceToPoint(tri.c) < 0,
          )
        )
          continue;
        assert(drawn.has(index[k]), "Missing visible tile in view " + views);
        cells++;
      }
    }
  }
}
assert(skyDrawn < views * 5400 * 0.48 && sent < triangles * 0.71);
console.log(
  views,
  "views,",
  lit,
  "visible stars,",
  skyDrawn,
  "of",
  views * 5400,
  "submitted,",
  cells,
  "visible matrix triangles,",
  sent,
  "of",
  triangles,
  "submitted",
);
