import assert from "node:assert/strict";
import { Triangle, Vector3, Ray } from "three";
import { gateLamps } from "../gate-lamps.mjs";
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
            for (let site = 0; site < 2; site++) {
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
                  assert.equal(
                    new Triangle(...vertices.slice(0, 3))
                      .getNormal(new Vector3())
                      .dot(normal),
                    1,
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
                      origin.z += skew;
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
