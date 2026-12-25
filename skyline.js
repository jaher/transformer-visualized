import { Color } from "three";
export function tower(i, ranking) {
  // The bar starts above a common dark plinth. Tallest predictions stand
  // toward the back and alternate across the center so the peaks stay visible.
  return {
    x: 12.67 + 0.94 * Math.floor(i / 5),
    z: [0, 1.23, -1.23, 2.46, -2.46][i % 5],
    height: (7.1 * ranking[i].p) / ranking[0].p,
  };
}
export function skyline(
  model,
  { V, box, led, base, arch, glow, path, plaque, seed, zone },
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
    const { height: h, x, z } = tower(i, ranking);
    const top = floor + h;
    const ratio = p / ranking[0].p;
    const cap = new Color(edge).multiplyScalar(0.55 + 0.45 * Math.sqrt(ratio));
    zone(
      "Output",
      2,
      x,
      (top - 2.86) / 2,
      z,
      0.85,
      top + 2.98,
      1.06,
      0,
      model.tokens.length - 1,
      token + " · " + (p * 100).toFixed(2) + "%",
      i,
    );
    box(x, -2.64, z, 0.86, 0.51, 1.08, dark);
    led(x, -2.39, z, 0.835, 0.042, 1.04, warm);
    box(x, floor + h / 2, z, 0.74, h, 0.94, "#393049");
    for (const side of [-1, 1]) {
      led(x + side * 0.38, floor + h / 2, z, 0.025, h, 0.2, cap);
      led(
        x,
        floor + h / 2,
        z + side * 0.47,
        0.46,
        h,
        0.025,
        new Color(warm).multiplyScalar(0.32),
      );
      led(x + side * 0.28, floor + h / 2, z + 0.482, 0.042, h, 0.025, cap);
    }
    for (let k = 0.12; k < h - 0.06; k += 0.25) {
      led(x + 0.39, floor + k, z, 0.024, 0.049, 0.87, cap);
      led(x - 0.39, floor + k, z, 0.024, 0.049, 0.87, cap);
    }
    led(x, top, z, 0.81, 0.064, 1.014, cap);
    plaque(token, "#fff0d1", x, top + 0.04, z, 0.76, 0.31, "up");
    glow(x, top + 0.16, z, i < 3 ? 2.25 : 1, warm);
    seed(x + 0.4, floor, z, 2, h, 0.28 + 0.11 * ratio, edge);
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
