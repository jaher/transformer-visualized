import assert from "node:assert/strict";
import { decode, rotate, dot, softmax, sample } from "../decoder.mjs";
const close = (a, b) => assert(Math.abs(a - b) < 1e-9);
const x = [1, 2, 3, 4],
  r = rotate(x, 9);
close(dot(x, x), dot(r, r));
close(softmax([2000, 2000])[0], 0.5);
for (const attention of ["MHA", "GQA", "MQA", "MLA"])
  for (const norm of ["LayerNorm", "RMSNorm"])
    for (const mask of ["Causal", "Window 4"])
      for (const mlp of ["MoE", "SwiGLU"]) {
        const cfg = { attention, norm, mask, mlp };
        const a = decode("a b c d e", cfg),
          b = decode("a b c d e f", cfg, a);
        assert.equal(b.reuse, 5);
        assert.deepEqual(b.layers, decode("a b c d e f", cfg).layers);
        close(
          b.probabilities.reduce((x, y) => x + y),
          1,
        );
        assert.equal(sample(b, 0), b.ranking[0].token);
        for (const { rows, cache } of b.layers)
          rows.forEach((row, i) => {
            row.heads.forEach(({ weights, group, scores }, h) => {
              close(
                weights.reduce((x, y) => x + y),
                1,
              );
              weights.forEach((w, j) => {
                if (j > i || (mask === "Window 4" && i - j >= 4))
                  assert.equal(w, 0);
                else
                  close(scores[j], dot(cache[i].Q[h], cache[j].K[group]) / 2);
              });
            });
            row.product.forEach((v, d) =>
              close(
                v,
                (row.up[d] * row.gate[d]) / (1 + Math.exp(-row.gate[d])),
              ),
            );
            assert.equal(
              row.expert,
              row.routing.indexOf(Math.max(...row.routing)),
            );
            assert.equal(row.downWeights.length, 16);
            row.downWeights.forEach((w, d) => {
              assert.equal(w.length, 32);
              close(dot(w, row.product) * row.routing[row.expert], row.down[d]);
            });
            row.output.forEach((v, d) =>
              close(v, row.residual[d] + row.down[d]),
            );
          });
      }
console.log(
  "32 decoder configurations and incremental cache equivalence passed",
);
import {
  allocate,
  read,
  write,
  packFP8,
  unpackFP8,
  precisionTrace,
} from "../cache.mjs";
for (const precision of ["FP32", "FP8", "INT8", "INT4"]) {
  const store = allocate(5, 4, { layout: "Paged", precision });
  const values = [-1, 0.37, -0.5, 1];
  write(store, 4, values);
  const packet = read(store, 4);
  packet.values.forEach((v, i) =>
    assert(
      Math.abs(v - values[i]) <=
        packet.scale * (precision === "FP8" ? 16.0001 : 0.500001),
    ),
  );
  if (precision === "INT4") assert.equal(store.stride, 6);
  for (const attention of ["MHA", "GQA", "MQA", "MLA"])
    for (const position of ["RoPE", "Sinusoidal", "None"]) {
      const config = { precision, attention, position, layout: "Paged" };
      const a = decode("dawn in the sky", config);
      const b = decode("dawn in the sky today", config, a);
      const dense = decode("dawn in the sky today", {
        ...config,
        layout: "Dense",
      });
      assert.deepEqual(b.logits, dense.logits);
      assert.equal(a.layers[0].store.pages[0], b.layers[0].store.pages[0]);
      assert.equal(b.layers[0].store.pages.length, 2);
      assert.deepEqual(
        b.layers,
        decode("dawn in the sky today", config).layers,
      );
      if (precision !== "FP32")
        assert.notDeepEqual(
          b.logits,
          decode("dawn in the sky today", { ...config, precision: "FP32" })
            .logits,
        );
    }
}
assert.equal(decode("😄 + 𐐀").tokens.length, 3);
console.log(
  "48 KV precision / position / sharing cases match dense and paged outputs",
);
const dual = { architecture: "Encoder–decoder", source: "Reach for the stars" };
const seq = decode("we learn", dual);
assert.equal(seq.encoder.context.length, 4);
assert.notDeepEqual(
  seq.logits,
  decode("we learn", { ...dual, source: "Open the door" }).logits,
);
const seq2 = decode("we learn to", dual, seq);
assert.equal(seq2.encoder, seq.encoder);
assert.deepEqual(seq2.layers, decode("we learn to", dual).layers);
for (const { rows } of seq.encoder.layers)
  assert(rows[0].heads.every((h) => h.weights.at(-1) > 0));
for (const { rows, memory } of seq.layers)
  for (const row of rows) {
    row.cross.heads.forEach(({ q, weights, scores, value }, h) => {
      close(
        weights.reduce((a, b) => a + b),
        1,
      );
      weights.forEach((w, i) => close(scores[i], dot(q, memory[i].K[h]) / 2));
      value.forEach((v, d) =>
        close(
          v,
          weights.reduce((s, w, i) => s + w * memory[i].V[h][d], 0),
        ),
      );
    });
    row.residual.forEach((v, d) =>
      close(v, row.selfResidual[d] + row.cross.update[d]),
    );
  }
console.log(
  "Bidirectional source, cross-attention and fixed source reuse passed",
);

import { distribution } from "../decoder.mjs";
const base = decode("The future of intelligence is");
for (const T of [0.25, 0.5, 1, 1.25, 2.5]) {
  const updated = decode("The future of intelligence is", { temperature: T });
  assert.deepEqual(updated.logits, base.logits);
  assert.deepEqual(updated.ranking, distribution(base, T).ranking);
  updated.logits.forEach((value, j) => {
    close(value, dot(updated.unembedding[j], updated.final.output));
    close(
      updated.probabilities[j],
      Math.exp(value / T) /
        updated.logits.reduce((sum, v) => sum + Math.exp(v / T), 0),
    );
  });
  let left = 0;
  for (const { p, token } of updated.ranking) {
    assert.equal(sample(updated, left + p / 2), token);
    left += p;
  }
  close(left, 1);
}
assert.throws(() => distribution(base, 0), RangeError);
assert.throws(() => distribution(base, NaN), RangeError);
console.log(
  "19 unembedding dot products, probabilities and sampling boundaries at five temperatures passed",
);

import { angles, norm } from "../decoder.mjs";
for (let i = 0; i < 16; i++) assert.deepEqual(angles(4, i), [i, i / 100]);
for (const position of ["Sinusoidal", "RoPE", "None"]) {
  const view = decode("one two three four five six seven", { position });
  view.tokens.forEach((_, i) =>
    view.input[i].forEach((v, j) => {
      const phi = i / 10000 ** ((2 * Math.floor(j / 2)) / 16);
      const wave =
        position === "Sinusoidal" ? (j % 2 ? Math.cos(phi) : Math.sin(phi)) : 0;
      close(view.offsets[i][j], wave);
      close(view.embeddings[i][j] + wave, v);
    }),
  );
}
for (const kind of ["LayerNorm", "RMSNorm"]) {
  for (const x of [
    [-0.25, 0.01, 0.94, 1.1],
    [3, 3, 3, 3],
    [0, 0, 0, 0],
  ]) {
    const stats = norm(x, kind);
    const center =
      kind === "LayerNorm" ? x.reduce((a, b) => a + b, 0) / x.length : 0;
    const variance =
      x.reduce((sum, v) => sum + (v - center) ** 2, 0) / x.length;
    x.forEach((v, i) =>
      close(stats.output[i], (v - center) / Math.sqrt(variance + 0.00001)),
    );
  }
}
console.log(
  "Position rings, all sinusoidal offsets and normalized channels passed",
);

for (let b = 0; b < 256; b++) {
  const f = unpackFP8(b);
  if ((b & 127) === 127) {
    assert(Number.isNaN(f));
    continue;
  }
  assert.equal(packFP8(f), b);
  if ((b & 127) < 126) {
    const midway = (f + unpackFP8(b + 1)) * 0.5;
    assert.equal(packFP8(midway), b + (b % 2));
  }
}
assert.equal(packFP8(-0), 128);
assert.equal(unpackFP8(1), 2 ** -9);
assert.equal(unpackFP8(8), 2 ** -6);
assert.equal(unpackFP8(0x38), 1);
assert.equal(unpackFP8(126), 448);
assert.equal(packFP8(Infinity), 126);
assert.equal(packFP8(-9e8), 254);
assert(Number.isNaN(unpackFP8(packFP8(NaN))));
for (const precision of ["FP32", "FP8", "INT8", "INT4"]) {
  const m = decode("a b c d e f", { precision, layout: "Paged" });
  for (const layer of m.layers) {
    const { store } = layer;
    const t = precisionTrace(layer, 5);
    close(Math.abs(t.errors[t.d]), t.maximum);
    close(Math.sqrt(dot(t.errors, t.errors) / store.width), t.rmse);
    for (let d = 0; d < store.width; d++) {
      const sample = precisionTrace(layer, 5, d);
      const code = parseInt(sample.binary, 2);
      const value = sample.packet.values[d];
      assert.equal(sample.binary.length, store.bits);
      if (precision === "INT4" || precision === "INT8") {
        const mask = 1 << (store.bits - 1);
        close(((code ^ mask) - mask) * sample.packet.scale, value);
        assert.equal(store.pages[1][sample.pageByte], sample.raw);
      } else if (precision === "FP8") {
        close(unpackFP8(code) * sample.packet.scale, value);
        close(
          sample.packet.scale,
          Math.fround(Math.max(...sample.reference.map(Math.abs)) / 448),
        );
        assert.equal(code, packFP8(sample.reference[d] / sample.packet.scale));
        assert.equal(store.pages[1][sample.pageByte], code);
      } else {
        const bytes = new DataView(store.pages[1].buffer);
        assert.equal(bytes.getUint32(sample.pageByte, true), code);
        assert.equal(value, Math.fround(sample.reference[d]));
      }
    }
  }
}
console.log(
  "All 256 E4M3FN codes, adjacent midpoints, saturation and per-scalar storage traces passed",
);

for (const position of ["RoPE", "Sinusoidal", "None"]) {
  const m = decode("雪 🌱 ! 雪", { position });
  assert.deepEqual(m.tokens, ["雪", "🌱", "!", "雪"]);
  assert.equal(m.tokenCount, 4);
  assert.deepEqual(m.embeddings[0], m.embeddings[3]);
  m.tokens.forEach((_, t) =>
    m.input[t].forEach((x, d) => {
      const phase = t / 10000 ** ((2 * Math.floor(d / 2)) / 16);
      const offset =
        position === "Sinusoidal"
          ? d % 2
            ? Math.cos(phase)
            : Math.sin(phase)
          : 0;
      close(m.offsets[t][d], offset);
      close(x, m.embeddings[t][d] + offset);
    }),
  );
}
const large = decode(Array.from({ length: 21 }, (_, i) => "t" + i).join(" "));
assert.equal(large.tokenCount, 21);
assert.equal(large.tokens.length, 16);
assert.equal(large.tokens[0], "t5");
assert.equal(decode("").tokenCount, 0);
assert.deepEqual(decode(" ").tokens, ["∅"]);
console.log(
  "Unicode token boundaries, truncation, repeated embeddings and position sums passed",
);
