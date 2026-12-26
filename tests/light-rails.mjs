import assert from "node:assert/strict";
import { BoxGeometry, Vector3 } from "three";
import { railFaces } from "../light-rails.mjs";

// Compare every vertex, in order, to the original geometry. A reversed
// triangle would reopen the strip from one side when back faces are culled.
const box = new BoxGeometry(),
  position = box.attributes.position;
assert.equal(railFaces.length, box.index.count);
assert.equal(new Set(railFaces).size, 8);
const actual = new Vector3(),
  desired = new Vector3();
for (let i = 0; i < railFaces.length; i++) {
  assert(railFaces[i] >= 0 && railFaces[i] < 8);
  actual.fromBufferAttribute(position, railFaces[i]);
  desired.fromBufferAttribute(position, box.index.getX(i));
  assert(actual.equals(desired), "rail vertex " + i);
}
console.log(
  "All 36 triangle indices match the six source faces using eight vertices",
);
