import { Color } from "three";
import { tower } from "./tower.mjs";
export function skyline(
  model,
  { V, box, led, base, arch, glow, path, plaque, seed, zone, facadeGlass },
) {
  const warm = "#ffb44a",
    edge = "#ffdb83",
    dark = "#191e34";
  const { ranking } = model;
  base(14.04, 4.45, warm);
  arch(11.98, warm);
  const floor = -2.37;
  // One column per output class. Each glyph displays the signed product
  // of a hidden coordinate and its unembedding coefficient.
  const pitch = 6.14 / ranking.length;
  ranking.forEach(({ token, p }, i) => {
    const channel = model.vocab.indexOf(token);
    const port = (i - (ranking.length - 1) / 2) * pitch;
    model.unembedding[channel].forEach((weight, j) => {
      const term = weight * model.final.output[j];
      const value = new Color(term >= 0 ? "#ffbc63" : "#b188e5").multiplyScalar(
        0.028 + 0.5 * Math.tanh(Math.abs(term) * 2),
      );
      led(12.02, 0.29 * (j - 7.5), port, 0.022, 0.178, pitch * 0.66, value);
    });
    const { height: h, x, z } = tower(i, ranking, model.heightScale);
    const top = floor + h;
    const ratio = p / ranking[0].p;
    const cap = new Color(edge).multiplyScalar(0.55 + 0.45 * Math.sqrt(ratio));
    zone(
      "Output",
      2,
      x,
      (top - 2.5) / 2,
      z,
      0.85,
      top + 3.24,
      1.06,
      0,
      model.tokens.length - 1,
      token +
        " · " +
        (p > 0 && p < 0.00005 ? "<0.01" : (p * 100).toFixed(2)) +
        "%",
      i,
    );
    const rail = new Color(warm).multiplyScalar(0.58);
    box(x, -2.645, z, 0.83, 0.43, 1.075, dark);
    led(x, -2.46, z, 0.89, 0.026, 1.085, rail);
    box(x, -2.405, z, 0.806, 0.07, 0.982, "#45516e");
    if (h > 0.0001)
      box(
        x,
        floor + h / 2,
        z,
        0.702,
        h,
        0.89,
        new Color(ratio, i / 19, 0),
        facadeGlass,
      );
    for (const sign of [-1, 1]) {
      led(x + 0.425, -2.63, z + sign * 0.36, 0.01, 0.125, 0.035, cap);
      led(x + sign * 0.35, top + 0.068, z, 0.023, 0.035, 0.884, cap);
    }
    box(x, top + 0.038, z, 0.79, 0.079, 1.01, "#574857");
    box(x, top + 0.092, z, 0.724, 0.067, 0.909, "#141c30");
    led(x, top + 0.087, z, 0.748, 0.016, 0.967, cap);
    plaque(
      token,
      "#fff0d1",
      x + 0.037,
      top + 0.249,
      z + 0.011,
      0.98,
      0.34,
      "summit",
    );
    glow(x, top + 0.16, z, i < 3 ? 1.82 : 0.58, warm);
    seed(x + 0.375, floor, z, 2, h, 0.28 + 0.11 * ratio, edge);
    // Normalized state to logit projection fan.
    path(
      (t) =>
        V(
          12.025 + (x - 12.025) * t,
          -2.47 + 0.33 * Math.sin(Math.PI * t),
          port + (z - port) * t,
        ),
      8,
      0.013 + 0.033 * ratio,
      cap,
    );
  });
}
