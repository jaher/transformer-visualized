import * as T from "three";
const v = (...a) => new T.Vector3(...a);
const steel = "#233b61",
  ink = "#0a162c",
  blue = "#69b7ff",
  lilac = "#bf90ff",
  amber = "#ffbb61";

// Show the physical record that each query head reads. The simple MLA
// decoder reconstructs four K/V pairs from one stored four-channel latent.
export function sharing(
  model,
  l,
  head,
  token,
  solo,
  { box, hit, strand },
  plaque,
  tones,
  span,
) {
  const { cache, rows } = model.layers[l];
  const word = cache[token];
  const latent = !!word.latent;
  const groupCount = latent ? 1 : model.groups;
  const group = (h) => (latent ? 0 : rows[token].heads[h].group);

  const headZ = (h) => span * ((h + 0.5) / 4 - 0.5);
  const zFor = (g) => span * ((g + 0.5) / groupCount - 0.5);
  const x = -1.553;
  box(x + 0.172, -1.548, 0, 0.254, 1.516, span + 0.1, ink);
  for (const side of [-1, 1]) {
    box(x + 0.08, -1.536, side * (span / 2 + 0.021), 0.146, 1.51, 0.052, steel);
    box(
      x,
      -1.54,
      side * (span / 2 + 0.021),
      0.027,
      1.16,
      0.013,
      "#35516f",
      true,
    );
  }
  for (let h = 0; h < 4; h++) {
    const z = headZ(h),
      g = group(h);
    const on = !solo || h === head;
    const tint = on ? tones[h] : "#435472";
    const to = zFor(g);
    box(x, -1.035, z, 0.15, 0.286, 0.64, steel);
    plaque("H" + (h + 1), tint, x - 0.077, -1.035, z, 0.54, 0.22, "left");
    hit(
      x,
      -1.032,
      0.21,
      0.29,
      {
        section: "Attention",
        l,
        token,
        head: h,
        caption:
          "H" + (h + 1) + " · " + (latent ? "Latent KV" : "KV " + (g + 1)),
      },
      z,
      0.68,
    );
    const center = to + (z - to) * 0.225;
    // Angled traces make the fan to each shared group visible.
    strand(
      [
        v(x - 0.044, -1.739, center),
        v(x - 0.044, -1.606, center),
        v(x - 0.044, -1.321, z),
        v(x - 0.044, -1.156, z),
      ],
      0.02,
      tint,
      on ? 0.71 : 0,
      h * 0.14,
    );
    box(x - 0.045, -1.184, z, 0.04, 0.064, 0.145, tint, true);
  }
  const gWidth = span / groupCount;
  for (let g = 0; g < groupCount; g++) {
    const z = zFor(g);
    const w = gWidth - 0.083;
    const selected = !solo || group(head) === g;
    const h =
      group(head) === g
        ? head
        : rows[token].heads.findIndex((a) => a.group === g);
    const title = latent
      ? "LATENT"
      : groupCount === 1
        ? "SHARED KV"
        : "KV " + (g + 1);
    const caption = latent ? "Latent KV" : title;
    box(x, -1.997, z, 0.174, 0.618, w, steel);
    box(x - 0.088, -2.084, z, 0.016, 0.336, w - 0.061, ink);
    const tint = selected ? (latent ? amber : "#ceeffe") : "#778ca8";
    plaque(
      title,
      tint,
      x - 0.091,
      -1.843,
      z,
      Math.min(w - 0.038, 2.48),
      0.228,
      "left",
    );
    const vectors = latent ? [word.latent] : [word.K[g], word.V[g]];
    vectors.forEach((values, row) =>
      values.forEach((value, d) => {
        const hue = latent ? amber : row === 0 ? blue : lilac;
        const color = new T.Color(hue).multiplyScalar(
          (selected ? 1 : 0.26) * (0.102 + 0.84 * Math.abs(Math.tanh(value))),
        );
        const dz = z + (d - 1.5) * 0.218 * w;
        const y = latent ? -2.102 : -2.018 - 0.133 * row;
        box(
          x - 0.101,
          y,
          dz,
          0.024,
          latent ? 0.21 : 0.094,
          0.187 * w,
          color,
          true,
        );
      }),
    );
    hit(
      x - 0.014,
      -2.01,
      0.218,
      0.636,
      {
        section: "KV cache",
        l,
        head: h,
        token,
        caption:
          caption +
          " · " +
          model.tokens[token] +
          " · " +
          (latent ? 4 : 8) +
          " channels",
      },
      z,
      w,
    );
  }
}
