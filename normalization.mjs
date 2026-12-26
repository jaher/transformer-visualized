// Indices keep self-attention and MLP first for both architectures.
// In a paired model, the MLP gate receives the sum
// after cross-attention.
export const gateNames = [
  "Before self-attention",
  "Before feed-forward",
  "Before cross-attention",
];
export const gateX = (layer, site = 0) =>
  -9.6 + 7 * layer + [0, 3.42, 2.805][site];
export function gateResult(model, layer, token, site = 0) {
  const block = model.layers[layer];
  const i = block.rows[token] ? token : model.tokens.length - 1;
  const row = block.rows[i];
  if (site === 2 && !row.cross) site = 0;
  if (site !== 1 && site !== 2) site = 0;
  const input =
    site === 1
      ? row.residual
      : site === 2
        ? row.selfResidual
        : layer
          ? model.layers[layer - 1].rows[i].output
          : model.input[i];
  const stat =
    site === 1 ? row.post : site === 2 ? row.cross.pre : block.cache[i].pre;
  const centered = model.cfg.norm === "LayerNorm";
  const center = centered ? stat.mean : 0;
  const ms = input.reduce((a, v) => a + v * v, 0) / input.length;
  const divisor = Math.sqrt((centered ? stat.variance : ms) + 1e-5);
  return {
    site,
    token: i,
    name: gateNames[site],
    input,
    stat,
    center,
    ms,
    divisor,
  };
}
