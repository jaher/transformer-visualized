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

const { itinerary, snapshot } = await import("../story.mjs");
for (const encoder of [false, true]) {
  for (const attention of ["MHA", "GQA", "MQA", "MLA"]) {
    for (const mask of ["Causal", "Window 4"]) {
      const model = decode(prompt, {
        ...(encoder
          ? { architecture: "Encoder–decoder", source: "one source" }
          : {}),
        mask,
        attention,
        norm: "LayerNorm",
        mlp: "MoE",
        precision: "INT4",
      });
      const path = itinerary(model);
      assert.equal(path.length, encoder ? 25 : 18);
      assert.deepEqual(
        path.flatMap((stop) => stop.operations),
        playback(model, 8000).steps,
      );
      assert.equal(itinerary(model, "Attention").length, encoder ? 6 : 5);
      assert.equal(itinerary(model, "Generation").length, 4);
      for (const stop of path) {
        const { operations, stage, block, view, key, caption } = stop;
        for (const [i, row] of operations.entries()) {
          const f = snapshot(stop, (i + 0.4) / operations.length);
          assert.equal(f.step, row);
          assert(Math.abs(f.phase - 0.4) < 1e-9);
          assert(f.x >= row.x);
          assert.equal(f.guided, true);
        }
        assert.equal(snapshot(stop, 1).step, operations.at(-1));
        if (stage === 4 || view === "encoder") {
          const src = view === "encoder";
          const layer = (src ? model.encoder : model).layers[block - 1];
          const row = src ? layer.rows[0] : layer.rows.at(-1);
          const weights = (view === "cross" ? row.cross : row).heads[0].weights;
          if (!src) assert.equal(weights[key], Math.max(...weights));
          assert(caption.includes((100 * weights[key]).toFixed(2) + "%"));
        }
      }
    }
  }
}
console.log(
  "16 complete tour traces match the decoder and all narrated head weights",
);
