import { twinView } from "../duplex.mjs";
import { PerspectiveCamera, Vector2, Raycaster } from "three";
import { strict as assert } from "node:assert";
import { Vector3, Ray } from "three";
import { decode } from "../decoder.mjs";
import { records, shelve, roof, shelf, centerX, floor } from "../bookshelf.mjs";
import { carrierHeight } from "../carrier.mjs";
let samples = 0,
  hits = 0,
  signs = 0,
  separation = Infinity,
  rows = 0;
const near = (x, y) => assert(Math.abs(x - y) < 1e-10, x + " vs " + y);
for (const count of [1, 2, 3, 6, 10, 11, 15, 16])
  for (const norm of ["RMSNorm", "LayerNorm"])
    for (const mlp of ["SwiGLU", "MoE"]) {
      const source = Array.from({ length: count }, (_, j) => "r" + j).join(" ");
      const model = decode("the future", {
        architecture: "Encoder–decoder",
        source,
        norm,
        mlp,
      });
      const storage = records(model);
      const peak = Math.max(...model.encoder.context.flat().map(Math.abs));
      for (const [i, rec] of storage.entries()) {
        const final = model.encoder.layers.at(-1).rows[i].output;
        const mean =
          norm === "RMSNorm" ? 0 : final.reduce((a, b) => a + b) / 16;
        const divisor = Math.sqrt(
          final.reduce((sum, v) => sum + (v - mean) ** 2, 0) / 16 + 1e-5,
        );
        const { cells, z, box } = rec;
        let facets = 0;
        shelve(rec, (points, engraving, paint) => {
          const [a, b, c] = points;
          const normal = b.clone().sub(a).cross(c.clone().sub(a)).normalize();
          const center = new Vector3(centerX, (roof + floor) / 2, z);
          assert(a.clone().sub(center).dot(normal) > 0);
          assert(engraving.flat().every(Number.isFinite));
          if (engraving[0][3] === 7) {
            const midpoint = points
              .reduce((p, v) => p.add(v), new Vector3())
              .multiplyScalar(0.25);
            const hit = rec.resolve(midpoint);
            const d = hit.key.channel;
            assert.equal(hit.key.key, i);
            assert.equal(hit.key.query, 1);
            near(engraving[0][2], Math.abs(hit.value) / peak);
            assert.equal(hit.value, cells[d].value);
            near(hit.value, (final[d] - mean) / divisor);
            assert.equal(paint.g < paint.b, hit.value < 0);
            signs += +(hit.value < 0);
            for (const k of [-0.68, 0, 0.68]) {
              const start = midpoint.clone().addScaledVector(normal, 2.15);
              start.x += k;
              const ray = new Ray(
                start,
                midpoint.clone().sub(start).normalize(),
              );
              const entry = ray.intersectBox(box, new Vector3());
              assert.equal(rec.resolve(entry).key.channel, d);
              hits++;
            }
            samples++;
          }
          facets++;
        });
        assert.equal(facets, 58);
        for (const c of cells) {
          near(c.p.y, roof);
          separation = Math.min(
            separation,
            carrierHeight(c.p.x - 0.83 - 0.19, true) - 0.23 - c.p.y,
          );
          assert(c.p.z > z - 0.5 * rec.depth && c.p.z < z + 0.5 * rec.depth);
          assert(shelf(c.d) < roof && shelf(c.d) > floor);
        }
        for (const other of storage)
          if (rec !== other) assert(!rec.box.intersectsBox(other.box));
        rows++;
      }
    }
assert(separation > 0.36);
console.log(
  rows,
  "source towers,",
  samples,
  "signed surfaces,",
  signs,
  "negatives,",
  hits,
  "picks. Roof clearance",
  separation.toFixed(3),
);

// Point at the rendered roofs using integer screen coordinates.
const sizes = [
  [1360, 850],
  [344, 790],
  [320, 568],
  [812, 375],
  [768, 1024],
  [300, 640],
  [540, 720],
  [740, 810],
  [1024, 720],
  [1440, 810],
  [1720, 900],
  [780, 360],
  [568, 320],
  [932, 430],
  [760, 540],
  [1920, 1080],
];
let checks = 0;
for (let n = 1; n <= 16; n++) {
  const encoder = {
    tokens: Array(n).fill("t"),
    context: Array(n).fill(Array(16).fill(0)),
  };
  const stock = records({ encoder, tokens: ["t"] });
  for (const [w, h] of sizes) {
    const { position, offset } = twinView(w, h);
    const cam = new PerspectiveCamera(42, w / h, 0.09, 180);
    cam.position.copy(position).add(offset);
    cam.lookAt(position);
    cam.updateMatrixWorld();
    const ray = new Raycaster();
    const hits = new Set();
    for (const [i, item] of stock.entries()) {
      const projected = new Vector3(11.3, 7.01, item.z).project(cam);
      const x = Math.round(((1 + projected.x) * w) / 2),
        y = Math.round(((1 - projected.y) * h) / 2);
      ray.setFromCamera(new Vector2((2 * x) / w - 1, 1 - (2 * y) / h), cam);
      let best = null,
        first = Infinity;
      for (const rec of stock)
        for (const field of [rec.rim, rec]) {
          const contact = ray.ray.intersectBox(field.box, new Vector3());
          if (!contact) continue;
          const dist = contact.distanceTo(ray.ray.origin);
          if (dist < first) {
            best = field.resolve(contact).key.key;
            first = dist;
          }
        }
      assert.equal(best, i, [w, h, n, i, x, y].join("/"));
      const key = x + "/" + y;
      assert(!hits.has(key), "Ambiguous memory pick at " + key);
      hits.add(key);
      checks++;
    }
  }
}
console.log(checks, "rounded roof contacts across", sizes.length, "viewports");
