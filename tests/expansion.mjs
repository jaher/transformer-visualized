import assert from "node:assert/strict";
import * as T from "three";
import { decode, dot } from "../decoder.mjs";
import { banks, cylinders, intersectCell, sides } from "../reactor.mjs";
import { cellMesh } from "../alloy.mjs";
const close = (a, b, limit = 1e-11) =>
  assert(Math.abs(a - b) < limit, a + " ≠ " + b);
let count = 0,
  paths = 0,
  n = 0,
  tested = 0,
  hits = 0,
  visible = 0,
  total = 0;
const rows = [];
for (const checkpoint of ["Initial", "Trained"])
  for (const architecture of ["Decoder", "Encoder–decoder"])
    for (const mlp of ["MoE", "SwiGLU"])
      for (const attention of ["MHA", "MQA", "MLA", "GQA"]) {
        const m = decode("The future of intelligence is", {
          checkpoint,
          architecture,
          mlp,
          attention,
        });
        for (const [l, layer] of m.layers.entries()) {
          for (const [t, r] of layer.rows.entries()) {
            const set = cylinders(r, l, t);
            if (n++ % 37 === 0) rows.push(set);
            assert.equal(set.length, 112);
            for (const c of set) {
              const bank = r[banks[c.b][0]];
              close(c.value, bank[c.d]);
              const peak = Math.max(...bank.map(Math.abs));
              close(c.strength, Math.abs(c.value) / peak);
              close((Math.abs(c.tip - c.base) - 0.37) / 1.79, c.strength);
              assert.equal(c.token, t);
              assert.equal(c.l, l);
              assert(
                c.tip < 3.28 &&
                  c.tip > -2.761 &&
                  Math.abs(c.z) + c.depth < 3.19,
              );
              count++;
            }
            for (const side of [-1, 1]) {
              const cluster = set.filter((c) => c.active && c.side === side);
              assert.equal(cluster.length, 4);
              const [g, u, p, d] = cluster;
              const { neuron, index } = p.key;
              for (const c of cluster) assert.deepEqual(c.key, p.key);
              close((g.value * u.value) / (1 + Math.exp(-g.value)), p.value);
              assert.equal(d.d, index);
              const w = r.downWeights[index];
              close(dot(w, r.product) * r.routing[r.expert], d.value);
              const start = side === 1 ? 0 : 16;
              const weight = Math.abs(w[neuron] * p.value);
              for (let j = start; j < start + 16; j++)
                assert(weight >= Math.abs(w[j] * r.product[j]));
              paths++;
            }
          }
        }
      }
// Compare mathematical hit distances against actual indexed triangles,
// including hits through the narrow gaps in the surrounding box.
const home = new T.Vector3(),
  pos = new T.Vector3();
const pointer = new T.Raycaster(),
  destination = new T.Vector3();
for (const cells of rows) {
  for (const [i, cell] of cells.entries()) {
    const clippers = [];
    const mesh = cellMesh([cell], new T.MeshBasicMaterial(), clippers);
    const geometry = mesh.geometry;
    const data = geometry.getAttribute("charge");
    assert.equal(data.count, 4 * sides + 2);
    for (let j = 0; j < data.count; j++) {
      close(data.getX(j), cell.strength, 1e-6);
      assert.equal(data.getY(j), +(cell.value < 0));
      assert.equal(data.getZ(j), +cell.active);
    }
    const size = geometry.index.count;
    for (let k = 0; k < 9; k++) {
      const phi = i * 0.651 + k * 2.398;
      home.set(cell.x, cell.y, cell.z);
      pos
        .set(
          0.35 * Math.cos(phi),
          k === 0 ? 2 : 0.08 * Math.sin(phi * 2),
          0.37 * Math.sin(phi),
        )
        .add(home);
      const off = k < 2 ? 0 : k / 8;
      destination
        .set(off * cell.w * Math.sin(phi), 0, off * cell.depth * Math.cos(phi))
        .add(home);
      pointer.set(pos, destination.sub(pos).normalize());
      const d = intersectCell(cell, pointer.ray);
      const hit = pointer.intersectObject(mesh)[0];
      assert.equal(!!hit, Number.isFinite(d));
      if (hit) {
        close(hit.distance, d, 0.00001);
        hits++;
      }
      tested++;
    }
    // Every front-facing triangle must survive all software culling.
    const original = geometry.index.array.slice(),
      a = new T.Vector3(),
      b = new T.Vector3(),
      c = new T.Vector3();
    for (let k = 0; k < 9; k++) {
      pos.set(7 * Math.cos(k), k % 2 === 0 ? 4 : -4, 7 * Math.sin(k)).add(home);
      clippers[0]({ intersectsBox: () => true }, pos);
      const len = geometry.drawRange.count;
      total += size / 3;
      visible += len / 3;
      const indices = new Set();
      for (let j = 0; j < len; j += 3)
        indices.add(geometry.index.array.slice(j, j + 3).join(","));
      for (let j = 0; j < size; j += 3) {
        const load = (t, n) =>
          t.fromBufferAttribute(geometry.attributes.position, original[j + n]);
        load(a, 0);
        load(b, 1);
        load(c, 2);
        const norm = b.sub(a).cross(c.sub(a));
        if (norm.dot(destination.subVectors(pos, a)) > 1e-8)
          assert(indices.has(original.slice(j, j + 3).join(",")));
      }
    }
  }
}
assert(hits > 2000 && hits < tested && visible < 0.6 * total);
console.log(
  count,
  "activations,",
  paths,
  "routed paths,",
  hits,
  "hits in",
  tested,
  "rays,",
  visible,
  "of",
  total,
  "triangles retained",
);
