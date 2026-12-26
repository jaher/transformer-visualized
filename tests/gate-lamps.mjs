import assert from "node:assert/strict";
import { Box3, Triangle, Vector3, Ray } from "three";
import { bridgeArc } from "../exchange.mjs";
import { bypassPoint } from "../junctions.mjs";
import { gateLamps, crossFrame } from "../gate-lamps.mjs";
import { gateResult } from "../normalization.mjs";
import { decode } from "../decoder.mjs";

let surfaces = 0,
  facets = 0,
  picks = 0,
  negative = 0;
for (const n of [1, 5, 16])
  for (const architecture of ["Decoder", "Encoder–decoder"])
    for (const norm of ["RMSNorm", "LayerNorm"])
      for (const attention of ["MHA", "GQA", "MQA", "MLA"]) {
        const prompt = Array.from({ length: n }, (_, i) => "item" + i).join(
          " ",
        );
        const model = decode(prompt, {
          architecture,
          source: Array.from({ length: 17 - n }, (_, i) => "src" + i).join(" "),
          norm,
          attention,
          precision: "INT4",
          mlp: "MoE",
        });
        for (const source of model.encoder ? [false, true] : [false])
          for (let l = 0; l < 3; l++)
            for (const site of !source && model.encoder ? [0, 1, 2] : [0, 1]) {
              const stack = source ? model.encoder : model;
              const base = gateResult(stack, l, stack.tokens.length - 1, site);
              const peak = Math.max(
                1,
                ...base.input.map(Math.abs),
                ...base.stat.output.map(Math.abs),
              );
              const faces = gateLamps(model, l, site, source);
              assert.equal(faces.length, 6);
              const counts = Array(16).fill(0);
              for (const face of faces) {
                const { lamps, normal, box } = face;
                assert.equal(lamps.length, 8);
                surfaces++;
                for (const lamp of lamps) {
                  const {
                    center,
                    vertices,
                    values,
                    key: { channel: d },
                  } = lamp;
                  counts[d]++;
                  assert.equal(lamp.key.site, site);
                  assert.equal(lamp.before, base.input[d]);
                  assert.equal(lamp.after, base.stat.output[d]);
                  assert.equal(lamp.token, n - 1);
                  assert.equal(lamp.l, l);
                  assert.equal(lamp.head, 0);
                  assert.equal(
                    lamp.section,
                    source ? "Encoder norm" : "Normalization",
                  );
                  if (source) assert.equal(lamp.key.query, 16 - n);
                  assert(
                    new Triangle(...vertices.slice(0, 3))
                      .getNormal(new Vector3())
                      .distanceTo(normal) < 1e-12,
                  );
                  assert(box.containsPoint(center));
                  for (let i = 0; i < 4; i++) {
                    const [u, v, r, s] = values[i];
                    assert(Math.abs(r * peak - lamp.before) < 1e-12);
                    assert(Math.abs((s - 12) * peak - lamp.after) < 1e-12);
                    assert(s >= 11 && s <= 13);
                    assert(Math.abs(r) <= 1);
                    assert(Math.abs(v) === 1 && Math.abs(u) === 1);
                  }
                  if (lamp.after < 0) negative++;
                  facets++;
                  for (const aiming of [center, ...vertices])
                    for (const skew of [-0.58, 0, 0.58]) {
                      const p = center.clone().lerp(aiming, 0.97);
                      const origin = p.clone().add(normal);
                      origin[site === 2 ? "x" : "z"] += skew;
                      const ray = new Ray(
                        origin,
                        p.clone().sub(origin).normalize(),
                      );
                      const v = ray.intersectBox(box, new Vector3());
                      assert(v.distanceTo(p) < 1e-12);
                      assert(
                        Math.abs(face.contact(ray) - v.distanceTo(origin)) <
                          1e-10,
                      );
                      assert.equal(face.resolve(v), lamp);
                      ray.direction.negate();
                      assert.equal(face.contact(ray), Infinity);
                      picks++;
                    }
                }
              }
              assert(counts.every((x) => x === 3));
            }
      }
// Conservative envelope around the glass, chamfers, plaque and pulse
// trails. Check every retrieval ribbon where it crosses the gate plane.
let min = Infinity,
  clear = 0;
for (let l = 0; l < 3; l++) {
  const { x, y, z, scale: s } = crossFrame(l);
  const box = new Box3().setFromCenterAndSize(
    new Vector3(x, y, z),
    new Vector3(7.3 * s, 6.24 * s + 0.22, 0.52),
  );
  const check = (p, r) => {
    const gap = box.distanceToPoint(p) - r;
    min = Math.min(min, gap);
    assert(gap > 0.45, JSON.stringify({ l, p, gap }));
    clear++;
  };
  for (let h = 0; h < 4; h++) {
    for (const w of [0, 0.05, 0.5, 1]) {
      for (const shift of [-0.3, 0, 0.3]) {
        const arc = bridgeArc(x - 1.675 + 0.52 + h * 0.77, shift, w);
        for (let i = 0; i <= 240; i++) check(arc(i / 240), 0.021 + 0.094 * w);
      }
    }
    for (let i = 0; i <= 1000; i++)
      check(new Vector3(...bypassPoint(i / 1000, h, -1)), 0.052);
  }
}
console.log(clear, "bridge and residual clearances, minimum", min.toFixed(4));
console.log(
  surfaces,
  "gate strips,",
  facets,
  "paired lights,",
  negative,
  "negative outputs,",
  picks,
  "angled contacts and normals passed",
);
