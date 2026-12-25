// Source self-attention uses the encoder's KV sharing layout. The separate
// cross projection gives each of the four decoder heads its own K and V.
export function link(model, cross, layer, query, h, key = -1) {
  const enc = model.encoder;
  const queries = (cross ? model : enc).tokens,
    keys = enc.tokens;
  const q = queries[query] === undefined ? queries.length - 1 : query;
  const block = (cross ? model : enc).layers[layer];
  const state = block.rows[q];
  const head = (cross ? state.cross : state).heads[h];
  const memory = cross ? block.memory : block.cache;
  const group = cross ? h : head.group;
  const Q = cross ? head.q : block.cache[q].Q[h];
  const { weights, scores, value } = head;
  const best = weights.indexOf(Math.max(...weights));
  const k = keys[key] === undefined ? best : key;
  const K = memory[k].K[group],
    V = memory[k].V[group];
  const scaled = Q.map((x, j) => (x * K[j]) / Math.sqrt(Q.length));
  const contribution = V.map((v) => v * weights[k]);
  return {
    queries,
    keys,
    q,
    h,
    k,
    group,
    Q,
    K,
    V,
    weights,
    scores,
    value,
    scaled,
    contribution,
    layer,
    cross,
    best,
  };
}
