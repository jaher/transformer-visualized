import { sourceRack, axis } from "../source-rack.mjs";
import { sockets, stamp, nose } from "../cartridge.mjs";
import { decode } from "../decoder.mjs";
import { Vector3, Ray } from "three";
import assert from "node:assert/strict";
let before = 0,
  checked = 0,
  facets = 0,
  offsets = 0,
  negatives = 0;
for (const n of [1, 2, 5, 6, 9, 12, 15, 16]) {
  const text =
    "The sky is blue a dog flies from the station and we see the world ."
      .split(" ")
      .slice(0, n)
      .join(" ");
  for (const checkpoint of ["Initial", "Trained"])
    for (const position of ["RoPE", "None", "Sinusoidal"])
      for (const raised of [false, true]) {
        const z = (i) =>
          (raised ? -11 : 0) +
          (i - (n - 1) / 2) *
            (raised ? Math.min(0.86, 5 / n) : Math.min(0.94, 6 / n));
        const full = raised
          ? decode("the", {
              checkpoint,
              position,
              architecture: "Encoder–decoder",
              source: text,
            })
          : decode(text, { checkpoint, position });
        const model = raised ? full.encoder : full;
        const slots = raised ? sourceRack(full) : sockets(model, z);
        const origin = raised ? axis : 0;
        assert.equal(slots.length, n);
        const peak = Math.max(...model.embeddings.flat().map(Math.abs));
        for (const [i, slot] of slots.entries()) {
          assert.equal(slot.center, z(i));
          const body = new Vector3(-13, origin, z(i)),
            links = new Set();
          stamp(slot, (points, params) => {
            assert.equal(points.length, params.length);
            const k = params[0][3];
            const [a, b, c] = points;
            const normal = new Vector3()
              .subVectors(b, a)
              .cross(new Vector3().subVectors(c, a));
            assert(
              normal.dot(new Vector3().subVectors(a, body)) > 0,
              "Inside-out facet " + k,
            );
            for (let j = 0; j < points.length; j++) {
              const p = points[j];
              const t = points[(j + 1) % points.length];
              const d = (p) =>
                p
                  .toArray()
                  .map((x) => x.toFixed(7))
                  .join(",");
              assert(Math.abs(p.z - slot.center) <= slot.span / 2 + 1e-12);
              assert(params[j].every(Number.isFinite));
              assert.equal(params[j][3], k);
              if (k !== 7) {
                const key = d(p) + "/" + d(t);
                const reverse = d(t) + "/" + d(p);
                assert(!links.has(key), "Duplicate edge");
                if (!links.delete(reverse)) links.add(key);
              }
            }
            facets++;
          });
          assert(!links.size, "Open shell");
          before++;
          for (const [d, cell] of slot.cells.entries()) {
            assert.deepEqual(cell.key, raised ? { query: i, channel: d } : d);
            assert.equal(cell.section, raised ? "Source input" : "Input");
            assert.equal(cell.token, raised ? 0 : i);
            assert.equal(cell.value, model.embeddings[i][d]);
            assert.equal(cell.energy, Math.abs(cell.value) / peak);
            if (cell.value !== model.input[i][d]) offsets++;
            assert.equal(cell.paint.r > cell.paint.g, cell.value < 0);
            if (cell.value < 0) negatives++;
            for (const dy of [-1, 0, 1])
              for (const dz of [-1, 0, 1]) {
                const o = new Vector3(-20, dy + origin, z(i) + dz);
                const ray = new Ray(
                  o,
                  new Vector3().subVectors(cell.p, o).normalize(),
                );
                const hit = ray.intersectBox(slot.box, new Vector3());
                assert(hit && hit.x < nose);
                assert.strictEqual(slot.resolve(hit), cell);
                checked++;
              }
          }
        }
      }
}
console.log(
  before,
  "sealed token cases,",
  facets,
  "faces,",
  checked,
  "hits,",
  offsets,
  "separate position offsets and",
  negatives,
  "negative embedding values passed",
);
