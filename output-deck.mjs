import { wallX, cellY, columnZ, projectionColumn } from "./projection.mjs";
import { Color } from "three";
export const elevation = 8.56;
export const baseline = 2.765;
export const logitScale = (model) =>
  0.322 / Math.max(1e-10, ...model.logits.map(Math.abs));
// Reserve the skyline controls and the composer. Project the centre
// toward the remaining clear rectangle in CSS pixels.
export function outputView(w, h, near = null) {
  const side = w > 900 || (h <= 680 && w > 600) || h <= 460;
  const compact = h <= 680;
  const left = w > 850 && !compact ? 162 : 52;
  const right =
    w - (side ? w * 0.08 + (compact ? (w <= 600 ? 157 : 188) : 212) : 52);
  const top = compact ? (w < 601 && h > 460 ? 130 : 78) : w < 761 ? 188 : 116;
  const bottom = h - (side ? (compact ? 119 : 154) : compact ? 205 : 242);
  const px = Math.min(
    Math.max(132, right - left) / 7.82,
    Math.max(91, bottom - top) / 6.82,
  );
  if (near) {
    const scale = Math.min(
      202,
      Math.max(96, Math.min((right - left) / 1.78, (bottom - top) / 1.48)),
    );
    const distance = h / (2 * Math.tan((21 * Math.PI) / 180) * scale);
    return {
      target: [
        wallX - 0.061,
        elevation + cellY(near.channel) + (top + bottom - h) / 2 / scale,
        columnZ(near.rank, 19) + ((w - right - left) * 0.5) / scale,
      ],
      offset: [-distance, 0.001, 0.001],
    };
  }
  const distance = h / (2 * Math.tan((21 * Math.PI) / 180) * px);
  return {
    target: [
      wallX,
      elevation + 0.21 + ((top + bottom) / 2 - h / 2) / px,
      (w / 2 - (right + left) / 2) / px,
    ],
    offset: [-distance, distance * 0.064, distance * 0.108],
  };
}
export function outputDeck(model, tool, plaque) {
  const { box, hit } = tool;
  const dark = "#132039",
    steel = "#344264",
    ice = "#bfddff",
    gold = "#ffd38c",
    violet = "#bc91ff",
    mint = "#60ffdc";
  const amber = "#fdab4e",
    vivid = "#b281ff";
  box(0, 0.13, -0.119, 7.24, 6.14, 0.228, dark);
  box(0, 0, 0.003, 6.22, 4.692, 0.041, "#0b1427");
  for (const side of [-1, 1]) {
    box(side * 3.63, 0.13, -0.078, 0.137, 6.18, 0.298, steel);
    box(side * 3.648, 0.13, 0.077, 0.029, 5.83, 0.021, gold, true);
    box(0, 0.13 + side * 3.07, -0.053, 7.43, 0.086, 0.288, steel);
    box(0, 0.13 + side * 3.077, 0.098, 7.03, 0.014, 0.013, gold, true);
    for (const y of [-2.71, 2.97]) {
      box(side * 3.55, y, 0.067, 0.16, 0.42, 0.125, steel);
      box(side * 3.55, y, 0.138, 0.086, 0.177, 0.016, amber, true);
    }
  }
  const data = (rank, d, text) => ({
    section: "Output",
    rank,
    key: { rank, channel: d },
    head: 0,
    l: 2,
    token: model.tokens.length - 1,
    caption: text,
  });
  const scale = logitScale(model);
  model.ranking.forEach((item, i) => {
    const { products } = projectionColumn(model, i),
      x = columnZ(i, model.ranking.length);
    for (const [d, value] of products.entries()) {
      hit(
        x,
        cellY(d),
        0.305,
        0.277,
        data(i, d, item.token + " · C" + (d + 1) + " · " + value.toFixed(5)),
        0.061,
        0.048,
      );
    }
    const h = scale * Math.abs(item.logit);
    const col = item.logit >= 0 ? amber : vivid;
    const y = baseline + Math.sign(item.logit) * h * 0.5;
    box(x, baseline, 0, 0.296, 0.018, 0.09, ice, true);
    if (h > 0.0001) {
      box(
        x,
        y,
        0.05,
        0.177,
        h,
        0.094,
        new Color(col).multiplyScalar(0.67),
        true,
      );
      box(x, 2 * y - baseline, 0.061, 0.215, 0.034, 0.138, col, true);
    }
    plaque(String(i + 1), gold, x, -2.522, 0.024, 0.258, 0.213);
    const strongest = products.map(Math.abs);
    const info = data(
      i,
      strongest.indexOf(Math.max(...strongest)),
      item.token + " · Rank " + (i + 1),
    );
    hit(x, 2.767, 0.301, 0.676, info, 0.033, 0.23);
    hit(x, -2.526, 0.305, 0.278, info, 0.016, 0.1);
  });
  const peak = Math.max(...model.final.output.map(Math.abs), 1e-10);
  model.final.output.forEach((v, d) => {
    const y = cellY(d);
    plaque(String(d + 1), gold, -3.334, y, 0.023, 0.258, 0.213);
    const w = (Math.abs(v) * 0.282) / peak;
    if (w > 0.0001)
      box(
        3.17 + w * 0.5,
        y,
        0.044,
        w,
        0.12,
        0.051,
        v < 0 ? violet : mint,
        true,
      );
    hit(
      -3.335,
      y,
      0.306,
      0.278,
      data(0, d, model.ranking[0].token + " · C" + (d + 1)),
      0.017,
      0.1,
    );
    hit(
      3.306,
      y,
      0.361,
      0.278,
      data(0, d, "C" + (d + 1) + " · state " + v.toFixed(5)),
      0.04,
      0.13,
    );
  });
  plaque("C", ice, -3.335, 2.752, 0.024, 0.269, 0.237);
  plaque("h", mint, 3.335, 2.752, 0.024, 0.269, 0.237);
  plaque("RANK", gold, -3.33, -2.526, 0.023, 0.38, 0.201);
  plaque("LOGITS", gold, -2.09, -2.782, 0.024, 1.04, 0.231);
  plaque("+ ADD", gold, 0, -2.782, 0.024, 0.956, 0.231);
  plaque("− SUBTRACT", violet, 2.08, -2.782, 0.024, 1.62, 0.231);
}
