import { Box3, Vector3 } from "three";
// Looking down the positive x axis, token rank increases toward the
// right. Channel one is the bottom row, matching the physical LEDs.
export const pitchY = 0.29,
  wallX = 12.02,
  wallSpan = 6.14;
export const cellY = (d) => pitchY * (d - 7.5);
export const columnZ = (rank, count) =>
  ((rank - (count - 1) / 2) * wallSpan) / count;
export function projectionColumn(model, rank) {
  const item = model.ranking[rank];
  const weights = model.unembedding[model.vocab.indexOf(item.token)];
  const state = model.final.output;
  const products = weights.map((w, d) => w * state[d]);
  const scores = model.logits.map((x) => x / model.cfg.temperature);
  const max = Math.max(...scores);
  const total = scores.reduce((s, n) => s + Math.exp(n - max), 0);
  const shifted = item.logit / model.cfg.temperature - max;
  return {
    item,
    weights,
    state,
    products,
    max,
    total,
    shifted,
    numerator: Math.exp(shifted),
  };
}
export function projectionGrid(model) {
  const columns = model.ranking.length,
    pitch = wallSpan / columns;
  const heights = 16 * pitchY;
  const box = new Box3().setFromCenterAndSize(
    new Vector3(wallX, 0, 0),
    new Vector3(0.028, heights, wallSpan),
  );
  const values = model.ranking.map((_, rank) => {
    const { item, products } = projectionColumn(model, rank);
    return products.map((value, d) => ({
      section: "Output",
      l: 2,
      head: 0,
      token: model.tokens.length - 1,
      rank,
      key: { rank, channel: d },
      box: new Box3().setFromCenterAndSize(
        new Vector3(wallX, cellY(d), columnZ(rank, columns)),
        new Vector3(0.026, 0.226, pitch * 0.82),
      ),
      caption: item.token + " · C" + (d + 1) + " · " + value.toFixed(5),
    }));
  });
  // Resolve the single broad-phase hit into one of 304 cells in O(1).
  return {
    box,
    caption: "",
    resolve(p) {
      const col = (p.z + wallSpan * 0.5) / pitch,
        row = (p.y + heights * 0.5) / pitchY;
      const i = Math.floor(col),
        j = Math.floor(row);
      if (Math.abs(col - i - 0.5) > 0.459 || Math.abs(row - j - 0.5) > 0.459)
        return null;
      return values[i]?.[j] ?? null;
    },
  };
}

// A single scale across all columns means ring lengths are comparable
// even between two different words. The illuminated fraction is |hW|
// divided by the largest absolute term.
export function signedTiles(model) {
  const count = model.ranking.length;
  const products = model.ranking.map(
    (_, i) => projectionColumn(model, i).products,
  );
  const peak = Math.max(1e-12, ...products.flat().map(Math.abs));
  return products.flatMap((values, rank) =>
    values.map((value, d) => {
      const fraction = Math.abs(value) / peak;
      return {
        value,
        rank,
        d,
        y: cellY(d),
        z: columnZ(rank, count),
        fraction,
        threshold: Math.cos(Math.PI * fraction),
      };
    }),
  );
}
