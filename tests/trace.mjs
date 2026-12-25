import assert from "node:assert/strict";
import { decode } from "../decoder.mjs";
import { playback, sequence } from "../trace.mjs";

const prompt = "Signals across 3 layers";
function check(model, source) {
  const net = source ? model.encoder : model;
  const rows = sequence(model, source);
  const take = (values, name) => {
    const step = rows.shift();
    assert(step.label.includes(name), step.label);
    assert.deepEqual(step.values, values);
    for (const row of step.values) {
      assert.equal(row.length, 16);
      assert(row.every(Number.isFinite));
    }
    assert.equal(step.source, source);
    assert.equal(step.skip, net.reuse);
    assert.equal(step.tokens, net.tokens);
  };
  take(net.embeddings, "Embedding");
  take(net.input, "Position");
  for (const { cache, rows: r } of net.layers) {
    take(
      cache.map((c) => c.pre.output),
      net.cfg.norm,
    );
    take(
      cache.map((c) => c.Q.flat()),
      "Q · ",
    );
    take(
      r.map((x) => x.heads.flatMap((h) => h.value)),
      "Weighted values",
    );
    take(
      r.map((x) => x.attention),
      "Attention",
    );
    take(
      r.map((x) => x.selfResidual),
      "Residual",
    );
    if (net.encoder) {
      take(
        r.map((x) => x.cross.pre.output),
        net.cfg.norm,
      );
      take(
        r.map((x) => x.cross.update),
        "Cross-attention",
      );
      take(
        r.map((x) => x.residual),
        "Residual",
      );
    }
    take(
      r.map((x) => x.post.output),
      net.cfg.norm,
    );
    take(
      r.map((x) => x.down),
      "Feed-forward",
    );
    take(
      r.map((x) => x.output),
      "Residual",
    );
  }
  if (source) take(net.context, "Source memory");
  else {
    take([net.final.output], "Final norm");
    take([], "Logits");
    take([], "Sampling");
  }
  assert.equal(rows.length, 0);
}
for (const arch of ["Decoder", "Encoder–decoder"]) {
  const cfg = {
    architecture: arch,
    precision: "INT4",
    attention: "MLA",
    norm: "LayerNorm",
    mlp: "MoE",
  };
  const full = decode(prompt, cfg);
  const next = decode(prompt + " again", cfg, full);
  assert.equal(next.reuse, full.tokens.length);
  for (const m of [full, next]) {
    check(m, false);
    if (m.encoder) check(m, true);
    for (const duration of [8000, 16500]) {
      const { steps, trace, seek, prefill } = playback(m, duration);
      assert.equal(steps.length, m.encoder ? (m.reuse ? 38 : 65) : 29);
      assert.equal(trace(0).step, steps[0]);
      assert.equal(trace(duration + prefill - 1).done, false);
      assert.equal(trace(duration + prefill).done, true);
      for (const [i, step] of steps.entries()) {
        const frame = trace(seek(i));
        assert.equal(frame.step, step);
        assert(Math.abs(frame.phase - 0.33) < 1e-11);
        if (i && steps[i - 1].source === step.source)
          assert(step.x > steps[i - 1].x);
      }
    }
  }
}
console.log(
  "Every carrier row, cached position, dual prefill and operation seek matched",
);
