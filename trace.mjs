import { gateResult } from "./normalization.mjs";
import { projectionOffset } from "./cache-flow.mjs";
import { additions } from "./junctions.mjs";
// One itinerary drives both the progress strip and the travelling vectors.
// Only the spatial position interpolates. Values always come from the
// completed operation, including the actual, possibly quantized, KV read.
const memberships = (values) =>
  values.map((p) => (100 * p).toFixed(1) + "%").join("  ");
const stat = (norm, values) =>
  norm === "LayerNorm"
    ? "μ " + values.mean.toFixed(4) + " · σ² " + values.variance.toFixed(4)
    : "RMS " + values.rms.toFixed(4);
// When a gate is raised the selected token can differ from the
// last token. Identify both the input and the active position.
export function gateSummary(model, step, t) {
  const net = step.source ? model.encoder : model;
  const { stat: distribution } = gateResult(net, step.layer, t, step.site);
  return (
    ["Self", "MLP", "Cross"][step.site] +
    " · T" +
    (t + 1) +
    " · " +
    stat(model.cfg.norm, distribution)
  );
}
export function sequence(model, source = false) {
  const m = source ? model.encoder : model;
  const { tokens, embeddings, layers, cfg } = m;
  const rows = [];
  const add = (x, label, section, values, readout, layer = 0, focus = 0) => {
    rows.push({
      x,
      label: (source ? "Encoder · " : "") + label,
      section,
      values,
      readout,
      layer,
      focus,
      source,
      tokens,
      skip: m.reuse,
    });
  };
  const message = tokens.join("  ·  ");
  add(-13, "Embedding", "Input", embeddings, message);
  add(-11.24, "Position", "Position", m.input, cfg.position + " · " + message);
  for (const [l, { cache, rows: states, store }] of layers.entries()) {
    const x = -9.6 + 7 * l;
    const block = (dx, id, ...args) =>
      add(x + dx, "Block " + (l + 1) + " · " + id, ...args, l);
    const last = states.at(-1),
      norm = cfg.norm;
    const by = (key) => states.map((row) => row[key]);
    block(
      0,
      norm,
      "Normalization",
      cache.map((c) => c.pre.output),
      stat(norm, cache.at(-1).pre),
    );
    rows.at(-1).site = 0;
    block(
      projectionOffset,
      source ? "Q · K · V" : "Q · KV cache",
      source ? "Encoder" : "KV cache",
      cache.map((c) => c.Q.flat()),
      source
        ? "4 queries · " + m.groups + " KV groups"
        : cfg.precision +
            " · " +
            store.bytes +
            " B · " +
            m.reuse +
            " reused tokens",
    );
    block(
      1.26,
      "Weighted values",
      "Attention",
      states.map((row) => row.heads.flatMap((h) => h.value)),
      "Head 1 · " + memberships(last.heads[0].weights),
    );
    rows.at(-1).transfer = source ? "encoder" : "self";
    block(
      1.72,
      "Attention",
      "Attention",
      by("attention"),
      "Output projection · C1 " + last.attention[0].toFixed(4),
    );
    block(
      additions.self,
      "Residual",
      "Residual",
      by("selfResidual"),
      "After attention · C1 " + last.selfResidual[0].toFixed(4),
    );
    if (last.cross) {
      block(
        2.805,
        norm,
        "Normalization",
        states.map((row) => row.cross.pre.output),
        stat(norm, last.cross.pre),
      );
      rows.at(-1).site = 2;
      block(
        2.92,
        "Cross-attention",
        "Cross-attention",
        states.map((r) => r.cross.update),
        "Source · " + memberships(last.cross.heads[0].weights),
      );
      rows.at(-1).transfer = "cross";
      block(
        additions.cross,
        "Residual",
        "Residual",
        by("residual"),
        "After cross-attention · C1 " + last.residual[0].toFixed(4),
      );
    }
    block(
      3.42,
      norm,
      "Normalization",
      states.map((r) => r.post.output),
      stat(norm, last.post),
    );
    rows.at(-1).site = 1;
    block(
      4.88,
      "Feed-forward",
      "Feed-forward",
      by("down"),
      cfg.mlp +
        " · 16 → 32 → 16" +
        (last.routing.length > 1 ? " · Expert " + (last.expert + 1) : ""),
    );
    block(
      additions.mlp,
      "Residual",
      "Residual",
      by("output"),
      "After MLP · C1 " + last.output[0].toFixed(4),
    );
  }
  if (source) {
    add(
      11.3,
      "Source memory",
      "Encoder",
      m.context,
      tokens.length + " normalized source vectors",
      2,
    );
    rows.at(-1).memory = true;
  } else {
    const shares = m.ranking
      .slice(0, 3)
      .map((item) => item.token + " " + (100 * item.p).toFixed(2) + "%")
      .join(" · ");
    const last = tokens.length - 1;
    add(
      11.93,
      "Final norm",
      "Output",
      [m.final.output],
      cfg.norm + " · " + stat(cfg.norm, m.final),
      2,
      last,
    );
    add(13.46, "Logits", "Output", [], shares, 2, last);
    add(14.87, "Sampling", "Output", [], shares, 2, last);
  }
  return rows;
}
export function frameAt(sequence, fraction) {
  const phase = sequence.length * Math.max(0, Math.min(1, fraction));
  const i = Math.min(sequence.length - 1, Math.floor(phase));
  const step = sequence[i],
    next = sequence[i + 1] || step;
  return {
    step,
    x: step.x + (phase - i) * (next.x - step.x),
    phase: phase - i,
  };
}

// A discrete step can be bookmarked without rounding to the scrubber's
// 1/1000 resolution. The tracking camera approaches the tray for 17% of a ride.
export function playback(model, duration) {
  const flying = duration > 8000;
  const prefill =
    model.encoder && !model.reuse ? (flying ? (duration * 30) / 27 : 3200) : 0;
  const lead = flying ? 0.17 : 0;
  const approach = flying ? 4 / 30 : 0;
  const traverse = flying ? 18 / 30 : 1;
  const decoder = sequence(model);
  const source = prefill ? sequence(model, true) : [];
  const steps = [...source, ...decoder];
  function trace(elapsed) {
    const encoding = elapsed < prefill;
    const phase = encoding
      ? (elapsed / prefill - approach) / traverse
      : ((elapsed - prefill) / duration - lead) / (1 - lead);
    const frame = frameAt(encoding ? source : decoder, phase);
    return { ...frame, elapsed, done: elapsed >= prefill + duration };
  }
  function timeFor(i) {
    return i < source.length
      ? (approach + (i / source.length) * traverse) * prefill
      : prefill +
          duration *
            (lead + ((1 - lead) * (i - source.length)) / decoder.length);
  }
  function seek(index) {
    return timeFor(Math.min(steps.length - 1, Math.max(0, index)) + 0.33);
  }
  function startAt(i) {
    if (i <= 0) return 0;
    if (i >= steps.length) return duration + prefill;
    if (i === source.length) return prefill;
    return timeFor(i);
  }
  return { steps, trace, seek, startAt, prefill, duration };
}
