// All three attention operations use this accounting. In the decoder
// use the K and V read back from the cache, after storage rounding and
// any latent reconstruction. Cross-attention has its own full KV heads.
export function scoreRow(model, layer, h, query = -1, mode = "Attention") {
  const source = mode === "Encoder",
    cross = mode === "Cross-attention";
  const net = source ? model.encoder : model;
  const { rows, cache, memory } = net.layers[layer];
  const q = rows[query] ? query : rows.length - 1;
  const row = rows[q];
  const head = (cross ? row.cross : row).heads[h];
  const Q = cross ? head.q : cache[q].Q[h];
  const group = cross ? h : head.group;
  const { scores, weights, value } = head;
  const max = Math.max(...scores);
  const exp = scores.map((s) => Math.exp(s - max));
  const sum = exp.reduce((a, b) => a + b, 0);
  const best = weights.indexOf(Math.max(...weights));
  const terms = (cross ? memory : cache).map((kv, k) => {
    const K = kv.K[group],
      V = kv.V[group];
    const products = Q.map((x, d) => x * K[d]);
    const dot = products.reduce((a, b) => a + b, 0);
    const raw = dot / Math.sqrt(Q.length);
    const score = scores[k],
      weight = weights[k];
    const mask =
      score === -Infinity ? (k > q ? "Future key" : "Outside window") : "";
    const shift = score - max;
    const contribution = V.map((v) => weight * v);
    return {
      k,
      K,
      V,
      products,
      dot,
      raw,
      mask,
      score,
      shift,
      exp: exp[k],
      weight,
      contribution,
    };
  });
  return { layer, h, q, group, Q, value, max, sum, best, terms };
}
