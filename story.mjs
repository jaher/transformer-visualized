import { sequence } from "./trace.mjs";
import { link } from "./links.mjs";

// Partition the real trace in execution order. A stop carries the original
// rows, so the animated packets and the narration use exactly the same data.
export function itinerary(model, mode = "Forward pass") {
  const { cfg, tokens, ranking, layers, encoder } = model;
  const source = encoder ? sequence(model, true) : [];
  const decoder = sequence(model);
  const all = [...source, ...decoder];
  const stops = [];
  let cursor = 0;
  function stop(stage, title, caption, count, block, view, key) {
    const operations = all.slice(cursor, cursor + count);
    cursor += count;
    const next = all[cursor];
    stops.push({
      stage,
      title,
      caption,
      block,
      view,
      key,
      operations,
      next: next?.source === operations.at(-1).source ? next : null,
    });
  }
  const pct = (n) => (100 * n).toFixed(2) + "%";
  if (encoder) {
    stop(
      0,
      "Encode the source",
      encoder.tokens.length +
        " source tokens enter a bidirectional stack. Each token gets a 16-channel embedding. The decoder will read the encoded sequence after its own self-attention.",
      2,
      undefined,
      "source",
    );
    for (let l = 0; l < 3; l++) {
      const last = encoder.tokens.length - 1;
      const edge = link(model, false, l, 0, 0, last);
      const text =
        last === 0
          ? "There is only one source token, so it gets all the weight."
          : "The first query can read later tokens. In H1, source key " +
            (last + 1) +
            " receives " +
            pct(edge.weights[last]) +
            " of its attention.";
      stop(
        0,
        "Encoder block " + (l + 1),
        text +
          (l === 2
            ? " The final norm prepares the source memory."
            : " The weighted values feed the residual path and the gated MLP."),
        l === 2 ? 9 : 8,
        l + 1,
        "encoder",
        last,
      );
    }
  }
  stop(
    1,
    "From words to vectors",
    (tokens.length === 1
      ? "One token enters."
      : tokens.length + " tokens enter in parallel.") +
      " Each lane carries a 16-channel embedding. " +
      (cfg.checkpoint === "Trained"
        ? "This decoder learned from 76 short sentences."
        : "The decoder starts from seeded weights."),
    1,
  );
  stop(
    2,
    cfg.position,
    cfg.position === "RoPE"
      ? "The input stays unchanged. Each attention block rotates query and key pairs so their dot products can depend on relative position."
      : cfg.position === "None"
        ? "No position signal is added. The causal mask still limits each query to its prefix."
        : "Each channel adds a sinusoid to its embedding. Pairs of channels share a frequency, with a quarter turn between them.",
    1,
  );
  for (let l = 0; l < 3; l++) {
    const block = l + 1;
    const row = layers[l].rows.at(-1);
    const stats = layers[l].cache.at(-1).pre;
    const a = row.heads[0];
    const key = a.weights.indexOf(Math.max(...a.weights));
    stop(
      3,
      cfg.norm + " gate",
      cfg.norm === "LayerNorm"
        ? "The last token has mean " +
            stats.mean.toFixed(3) +
            " and variance " +
            stats.variance.toFixed(3) +
            ". Center its channels and divide by √(variance + ε)."
        : "The last token has RMS " +
            stats.rms.toFixed(3) +
            ". Scale each token by 1 / √(mean square + ε). The skip path keeps the original vector.",
      1,
      block,
    );
    stop(
      5,
      "Inside the KV vault",
      (cfg.attention === "MLA"
        ? "A four-channel latent reconstructs each head’s key and value."
        : cfg.attention +
          " stores " +
          model.groups +
          " key–value " +
          (model.groups === 1 ? "pair" : "pairs") +
          " per token.") +
        " This block allocates " +
        layers[l].store.bytes +
        " bytes in " +
        cfg.precision +
        ". The next token can reuse these records.",
      1,
      block,
    );
    stop(
      4,
      "Four attention heads",
      "Divide the dot products by √4, mask " +
        (cfg.mask === "Causal"
          ? "future positions"
          : "future positions and keys outside the last four positions") +
        ", then apply softmax. H1’s strongest weight for the last query is " +
        pct(a.weights[key]) +
        " at K" +
        (key + 1) +
        ".",
      2,
      block,
      undefined,
      key,
    );
    stop(
      6,
      "Add the attention update",
      "Project the four concatenated head outputs and add the result to the incoming stream. For the final token, channel 1 becomes " +
        row.selfResidual[0].toFixed(3) +
        ".",
      1,
      block,
    );
    if (encoder) {
      const cross = link(model, true, l, -1, 0);
      stop(
        4,
        "Cross-attention",
        "The decoder reads the source memory. In H1 the final query gives source key " +
          (cross.k + 1) +
          " a weight of " +
          pct(cross.weights[cross.k]) +
          ". Add the projected value mixture to the stream.",
        3,
        block,
        "cross",
        cross.k,
      );
    }
    stop(
      7,
      cfg.mlp === "MoE"
        ? "Route to expert " + (row.expert + 1)
        : "Expand and gate",
      "Normalize again. Expand 16 channels to 32. Multiply SiLU(gate) by up, project down to 16" +
        (cfg.mlp === "MoE"
          ? ", scale by the selected router probability"
          : "") +
        " and add the residual.",
      3,
      block,
    );
  }
  stop(
    8,
    "Predict the next token",
    "Normalize the last state and project to logits. Softmax at temperature " +
      cfg.temperature.toFixed(2) +
      " gives “" +
      ranking[0].token +
      "” " +
      pct(ranking[0].p) +
      ". Finish to sample from all 19 words.",
    3,
  );
  if (cursor !== all.length) throw new Error("Forward pass and tour disagree");
  if (mode === "Attention")
    return stops.filter(
      (s) => [2, 3, 4, 5, 6].includes(s.stage) && (!s.block || s.block === 1),
    );
  if (mode === "Generation")
    return stops.filter(
      (s) => [1, 5, 7, 8].includes(s.stage) && (!s.block || s.block === 3),
    );
  return stops;
}
export function snapshot(stop, fraction) {
  const rows = stop.operations;
  const scaled = Math.min(0.999999, Math.max(0, fraction)) * rows.length;
  const index = Math.floor(scaled);
  const step = rows[index],
    next = rows[index + 1] || stop.next || step;
  const phase = scaled - index;
  return { step, phase, guided: true, x: step.x + phase * (next.x - step.x) };
}
