import assert from "node:assert/strict";
import { decode } from "../decoder.mjs";
import { cylinders } from "../reactor.mjs";
import { feeds, charge } from "../gating.mjs";
import { stride, stepsPerPulse, maxPulses } from "../exchange.mjs";
const output = new Float32Array(stride * stepsPerPulse * maxPulses);
const near = (a, b, e = 2e-5) => assert(Math.abs(a - b) <= e, a + " vs " + b);
let count = 0,
  cycles = 0,
  matched = 0;
for (const mlp of ["SwiGLU", "MoE"])
  for (const architecture of ["Decoder", "Encoder–decoder"])
    for (const attention of ["MHA", "GQA", "MQA", "MLA"]) {
      const model = decode("The future of intelligence is", {
        mlp,
        architecture,
        attention,
      });
      const token = model.tokens.length - 1;
      const trace = model.layers.map(({ rows }, l) =>
        feeds(rows[token], l, cylinders(rows[token], l, token)),
      );
      for (const [layer, paths] of trace.entries()) {
        const row = model.layers[layer].rows[token];
        const step = {
          layer,
          section: "Feed-forward",
          tokens: model.tokens,
          skip: token,
        };
        const map = new Map(
          paths.map((item) => [[item.b, item.d, item.kind].join("/"), item]),
        );
        assert.equal(paths.length, map.size);
        assert.equal(paths.length, mlp === "MoE" ? 128 : 126);
        for (const path of paths) {
          const { kind, b, d, point, start, end } = path;
          const value =
            kind === 3
              ? row.routing[row.expert]
              : kind === 2 && b === 0
                ? row.gate[d] / (1 + Math.exp(-row.gate[d]))
                : kind === 2 && b === 2
                  ? row.product[d] *
                    row.downWeights[path.key.index][d] *
                    row.routing[row.expert]
                  : [row.gate, row.up, row.product, row.down][b][d];
          near(value, path.value, 1e-10);
          if (kind === 1) {
            const a = map.get([b, d, 0].join("/"));
            near(
              point(b < 2 ? 0 : 1).distanceTo(a.point(b < 2 ? 1 : 0)),
              0,
              1e-9,
            );
            near(b < 2 ? a.end : a.start, b < 2 ? start : end, 1e-9);
          }
          if (kind === 2) {
            const a = map.get([b, d, 1].join("/"));
            const i = b === 2 ? 3 : 2;
            const z = map.get([i, b === 2 ? path.key.index : d, 1].join("/"));
            near(point(0).distanceTo(a.point(b === 2 ? 0 : 1)), 0);
            near(point(1).distanceTo(z.point(0)), 0);
          }
          matched++;
        }
        for (const i of Array.from({ length: 101 }, (_, i) => i)) {
          const phase = i / 100;
          const n = charge({ step, phase }, trace, output);
          for (let j = 0; j < n; j++) {
            const k = j * stride,
              tag = Array.from(output.slice(k + 10, k + 13)).join("/");
            const path = map.get(tag);
            assert(path && phase >= path.start && phase < path.end);
            const t = output[k + 5],
              v = path.point(t);
            near(output[k + 6], path.value);
            near(output[k], v.x);
            near(output[k + 1], v.y);
            near(output[k + 2], v.z);
            for (const c of output.slice(k + 7, k + 10))
              assert(c >= 0 && Number.isFinite(c));
            count++;
          }
          for (const override of [
            { source: true },
            { skip: token + 1 },
            { section: "Residual" },
          ])
            assert.equal(
              charge({ step: { ...step, ...override }, phase }, trace, output),
              0,
            );
          cycles++;
        }
      }
    }
console.log(
  count,
  "particle samples on",
  matched,
  "leads and cells over",
  cycles,
  "timeline positions",
);
