import assert from "node:assert/strict";
import { decode } from "../decoder.mjs";
import { readoutPaths, arrive } from "../arrival.mjs";
import { maxPulses, stepsPerPulse, stride } from "../exchange.mjs";
const out = new Float32Array(maxPulses * stepsPerPulse * stride);
const close = (x, y) => assert(Math.abs(x - y) < 1e-11, x + " vs " + y);
let samples = 0,
  columns = 0,
  phases = 0;
for (const checkpoint of ["Initial", "Trained"])
  for (const architecture of ["Decoder", "Encoder–decoder"])
    for (const heightScale of ["Linear", "Root"])
      for (const temperature of [0.05, 1, 1.8])
        for (const mlp of ["SwiGLU", "MoE"]) {
          const m = decode("The future of intelligence is", {
            checkpoint,
            architecture,
            mlp,
            temperature,
            attention: "GQA",
          });
          m.heightScale = heightScale;
          const paths = readoutPaths(m);
          assert.equal(paths.tiles.length, 304);
          assert.equal(paths.ports.length, 19);
          assert.equal(paths.state.length, 16);
          const logit = paths.ports.map(({ port }, i) => {
            columns++;
            const terms = paths.tiles.filter((t) => t.rank === i);
            assert.equal(terms.length, 16);
            terms.forEach((t, d) => {
              close(t.z, port);
              close(t.y, paths.state[d].y);
            });
            const sum = terms.reduce((x, t) => x + t.value, 0);
            close(sum, m.logits[m.vocab.indexOf(m.ranking[i].token)]);
            return sum;
          });
          const max = Math.max(...logit),
            peak = Math.max(...logit.map(Math.abs));
          const numerators = logit.map((x) =>
            Math.exp((x - max) / temperature),
          );
          const total = numerators.reduce((a, b) => a + b);
          paths.ports.forEach(({ logit: score, top, p, xz }, i) => {
            close(score, logit[i]);
            close(top, 2.765 + (0.322 * score) / peak);
            close(p, numerators[i] / total);
            close(
              xz.height,
              7.1 * numerators[i] ** (heightScale === "Root" ? 0.5 : 1),
            );
          });
          for (const label of ["Final norm", "Logits", "Sampling"]) {
            const step = { label, section: "Output" };
            assert.equal(
              arrive(
                { step: { ...step, source: true }, phase: 0.3 },
                paths,
                out,
              ),
              0,
            );
            for (const phase of [0, 0.155, 0.36, 0.651, 0.66, 0.798, 0.939, 1])
              for (const lift of [0, 0.39, 1]) {
                const n = arrive({ step, phase }, paths, out, lift);
                assert(n > 0 && n * stride <= out.length);
                for (let i = 0; i < n * stride; i++)
                  assert(Number.isFinite(out[i]));
                for (let i = 0; i < n; i++) {
                  const k = i * stride;
                  assert(out[k + 5] >= 0 && out[k + 5] <= 1);
                  assert(out[k + 4] > 0);
                  assert([4, 5, 6, 7].includes(out[k + 12]));
                  assert(out[k + 7] + out[k + 8] + out[k + 9] < 3.6);
                }
                phases++;
                samples += n;
              }
          }
        }
console.log(
  columns,
  "logits matched independently summed products, signed bars, stable softmax and heights.",
  samples,
  "computed path samples checked over",
  phases,
  "frames.",
);
