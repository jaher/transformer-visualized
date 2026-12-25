import * as T from "three";
import { precisionTrace } from "./cache.mjs";
const v = (...p) => new T.Vector3(...p);
const navy = "#0f1d38",
  iron = "#243653",
  steel = "#435878",
  ice = "#60d5ff",
  mint = "#70f4ca",
  gold = "#ffbc65",
  pink = "#ff7395";
const palette = { Sign: pink, Exponent: gold, Fraction: ice, Integer: mint };
const turn = Math.PI * 2;

export function field(store, j) {
  if (j === 0) return "Sign";
  if (store.precision.startsWith("INT")) return "Integer";
  return j <= (store.bits === 32 ? 8 : 4) ? "Exponent" : "Fraction";
}

// The dial runs clockwise, high bit first. The two banks compare a
// decoder projection with the rounded numbers actually read by attention.
export function precisionDeck(
  model,
  l,
  { box, beam, hit, dial, ring, packet },
  plaque,
  token,
  scalar,
  bit,
) {
  const layer = model.layers[l],
    { store } = layer;
  const {
    reference,
    packet: stored,
    errors,
    d,
    binary,
    raw,
    name,
  } = precisionTrace(layer, token, scalar);
  const role = { section: "Quantization", l, token, head: 0 };
  const x = -1.95,
    y = 2.68;
  box(-0.04, 0.1, -0.12, 8.96, 0.27, 1.94, iron);
  box(-0.04, 0.173, 0.864, 8.87, 0.032, 0.018, ice, true);
  for (const px of [-3.78, -0.1, 1.7, 3.86]) {
    beam(v(px, 0.08, -0.54), v(px * 0.4, 1, -2.58), 0.21, iron, false);
    beam(v(px, 0.08, -0.39), v(px * 0.4, 1.13, -2.58), 0.04, ice);
  }
  dial(x, y, -0.54, 2.57, 0.68, iron);
  dial(x, y, -0.13, 2.47, 0.31, navy);
  ring(x, y, 0.039, 2.416, 0.022, ice, true);
  ring(x, y, 0.049, 2.33, 0.067, iron);
  ring(x, y, 0.05, 1.63, 0.064, steel);
  ring(x, y, 0.055, 1.108, 0.015, ice, true);
  const hex =
    store.bits === 4
      ? binary
      : "0x" +
        raw
          .toString(16)
          .toUpperCase()
          .padStart(store.bits / 4, "0");
  plaque(
    name + " / " + store.precision,
    mint,
    x,
    y + 0.543,
    0.084,
    1.74,
    0.273,
  );
  plaque(hex, "#f0feff", x, y + 0.195, 0.091, 1.978, 0.379);
  plaque(reference[d].toFixed(5), ice, x, y - 0.181, 0.091, 1.82, 0.242);
  plaque(stored.values[d].toFixed(5), gold, x, y - 0.47, 0.091, 1.72, 0.242);
  plaque(
    "Δ " + errors[d].toExponential(1),
    pink,
    x,
    y - 0.751,
    0.091,
    1.451,
    0.204,
  );
  for (let j = 0; j < 64; j++) {
    const angle = (turn * j) / 64;
    box(
      x + 2.324 * Math.sin(angle),
      y + 2.324 * Math.cos(angle),
      0.065,
      0.017,
      j % 8 ? 0.048 : 0.12,
      0.015,
      j % 8 ? steel : ice,
      true,
      -angle,
    );
  }
  for (let j = 0; j < store.bits; j++) {
    const a = (turn * j) / store.bits,
      sx = Math.sin(a),
      sy = Math.cos(a);
    const w = Math.min(0.61, 10.41 / store.bits);
    const px = x + 1.93 * sx,
      py = y + 1.93 * sy;
    const value = Number(binary[j]);
    const tone = palette[field(store, j)];
    const raised = bit === j;
    const h = (value ? 0.447 : 0.133) + (raised ? 0.29 : 0);
    box(px, py, 0.051 + h * 0.5, w, 0.624, h, raised ? steel : iron, false, -a);
    box(
      px,
      py,
      0.054 + h,
      w * 0.81,
      0.486,
      0.034,
      value ? tone : new T.Color(tone).multiplyScalar(0.075),
      true,
      -a,
    );
    box(
      x + 2.21 * sx,
      y + 2.21 * sy,
      h + 0.08,
      w * 0.94,
      0.051,
      0.028,
      raised ? "#ffffff" : tone,
      true,
      -a,
    );
    if (raised || value)
      packet(
        v(px, py, 0.041),
        v(px, py, h + 0.16),
        tone,
        0.68,
        j * 0.646,
        0.34,
      );
    const low = turn * (0.25 - (j + 0.5) / store.bits);
    ring(
      x,
      y,
      0.073,
      1.55,
      0.104,
      tone,
      true,
      low + 0.021,
      low + turn / store.bits - 0.021,
    );
    if (raised) {
      ring(
        x,
        y,
        0.092,
        1.413,
        0.05,
        "#ffffff",
        true,
        low + 0.015,
        low + turn / store.bits - 0.015,
      );
      beam(
        v(x + sx * 1.06, y + sy * 1.06, 0.11),
        v(px, py, h + 0.197),
        0.033,
        "#ffffff",
      );
    }
    const radius = Math.min(0.66, 11.3 / store.bits);
    hit(
      px,
      py,
      radius,
      radius,
      {
        ...role,
        key: { scalar: d, bit: j },
        caption:
          field(store, j) + " bit " + (store.bits - 1 - j) + " · " + value,
      },
      0.05 + h / 2,
      h + 0.176,
    );
  }
  const max = Math.max(
    0.001,
    ...reference.map(Math.abs),
    ...stored.values.map(Math.abs),
  );
  const latent = model.cfg.attention === "MLA";
  const banks = latent ? 1 : 2;
  const rows = store.width / banks;
  const stride = Math.min(0.91, 4.21 / rows);
  const lane = (b) => 1.72 + b * 1.85 + (latent ? 0.944 : 0);
  const cy = 2.43;
  box(2.66, 2.69, -0.336, 3.89, 4.98, 0.811, navy);
  for (let g = 0; g < banks; g++) {
    const px = lane(g);
    box(px, cy, 0.096, 1.78, 4.52, 0.17, iron);
    box(px, cy, 0.209, 1.66, 4.38, 0.11, navy);
    plaque(
      latent ? "LATENT" : g ? "VALUE" : "KEY",
      g ? gold : ice,
      px,
      4.926,
      0.22,
      1.73,
      0.31,
    );
    for (let k = 0; k < rows; k++) {
      const i = g * rows + k,
        active = i === d;
      const py = cy + ((rows - 1) / 2 - k) * stride;
      const z = active ? 0.735 : 0.422;
      box(
        px,
        py,
        (z + 0.2) / 2,
        1.65,
        stride * 0.95,
        z - 0.2,
        active ? steel : iron,
      );
      if (active) {
        box(px, py + stride * 0.432, z + 0.034, 1.64, 0.026, 0.044, mint, true);
        box(px, py - stride * 0.432, z + 0.034, 1.64, 0.026, 0.044, mint, true);
        const a = v(px - 0.82, py, z + 0.13),
          b = v(0.73, py, z + 0.13);
        beam(a, b, 0.03, mint);
        packet(a, b, mint, 0.64, 0, 0.37);
      }
      const vals = [reference[i], stored.values[i]];
      vals.forEach((n, u) => {
        const width = 0.036 + (1.33 * Math.abs(n)) / max;
        const pos = py + (u ? -0.185 : 0.185) * stride;
        box(
          px - 0.749,
          pos,
          z + 0.057,
          0.077,
          stride * 0.249,
          0.066,
          n < 0 ? pink : steel,
          n < 0,
        );
        box(
          px - 0.642 + width / 2,
          pos,
          z + 0.056,
          width,
          stride * 0.28,
          0.091,
          u ? gold : ice,
          true,
        );
      });
      const label = (latent ? "Latent" : g ? "Value" : "Key") + " " + (k + 1);
      hit(
        px,
        py,
        1.66,
        stride,
        {
          ...role,
          key: { scalar: i, bit: -1 },
          caption:
            label +
            " · " +
            reference[i].toFixed(4) +
            " → " +
            stored.values[i].toFixed(4),
        },
        (z + 0.2) / 2,
        z + 0.012,
      );
    }
  }
  for (const sx of [0.72, 4.59]) {
    box(sx, 2.72, 0.204, 0.106, 4.96, 0.68, iron);
    box(sx, 2.72, 0.55, 0.03, 4.89, 0.026, ice, true);
  }
  plaque(store.stride + " B / TOKEN", gold, 2.645, 0.216, 0.926, 2.93, 0.231);
}
