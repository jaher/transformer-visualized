import { Color, Vector3 } from "three";
import { link } from "./links.mjs";
const v = (...args) => new Vector3(...args);
const steel = "#233853",
  iron = "#112138",
  silver = "#6283a7",
  gold = "#ffcb76",
  mint = "#5debe3",
  rose = "#ff84a9";
const tones = ["#54ffe2", "#62bdff", "#bc8aff", "#ff75af"];
const scale = (color, w) => new Color(color).multiplyScalar(w);
const word = (t, n = 10) =>
  Array.from(t).length > n
    ? Array.from(t)
        .slice(0, n - 1)
        .join("") + "…"
    : t;
const pct = (w) => (100 * w).toFixed(1) + "%";
// Lift the real source and destination ports above the surrounding deck.
// Local +X runs from encoder memory toward the decoder. Each colored
// outer shell is a key/value pair, with one beam per incoming source.
export function bridge(model, layer, tools, plaque, query, head, key, cross) {
  const { hit, box, ring, dial, beam, strand } = tools;
  const edge = link(model, cross, layer, query, head, key);
  const { h, q, k, queries, keys, weights } = edge;
  const n = keys.length;
  const tint = tones[h];
  const tall = innerWidth / innerHeight < 0.76;
  const extension = tall ? 2.78 : 0;
  const target = (j) => 3.94 + extension - (1.13 + extension / 3) * j;
  const item = (key, which, caption) => ({
    section: cross ? "Cross-attention" : "Encoder",
    l: layer,
    token: cross ? q : model.tokens.length - 1,
    head: which,
    key: { query: q, key },
    caption,
  });
  const left = -3.0,
    right = 3.05;
  const pitch = Math.min(1.12 + extension / 5, (4.55 + extension) / n),
    sy = (j) => 2.245 + extension * 0.5 + pitch * ((n - 1) / 2 - j);
  // Structural trusses line up with the physical bus underneath.
  for (const sign of [-1, 1]) {
    const x = sign * 3.03;
    box(x, -0.26, 0, 2.39, 0.42, 1.63, steel);
    box(x, -0.48, 0, 2.06, 0.12, 1.44, iron);
    for (const offset of [-0.83, 0.83]) {
      box(x + offset, -2.92, 0.05, 0.26, 4.92 + extension, 0.54, iron);
      box(
        x + offset,
        -2.92,
        0.33,
        0.083,
        4.8,
        0.036,
        sign < 0 ? mint : tint,
        true,
      );
    }
    // Backplane and contact strips remain visible between the port housings.
    box(x, 2.36 + extension * 0.5, -0.726, 1.98, 4.75 + extension, 0.167, iron);
    for (let j = 0; j < 7; j++) {
      const dx = (j - 3) * 0.222;
      box(
        x + dx,
        2.36 + extension * 0.5,
        -0.627,
        0.051,
        4.72 + extension,
        0.034,
        steel,
      );
      if (j % 2 === 0)
        box(
          x + dx,
          2.36 + extension * 0.5,
          -0.603,
          0.018,
          4.71 + extension,
          0.021,
          scale(sign < 0 ? mint : tint, 0.136),
          true,
        );
    }
    for (const side of [-1, 1]) {
      box(
        x + side,
        2.38 + extension * 0.5,
        -0.4,
        0.16,
        5.07 + extension,
        0.52,
        silver,
      );
      box(
        x + side,
        2.36 + extension * 0.5,
        -0.13,
        0.035,
        5.05 + extension,
        0.018,
        sign < 0 ? mint : tint,
        true,
      );
      for (let j = 0; j < 9; j++)
        box(
          x + side,
          0.03 + j * (0.597 + extension / 8),
          -0.099,
          0.185,
          0.061,
          0.121,
          steel,
        );
    }
    box(x, 4.92 + extension, -0.12, 2.2, 0.44, 0.98, iron);
    box(
      x,
      5.16 + extension,
      -0.12,
      2.26,
      0.038,
      1.02,
      sign < 0 ? mint : tint,
      true,
    );
  }
  plaque(
    cross ? "MEMORY" : "SOURCE",
    mint,
    left,
    4.92 + extension,
    0.39,
    1.97,
    0.38,
  );
  plaque(
    "Q" + (q + 1) + " " + word(queries[q]),
    tint,
    right,
    4.92 + extension,
    0.39,
    1.97,
    0.38,
  );
  box(0.02, -0.228, -0.29, 4.14, 0.3, 0.7, steel);
  for (const a of [-1, 1])
    beam(v(0, -0.27, -0.39), v(1.91 * a, 0.42, -0.39), 0.12, silver, false);
  box(0, -0.21, 0.258, 3.63, 0.555, 0.413, iron);
  plaque(
    "Q" + (q + 1) + " · K" + (k + 1) + "    " + pct(weights[k]),
    gold,
    0,
    -0.21,
    0.47,
    3.39,
    0.459,
  );
  box(0, 0.112, 0.285, 3.44, 0.041, 0.153, steel);
  box(
    -1.72 * (1 - weights[k]),
    0.119,
    0.291,
    3.44 * weights[k],
    0.061,
    0.17,
    gold,
    true,
  );
  const info = (j, which = h) =>
    item(
      j,
      which,
      "H" +
        (which + 1) +
        " · Q" +
        (q + 1) +
        " → K" +
        (j + 1) +
        " · " +
        keys[j] +
        " · " +
        pct(weights[j]),
    );
  const from = (j) => v(-1.86, sy(j), 0.41);
  const to = (j) => v(1.913, target(j), 0.34);
  for (let j = 0; j < n; j++) {
    const y = sy(j),
      on = k === j,
      c = on ? gold : mint,
      w = weights[j];
    const z = on ? 0.44 : 0.307;
    box(left, y, -0.035, 2.053, pitch * 0.882, 0.63, steel);
    box(left, y, z - 0.11, 2, pitch * 0.82, 0.225, iron);
    const label = n > 9 ? "K" + (j + 1) + " " + pct(w) : word(keys[j], 12);
    plaque(
      label,
      on ? gold : "#dcefff",
      left,
      n > 9 ? y : y + pitch * 0.14,
      z + 0.018,
      1.908,
      Math.min(n > 9 ? 0.353 : 0.389, pitch * (n > 9 ? 0.78 : 0.418)),
    );
    if (n <= 9) {
      plaque(
        pct(w),
        c,
        left - 0.5,
        y - pitch * 0.206,
        z + 0.018,
        0.86,
        Math.min(0.253, pitch * 0.258),
      );
      box(left + 0.445, y - pitch * 0.21, z, 0.868, 0.054, 0.034, steel);
      box(
        left + 0.011 + w * 0.434,
        y - pitch * 0.21,
        z + 0.027,
        Math.max(0.012, w * 0.868),
        0.059,
        0.037,
        c,
        true,
      );
    }
    box(-1.899, y, 0.26, 0.29, Math.min(0.32, pitch * 0.48), 0.31, steel);
    box(-1.855, y, 0.425, 0.18, Math.min(0.16, pitch * 0.305), 0.04, c, true);
    hit(-3.01, y, 2.34, pitch * 0.94, info(j), z, 0.54);
  }
  // Each query port shows all four signed output channels of its head.
  for (let j = 0; j < 4; j++) {
    const r = link(model, cross, layer, q, j),
      active = j === h,
      y = target(j),
      color = tones[j];
    const front = active ? 0.586 : 0.362;
    box(right, y, -0.06, 2.06, 1.042, 0.703, steel);
    box(right, y, front - 0.117, 2.048, 0.973, 0.25, iron);
    box(4.039, y, front, 0.039, 0.958, 0.045, color, true);
    dial(2.475, y, front, 0.371, 0.093, steel);
    ring(2.475, y, front + 0.056, 0.338, active ? 0.068 : 0.032, color, true);
    ring(2.475, y, front + 0.057, 0.404, 0.014, silver, true);
    plaque("H" + (j + 1), color, 2.475, y, front + 0.063, 0.448, 0.263);
    box(1.933, y, 0.222, 0.329, 0.382, 0.335, steel);
    box(1.893, y, 0.402, 0.19, 0.237, 0.09, color, true);
    for (const [d, value] of r.value.entries()) {
      const x = 3.039 + d * 0.234;
      const delta = 0.393 * Math.tanh(value);
      box(x, y, front + 0.02, 0.183, 0.848, 0.051, steel);
      box(
        x,
        y + delta / 2,
        front + 0.051,
        0.149,
        Math.max(0.02, Math.abs(delta)),
        0.039,
        value < 0 ? rose : mint,
        true,
      );
      box(x, y, front + 0.079, 0.184, 0.013, 0.026, "#c4e4ff", true);
    }
    hit(
      3.01,
      y,
      2.25,
      1.083,
      item(j === h ? k : r.best, j, "Head " + (j + 1) + " · " + queries[q]),
      front,
      0.59,
    );
  }
  for (const j of [0, 1, 2, 3]) {
    const { weights: list, best } = link(model, cross, layer, q, j);
    const active = j === h;
    for (const [i, w] of list.entries()) {
      if (!active && i !== best) continue;
      const on = active && i === k;
      const a = from(i),
        b = to(j);
      const points = [];
      const color = active
        ? on
          ? gold
          : scale(tones[j], 0.38 + 0.62 * Math.sqrt(w))
        : scale(tones[j], 0.157);
      const width = active ? 0.023 + 0.115 * Math.sqrt(w) : 0.026;
      for (let d = 0; d <= 26; d++) {
        const u = d / 26,
          t = u * u * (3 - 2 * u),
          curve = Math.sin(Math.PI * u);
        const p = v(
          a.x + (b.x - a.x) * u,
          (1 - t) * a.y + t * b.y + curve * (0.68 + 0.46 * w),
          (1 - u) * a.z + u * b.z + curve * (active ? 0.59 + 0.96 * w : -1.51),
        );
        if (active && d && d < 26) {
          const r = Math.max(0.082, width * 1.07);
          hit(p.x, p.y, r + 0.16, r + 0.2, info(i), p.z, r + 0.145);
        }
        points.push(p);
      }
      strand(
        points,
        width,
        color,
        active ? 0.37 + 0.34 * w : 0.27,
        i * 0.641 + j * 0.273,
      );
      if (on) {
        for (const d of [6, 12, 18]) {
          const p = points[d];
          box(p.x, p.y, p.z, 0.152, 0.152, 0.152, "#fff6d8", true, 0.785);
        }
      }
    }
  }
}
