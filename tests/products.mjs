import assert from "node:assert/strict";
import { decode, projectionTerms } from "../decoder.mjs";
import { trained } from "../weights.mjs";
let count = 0,
  products = 0,
  rotations = 0,
  compressed = 0,
  changed = 0;
const near = (x, y) => assert(Math.abs(x - y) < 1e-12, x + " vs " + y);
const prompt = "The future of intelligence is";
for (const attention of ["MHA", "GQA", "MQA", "MLA"])
  for (const precision of ["FP32", "FP8", "INT8", "INT4"])
    for (const position of ["RoPE", "Sinusoidal", "None"])
      for (const checkpoint of ["Trained", "Initial"]) {
        const cfg = {
          attention,
          precision,
          position,
          checkpoint,
          layout: "Paged",
          architecture: "Encoder–decoder",
        };
        const model = decode(
          prompt,
          cfg,
          decode("The future of intelligence", cfg),
        );
        assert.equal(model.reuse, 4);
        for (const net of [model, model.encoder]) {
          for (const [layer, { cache }] of net.layers.entries()) {
            for (const [token, row] of cache.entries()) {
              for (const field of [
                "Q",
                "K",
                "V",
                ...(row.latent ? ["Latent"] : []),
              ]) {
                const vector =
                  field === "Latent" ? row.latent : row[field].flat();
                for (const [k, value] of vector.entries()) {
                  const r = projectionTerms(net, layer, token, field, k);
                  const j = k % 4,
                    g = Math.floor(k / 4);
                  const rebuild = !!row.latent && ["K", "V"].includes(field);
                  assert.equal(r.reconstructed, rebuild);
                  assert.equal(r.input, rebuild ? row.latent : row.pre.output);
                  if (
                    !rebuild &&
                    net === model &&
                    checkpoint === "Trained" &&
                    field !== "Latent"
                  )
                    assert.deepEqual(
                      r.weights,
                      trained[layer + "/" + field][k],
                    );
                  const partial = r.input.map((v, i) => v * r.weights[i]);
                  products += partial.length;
                  assert.deepEqual(partial, r.terms);
                  near(
                    r.direct,
                    partial.reduce((a, b) => a + b, 0),
                  );
                  const qk = ["Q", "K"].includes(field);
                  if (qk) near(r.direct, row[field.toLowerCase() + "0"][g][j]);
                  if (qk && position === "RoPE") {
                    const angle = token / (j < 2 ? 1 : 100);
                    near(r.angle, angle);
                    assert.equal(
                      r.mate,
                      row[field.toLowerCase() + "0"][g][j ^ 1],
                    );
                    near(
                      r.before,
                      Math.cos(angle) * r.direct +
                        (j % 2 ? 1 : -1) * Math.sin(angle) * r.mate,
                    );
                    rotations++;
                  } else {
                    assert.equal(r.angle, null);
                    assert.equal(r.mate, null);
                    assert.equal(r.before, r.direct);
                  }
                  if (field === "Q" || rebuild) {
                    assert.equal(r.storage, null);
                    near(r.before, value);
                  } else {
                    assert.equal(r.storage, net.cfg.precision);
                    near(
                      r.before,
                      row.payload[k + (field === "V" ? net.groups * 4 : 0)],
                    );
                    if (net.cfg.precision === "FP32")
                      assert.equal(Math.fround(r.before), value);
                    else if (r.before !== value) changed++;
                  }
                  if (rebuild) compressed++;
                  assert.equal(r.value, value);
                  count++;
                }
              }
            }
          }
        }
      }
assert(changed > 1000);
console.log(
  count +
    " projected scalars, " +
    products +
    " input products, " +
    rotations +
    " RoPE rotations, " +
    compressed +
    " reconstructed channels and " +
    changed +
    " low precision deltas",
);
