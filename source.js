// A second elevated bank encodes the source in parallel. The gold bus from
// its output carries the same normalized source to every cross-attention port.
export function sourceBank(
  model,
  { V, box, led, glow, line, plaque, zone, seed, colors },
) {
  const { encoder } = model,
    n = encoder.tokens.length;
  const plate = "#183550",
    teal = "#42ffe9",
    warm = "#ffc477";
  const lane = (i) => -11 + (i - (n - 1) / 2) * Math.min(0.86, 5 / n);
  const beam = (a, b, width, color) => line(V(...a), V(...b), width, color);
  const label = (text, x, y, z, w = 3) => plaque(text, teal, x, y, z, w, 0.42);
  for (let i = 0; i < n; i++) {
    const z = lane(i);
    box(-12.8, 3, z, 2.9, 0.53, Math.min(0.78, 4.6 / n), plate);
    led(-12.8, 3.3, z, 2.8, 0.06, Math.min(0.7, 4 / n), teal);
    led(-1, 3, z, 23, 0.046, 0.052, teal);
    seed(0, 3, z, 0, 0, 0.16, teal);
  }
  label("SOURCE", -12.8, 2.42, -8);
  encoder.layers.forEach(({ rows }, l) => {
    const x = -9.6 + l * 7;
    box(x + 2.7, 1.1, -11, 6.5, 0.46, 6.18, plate);
    led(x + 2.7, 1, -7.88, 6.5, 0.06, 0.06, teal);
    label("ENCODER 0" + (l + 1), x + 2.7, 1.3, -7.83);
    zone(
      "Encoder",
      l,
      x + 2.7,
      3.45,
      -11,
      6.45,
      5.1,
      6.3,
      0,
      n - 1,
      "Encoder " + (l + 1),
    );
    for (const sign of [-1, 1]) {
      box(x, 3.25, -11 + sign * 2.94, 0.31, 4.36, 0.31, plate);
      led(x - 0.17, 3.25, -11 + sign * 2.94, 0.04, 4.36, 0.11, teal);
    }
    box(x, 5.5, -11, 0.36, 0.3, 6.22, plate);
    led(x - 0.2, 5.5, -11, 0.036, 0.08, 6.2, teal);
    // Bidirectional routing for the final source query, over all source keys.
    rows.at(-1).heads.forEach(({ weights }, h) => {
      const px = x + 0.62 + h * 0.67;
      weights.forEach((w, i) => {
        const point = (t) => [
          px + 0.15 * Math.sin(t * Math.PI * 2),
          3.13 +
            (0.54 + Math.abs(lane(n - 1) - lane(i)) * 0.62) *
              Math.sin(Math.PI * t),
          lane(i) * (1 - t) + lane(n - 1) * t,
        ];
        for (let k = 0; k < 14; k++)
          beam(
            point(k / 14),
            point((k + 1) / 14),
            0.026 + 0.092 * w,
            colors[h],
          );
      });
      glow(px, 3.4, -11, 3.6, colors[h]);
    });
    for (let i = 0; i < 32; i++) {
      const xx = x + 3.55 + (i % 3) * 0.79,
        zz = -13.5 + Math.floor(i / 3) * 0.49;
      const height = 0.9 + 3.9 * Math.abs(Math.tanh(rows.at(-1).product[i]));
      box(xx, 1.39 + height * 0.5, zz, 0.48, height, 0.32, plate);
      led(xx, 1.42 + height, zz, 0.5, 0.09, 0.34, teal);
      led(xx - 0.26, 1.39 + height * 0.5, zz, 0.03, height, 0.12, colors[1]);
    }
    // Decoder queries attend to the encoder memory. Arc width encodes the
    // last target token's actual per-head weights over the source positions.
    const query = model.layers[l].rows.at(-1).cross;
    zone(
      "Cross-attention",
      l,
      x + 1.84,
      3.1,
      -5.76,
      3.4,
      5.8,
      3.68,
      0,
      model.tokens.length - 1,
      "Cross-attention",
    );
    query.heads.forEach(({ weights }, h) => {
      const xx = x + 0.52 + h * 0.77;
      box(xx, 3, -7.1, 0.47, 1.6, 0.48, plate);
      led(xx, 3, -6.84, 0.28, 1.52, 0.05, colors[h]);
      weights.forEach((w, j) => {
        seed(xx, 3, -7.1, 5, w, 0.28 + 0.47 * w, colors[h]);
        const point = (t) => [
          xx + (((j - (n - 1) / 2) * 0.61) / n) * (1 - t),
          3 - 2.3 * t + (1 + 3.85 * w) * Math.sin(t * Math.PI),
          -7.1 + 4.4 * t,
        ];
        for (let k = 0; k < 18; k++)
          beam(point(k / 18), point((k + 1) / 18), 0.02 + 0.085 * w, colors[h]);
      });
    });
    label("CROSS", x + 1.65, 2.19, -6.76, 2.3);
  });
  box(11.3, 3, -11, 1.4, 2.8, 6, plate);
  for (let i = 0; i < n; i++)
    led(11.31, 4.44, lane(i), 1.44, 0.08, Math.min(0.46, 4 / n), warm);
  beam([11.3, 3, -8], [11.3, 3, -7.1], 0.09, warm);
  beam([11.3, 3, -7.1], [-9, 3, -7.1], 0.09, warm);
  label("MEMORY", 11.3, 3.52, -7.95, 2.35);
}
