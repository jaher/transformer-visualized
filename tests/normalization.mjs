import assert from "node:assert/strict";
import { decode } from "../decoder.mjs";
import { sequence } from "../trace.mjs";
import { gateResult, gateX } from "../normalization.mjs";
let gates = 0,
  coordinates = 0,
  channels = 0;
const near = (a, b) => assert(Math.abs(a - b) < 1e-12);
for (const n of [1, 5, 16])
  for (const architecture of ["Decoder", "Encoder–decoder"])
    for (const norm of ["LayerNorm", "RMSNorm"])
      for (const attention of ["MHA", "GQA", "MQA", "MLA"])
        for (const mlp of ["SwiGLU", "MoE"]) {
          const cfg = { architecture, norm, attention, mlp, precision: "INT4" };
          const words = Array.from({ length: n }, (_, i) => "s" + i);
          const model = decode(
            words.join(" "),
            cfg,
            n === 1 ? null : decode(words.slice(0, -1).join(" "), cfg),
          );
          for (const net of [model, model.encoder].filter(Boolean)) {
            const ops = sequence(model, net === model.encoder).filter(
              (x) => x.section === "Normalization",
            );
            for (let l = 0; l < 3; l++)
              for (let t = 0; t < net.tokens.length; t++) {
                const r = net.layers[l].rows[t];
                assert.equal(gateResult(net, l, t, 2).site, r.cross ? 2 : 0);
                for (const site of r.cross ? [0, 2, 1] : [0, 1]) {
                  const { input, stat, divisor, center } = gateResult(
                    net,
                    l,
                    t,
                    site,
                  );
                  const expected =
                    site === 0
                      ? l
                        ? net.layers[l - 1].rows[t].output
                        : net.input[t]
                      : site === 1
                        ? r.residual
                        : r.selfResidual;
                  assert.deepEqual(input, expected);
                  const op = ops.find(
                    (x) => Math.abs(x.x - gateX(l, site)) < 1e-8,
                  );
                  assert(op && op.layer === l);
                  assert.equal(op.site, site);
                  coordinates++;
                  const mean =
                    norm === "RMSNorm" ? 0 : input.reduce((a, b) => a + b) / 16;
                  const sd = Math.sqrt(
                    input.reduce((s, v) => s + (v - mean) ** 2, 0) / 16 + 1e-5,
                  );
                  near(divisor, sd);
                  near(center, mean);
                  for (let i = 0; i < 16; i++) {
                    near(stat.output[i], (input[i] - mean) / sd);
                    assert.equal(stat.output[i], op.values[t][i]);
                    channels++;
                  }
                  gates++;
                }
              }
          }
        }
console.log(
  gates,
  "site and token combinations,",
  coordinates,
  "gate positions,",
  channels,
  "channels matched across both stacks",
);
