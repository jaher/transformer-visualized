import { policy, visibleKey } from "./masks.mjs";
import { allocate, read, write } from "./cache.mjs";
import { lexicon, trained, vocabulary } from "./weights.mjs";
// Projections with new shapes or names (encoder, cross, extra experts,
// latent KV) keep their deterministic initialization in the trained model.
const lookup = new Map();
for (const [name, rows] of Object.entries(trained)) {
  if (name === "embed") continue;
  if (!/^[0-2]\/[QKV]$/.test(name)) {
    lookup.set(name, rows);
    continue;
  }
  for (let h = 0; h < 4; h++)
    lookup.set(name + h, rows.slice(4 * h, 4 * h + 4));
}
const knownWord = (t) => lexicon.indexOf(t.toLowerCase());
const vec = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const add = (a, b) => a.map((v, i) => v + b[i]);
export function softmax(x) {
  const m = Math.max(...x),
    e = x.map((v) => Math.exp(v - m)),
    sum = e.reduce((a, b) => a + b);
  return e.map((v) => v / sum);
}
function random(seed) {
  return () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
const weights = new Map();
function basis(x, n, id, cfg) {
  if (cfg?.checkpoint === "Trained") {
    const w = lookup.get(id);
    if (w?.length === n && w[0].length === x.length) return w;
  }
  const key = [id, x.length, n].join("/");
  if (!weights.has(key)) {
    const rng = random(
      [...key].reduce((s, c) => Math.imul(31, s) + c.charCodeAt(0), 17),
    );
    weights.set(
      key,
      vec(n, () => x.map(() => (rng() - 0.5) * Math.sqrt(12 / x.length))),
    );
  }
  return weights.get(key);
}
function project(x, n, id, cfg) {
  return basis(x, n, id, cfg).map((row) => dot(row, x));
}
export function norm(x, kind) {
  const mean = x.reduce((a, b) => a + b) / x.length,
    ms = dot(x, x) / x.length;
  const variance = ms - mean * mean,
    layer = kind === "LayerNorm";
  return {
    mean,
    variance,
    rms: Math.sqrt(ms),
    output: x.map(
      (v) =>
        (v - (layer ? mean : 0)) / Math.sqrt((layer ? variance : ms) + 1e-5),
    ),
  };
}
export function angles(width, p) {
  return vec(width / 2, (j) => p / 10000 ** ((2 * j) / width));
}
export function rotate(x, p) {
  const theta = angles(x.length, p);
  return x.map((v, i) => {
    const a = theta[Math.floor(i / 2)];
    return v * Math.cos(a) + (i % 2 ? 1 : -1) * x[i ^ 1] * Math.sin(a);
  });
}
export const defaults = {
  checkpoint: "Trained",
  architecture: "Decoder",
  source: "A distant signal",
  attention: "MHA",
  position: "RoPE",
  norm: "RMSNorm",
  mlp: "SwiGLU",
  mask: "Causal",
  layout: "Dense",
  precision: "FP32",
  temperature: 1,
};
export function embedding(token, cfg = defaults) {
  const index = knownWord(token);
  if (index >= 0 && cfg.checkpoint === "Trained")
    return trained.embed[index].slice();
  return project([1], 16, "token/" + (lexicon[index] ?? token));
}
export function decode(prompt, options = {}, previous = null) {
  const cfg = { ...defaults, ...options };
  const span = policy(cfg.mask);
  const terms = prompt.match(/[\p{L}\p{N}]+|[^\s]/gu) || [];
  const tokens = terms.length ? terms.slice(-16) : ["∅"];
  const tokenCount = terms.length;
  const vocab = vocabulary.slice();
  const embeddings = tokens.map((t) => embedding(t, cfg));
  const offsets = tokens.map((t, i) => {
    const theta = angles(16, i);
    return vec(16, (j) =>
      cfg.position === "Sinusoidal"
        ? Math.sin(theta[Math.floor(j / 2)] + ((j % 2) * Math.PI) / 2)
        : 0,
    );
  });
  const input = embeddings.map((x, i) => add(x, offsets[i]));
  let states = input;
  const mla = cfg.attention === "MLA",
    groups = { GQA: 2, MQA: 1 }[cfg.attention] || 4;
  const reuse =
    cfg.architecture !== "Encoder" &&
    previous &&
    JSON.stringify(previous.cfg) === JSON.stringify(cfg) &&
    previous.tokens.length === tokens.length - 1 &&
    previous.tokens.every((t, i) => tokens[i] === t)
      ? previous.tokens.length
      : 0;
  const encoding = cfg.architecture === "Encoder";
  const encoder =
    cfg.architecture === "Encoder–decoder"
      ? reuse
        ? previous.encoder
        : decode(cfg.source, {
            ...cfg,
            architecture: "Encoder",
            mask: "Full",
            precision: "FP32",
            temperature: 1,
            layout: "Dense",
          })
      : null;
  const layers = vec(3, (l) => {
    const prefix = (encoding ? "source/" : "") + l + "/";
    const linear = (x, n, key) => project(x, n, prefix + key, cfg);
    const pos = (x, i) => (cfg.position === "RoPE" ? rotate(x, i) : x);
    const old = previous?.layers[l];
    const store = allocate(
      tokens.length,
      mla ? 4 : groups * 8,
      cfg,
      reuse ? old.store : null,
    );
    const cache = states.map((x, i) => {
      const pre = i < reuse ? old.cache[i].pre : norm(x, cfg.norm);
      const q0 =
        i < reuse
          ? old.cache[i].q0
          : vec(4, (h) => linear(pre.output, 4, "Q" + h));
      const k0 =
        i < reuse && !mla
          ? old.cache[i].k0
          : mla
            ? null
            : vec(groups, (h) => linear(pre.output, 4, "K" + h));
      // Retain the pre-storage activations for round-off inspection only.
      // Forward evaluation still consumes the stored payload below.
      let payload = old?.cache[i]?.payload;
      if (i >= reuse) {
        payload = mla
          ? linear(pre.output, 4, "latent")
          : [
              ...k0.flatMap((k) => pos(k, i)),
              ...vec(groups, (h) => linear(pre.output, 4, "V" + h)).flat(),
            ];
        write(store, i, payload);
      }
      const { values } = read(store, i);
      const latent = mla ? values : null;
      const base = mla ? vec(groups, (h) => linear(latent, 4, "K" + h)) : k0;
      return {
        pre,
        payload,
        latent,
        q0,
        k0: base,
        Q: q0.map((q) => pos(q, i)),
        K: vec(groups, (h) =>
          mla ? pos(base[h], i) : values.slice(h * 4, h * 4 + 4),
        ),
        V: vec(groups, (h) =>
          mla
            ? linear(latent, 4, "V" + h)
            : values.slice((groups + h) * 4, (groups + h + 1) * 4),
        ),
      };
    });
    // The source is fixed for all target positions. Cross-attention has
    // four full heads and uses the complete final encoder representation.
    const memory = encoder
      ? reuse
        ? old.memory
        : encoder.context.map((state) => ({
            K: vec(4, (h) => linear(state, 4, "crossK" + h)),
            V: vec(4, (h) => linear(state, 4, "crossV" + h)),
          }))
      : null;
    const rows = cache.map(({ Q }, i) => {
      if (i < reuse) {
        const row = old.rows[i];
        return {
          ...row,
          heads: row.heads.map((a) => ({
            ...a,
            scores: [...a.scores, -Infinity],
            weights: [...a.weights, 0],
          })),
        };
      }
      const heads = Q.map((q, h) => {
        const group = Math.floor((h * groups) / 4);
        const scores = cache.map(({ K }, j) =>
          !encoding && !visibleKey(span, i, j)
            ? -Infinity
            : dot(q, K[group]) / 2,
        );
        const weights = softmax(scores);
        const value = vec(4, (d) =>
          weights.reduce((s, w, j) => s + w * cache[j].V[group][d], 0),
        );
        return { group, scores, weights, value };
      });
      const attention = linear(
        heads.flatMap((h) => h.value),
        16,
        "O",
      );
      const selfResidual = add(states[i], attention);
      let residual = selfResidual,
        cross = null;
      if (memory) {
        const pre = norm(selfResidual, cfg.norm);
        const heads = vec(4, (h) => {
          const q = linear(pre.output, 4, "crossQ" + h);
          const scores = memory.map((m) => dot(q, m.K[h]) / 2);
          const weights = softmax(scores);
          const value = vec(4, (d) =>
            weights.reduce((sum, w, j) => sum + w * memory[j].V[h][d], 0),
          );
          return { q, scores, weights, value };
        });
        const update = linear(
          heads.flatMap((h) => h.value),
          16,
          "crossO",
        );
        cross = { pre, heads, update };
        residual = add(selfResidual, update);
      }
      const post = norm(residual, cfg.norm);
      const routing =
        cfg.mlp === "MoE" ? softmax(linear(post.output, 4, "router")) : [1];
      const expert = routing.indexOf(Math.max(...routing));
      const gate = linear(post.output, 32, "gate" + expert),
        up = linear(post.output, 32, "up" + expert);
      const product = gate.map((v, j) => (v / (1 + Math.exp(-v))) * up[j]);
      const downWeights = basis(product, 16, prefix + "down" + expert, cfg);
      const down = downWeights.map((w) => dot(w, product) * routing[expert]);
      return {
        heads,
        attention,
        selfResidual,
        cross,
        residual,
        post,
        routing,
        expert,
        gate,
        up,
        product,
        downWeights,
        down,
        output: add(residual, down),
      };
    });
    states = rows.map((r) => r.output);
    return { cache, rows, store, memory };
  });
  if (encoding)
    return {
      tokens,
      tokenCount,
      embeddings,
      offsets,
      input,
      cfg,
      layers,
      groups,
      reuse,
      context: states.map((x) => norm(x, cfg.norm).output),
    };
  const final = norm(states.at(-1), cfg.norm),
    unembedding = basis(final.output, vocab.length, "unembed", cfg),
    logits = unembedding.map((row) => dot(row, final.output));
  const { ranking, probabilities } = distribution(
    { vocab, logits },
    cfg.temperature,
  );
  return {
    tokens,
    tokenCount,
    encoder,
    embeddings,
    offsets,
    vocab,
    cfg,
    input,
    layers,
    final,
    unembedding,
    logits,
    probabilities,
    ranking,
    groups,
    reuse,
  };
}
export function distribution({ vocab, logits }, temperature = 1) {
  if (!(temperature > 0 && Number.isFinite(temperature)))
    throw RangeError("Invalid temperature");
  const probabilities = softmax(logits.map((x) => x / temperature));
  const ranking = vocab
    .map((token, i) => ({ token, p: probabilities[i], logit: logits[i] }))
    .sort((a, b) => b.p - a.p);
  return { probabilities, ranking };
}
// Inverse CDF sampling over the displayed probability order. Half-open
// intervals skip zero-mass entries, even for an exact draw of zero.
export function draw(result, r = Math.random()) {
  if (!Number.isFinite(r) || r < 0 || r >= 1)
    throw RangeError("A draw must lie in [0, 1)");
  const ranking = result.ranking;
  let low = 0;
  for (const [rank, item] of ranking.entries()) {
    const high = rank === ranking.length - 1 ? 1 : Math.min(1, low + item.p);
    if (r < high) return { rank, ...item, low, high, r, ranking };
    low = high;
  }
}
export function sample(result, r = Math.random()) {
  return draw(result, r).token;
}

// Pick a useful initial path through the feed-forward network.
// With an output selected, compare actual contributions to that output.
export function strongest(row, channel = -1) {
  const magnitude = row.product.map((v, i) =>
    Math.abs(v * (row.downWeights[channel]?.[i] ?? 1)),
  );
  return magnitude.indexOf(Math.max(...magnitude));
}

// Recover a single row of the exact linear operator used in decode().
// In MLA the K/V inputs are the four stored latent channels. The
// reconstructed keys rotate only after decompression.
export function projectionTerms(model, layer, token, field, index) {
  const cache = model.layers[layer].cache[token];
  const latent = field === "Latent";
  const reconstructed = !!cache.latent && (field === "K" || field === "V");
  const input = reconstructed ? cache.latent : cache.pre.output;
  const group = Math.floor(index / 4);
  const d = index % 4;
  const prefix =
    (model.cfg.architecture === "Encoder" ? "source/" : "") + layer + "/";
  const weights = basis(
    input,
    4,
    prefix + (latent ? "latent" : field + group),
    model.cfg,
  );
  const terms = weights[d].map((w, j) => input[j] * w);
  const direct = terms.reduce((a, b) => a + b, 0);
  const rotary =
    (field === "Q" || field === "K") && model.cfg.position === "RoPE";
  const angle = rotary ? angles(4, token)[Math.floor(d / 2)] : null;
  const mate = rotary ? dot(input, weights[d ^ 1]) : null;
  const before = rotary
    ? direct * Math.cos(angle) + (d % 2 ? 1 : -1) * mate * Math.sin(angle)
    : direct;
  const packed = latent || (!reconstructed && field !== "Q");
  const value = latent ? cache.latent[d] : cache[field][group][d];
  return {
    input,
    weights: weights[d],
    terms,
    direct,
    angle,
    mate,
    before,
    value,
    group,
    d,
    reconstructed,
    storage: packed ? model.cfg.precision : null,
  };
}
