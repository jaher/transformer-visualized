import assert from "node:assert/strict";
import { Vector3 } from "three";
import { decode } from "../decoder.mjs";
import { sequence } from "../trace.mjs";
import { gateResult } from "../normalization.mjs";
import { mountGates } from "../gate-lamps.mjs";
import { gatePoint, raisedGate, normalizePulse } from "../norm-motion.mjs";
import { stepsPerPulse, stride, maxPulses } from "../exchange.mjs";
let traces = 0,
  segments = 0,
  points = 0,
  excluded = 0,
  high = 0;
const close = (x, y) => assert(Math.abs(x - y) < 0.000002, x + " vs " + y);
const out = new Float32Array(stepsPerPulse * maxPulses * stride);
for (const n of [1, 5, 16])
  for (const norm of ["RMSNorm", "LayerNorm"])
    for (const attention of ["GQA", "MLA"]) {
      const words = Array.from({ length: n }, (_, j) => "t" + j);
      const cfg = {
        source: words.join(" "),
        norm,
        attention,
        architecture: "Encoder–decoder",
        precision: "INT4",
        mlp: "MoE",
      };
      const old = n > 1 ? decode(words.slice(0, -1).join(" "), cfg) : null;
      for (const m of [
        decode(words.join(" "), cfg),
        ...(old ? [decode(words.join(" "), cfg, old)] : []),
      ]) {
        for (const src of [false, true]) {
          const net = src ? m.encoder : m;
          const rows = sequence(m, src);
          const lamps = net.layers.map((_, l) =>
            mountGates(m, l, () => {}, [], src),
          );
          for (const step of rows.filter(
            (r) => r.section === "Normalization",
          )) {
            const { layer: l, site } = step;
            const list = [null];
            if (!src)
              for (const i of new Set([0, n - 1]))
                list.push(raisedGate(m, l, i, site));
            for (const face of list) {
              const t = face ? face.token : n - 1;
              const gate = gateResult(net, l, t, site);
              const tracks = face ? face.tracks : lamps[l][site];
              for (const tr of tracks ?? []) {
                const d = tr.channel;
                assert.equal(tr.before, gate.input[d]);
                assert.equal(tr.after, step.values[t][d]);
                // Opposite ends of the inter-bar arc meet both stems.
                for (const [u, p] of [
                  [0, tr.a],
                  [0.28, tr.b],
                  [0.72, tr.c],
                  [1, tr.d],
                ]) {
                  assert(gatePoint(tr, u).distanceTo(p) < 1e-12);
                  for (const e of [-1e-9, 1e-9])
                    assert(gatePoint(tr, u + e).distanceTo(p) < 1e-7);
                }
                const roof = !face && Math.abs(tr.arch.y) > 0.01;
                const axis = roof ? (site === 2 ? "z" : "x") : "y";
                const reverse = roof && site === 2 ? -1 : 1;
                const span = face
                  ? 1.44
                  : (roof ? 0.126 : 0.129) *
                    (src ? 0.891 : site === 2 ? 0.595 : 1) *
                    0.795;
                const scale =
                  span /
                  Math.max(
                    1,
                    ...gate.input.map(Math.abs),
                    ...gate.stat.output.map(Math.abs),
                  );
                close(tr.b[axis] - tr.a[axis], reverse * scale * tr.before);
                close(tr.d[axis] - tr.c[axis], reverse * scale * tr.after);
                close(tr.a.distanceTo(tr.b), Math.abs(scale * tr.before));
                close(tr.c.distanceTo(tr.d), Math.abs(scale * tr.after));
                segments++;
              }
              for (let f = 0; f <= 20; f++) {
                const phase = f / 20,
                  lift = face ? 0.5 + phase * 0.5 : 0;
                const length = normalizePulse(
                  { step, phase },
                  lamps,
                  face,
                  lift,
                  out,
                );
                traces++;
                high = Math.max(high, length);
                if (!tracks || !f || f === 20 || t < step.skip) {
                  assert.equal(length, 0);
                  if (t < step.skip) excluded++;
                  continue;
                }
                const v = new Vector3();
                for (let j = 0; j < length * stride; j += stride) {
                  const u = out[j + 5],
                    d = out[j + 11],
                    input = out[j + 12] === 21;
                  assert.equal(out[j + 3], -8);
                  assert.equal(out[j + 10], t);
                  assert(out[j + 4] > 0);
                  close(
                    out[j + 6],
                    input ? gate.input[d] : gate.stat.output[d],
                  );
                  const local = v.fromArray(out, j);
                  if (face) local.sub(face.origin).multiplyScalar(1 / lift);
                  assert(
                    tracks.some(
                      (r) =>
                        r.channel === d &&
                        gatePoint(r, u).distanceTo(local) < 5e-6,
                    ),
                  );
                  points++;
                }
              }
            }
          }
        }
      }
    }
console.log(
  traces,
  "normalization frames,",
  segments,
  "paths,",
  points,
  "samples,",
  excluded,
  "reused selections excluded, peak",
  high,
);
