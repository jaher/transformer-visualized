// Clear the expert routing bars even when a single expert receives
// all the mass. Their maximum elevation is 3.62 + .21 + 1.55 + .034.
export const chamberBase = 5.86;
export const banks = [
  ["gate", "Gate", "#5eb4ff"],
  ["up", "Up", "#ca80ff"],
  ["product", "SiLU × Up", "#46efc1"],
  ["down", "Down", "#ffae66"],
];
export const rail = (layer, bank) => -9.6 + 7 * layer + 3.87 + 0.676 * bank;

// Two banks flank the clear lane for tokens. Each half shows one
// strong term of a sum, never the entire contribution to an output.
function route(row, half) {
  const out = half * 8;
  let index = half * 16,
    max = -1;
  for (let j = index; j < 16 + half * 16; j++) {
    const magnitude = Math.abs(row.downWeights[out][j] * row.product[j]);
    if (magnitude > max) {
      index = j;
      max = magnitude;
    }
  }
  return { index, out };
}
export function cylinders(row, l, token) {
  const cells = [];
  const lead = [route(row, 0), route(row, 1)];
  banks.forEach(([key, label, tint], b) => {
    const values = row[key];
    const half = values.length / 2;
    const limit = Math.max(...values.map(Math.abs), 1e-10);
    values.forEach((value, d) => {
      const group = d < half ? 0 : 1;
      const side = 1 - 2 * group;
      const strength = Math.abs(value) / limit;
      const h = 0.37 + strength * 1.79;
      const x = rail(l, b);
      const z = ((d % half) - (half - 1) / 2) * (6.4 / half);
      const base = side > 0 ? 0.935 : -0.56,
        tip = base + side * h;
      const w = b === 3 ? 0.251 : 0.233;
      const { index, out } = lead[group];
      const active = b === 3 ? d === out : d === index;
      cells.push({
        l,
        b,
        d,
        x,
        y: (base + tip) * 0.5,
        z,
        h,
        base,
        tip,
        side,
        w,
        depth: b === 3 ? 0.304 : 0.17,
        strength,
        value,
        token,
        tint,
        active,
        caption: label + " " + (d + 1) + " · " + value.toFixed(4),
        key: active ? { neuron: index, index: out } : b === 3 ? 32 + d : d,
      });
    });
  });
  return cells;
}

// Intersect the cap and the eight side planes. A ray through the open
// corners of the broad-phase box should reach the next visible cell.
export const sides = 8;
export const faceDirections = Array.from({ length: sides }, (_, i) => {
  const a = (i * 2 * Math.PI) / sides;
  return [Math.cos(a), Math.sin(a)];
});
export const support = Math.cos(Math.PI / sides);
export function intersectCell(c, { origin: o, direction: d }) {
  const x = (o.x - c.x) / c.w,
    y = o.y - c.y,
    z = (o.z - c.z) / c.depth;
  const dx = d.x / c.w,
    dz = d.z / c.depth;
  let near = 0,
    far = Infinity;
  if (Math.abs(d.y) < 1e-12) {
    if (Math.abs(y) > 0.5 * c.h) return Infinity;
  } else {
    const t = -y / d.y,
      r = (0.5 * c.h) / Math.abs(d.y);
    near = Math.max(0, t - r);
    far = t + r;
  }
  for (const [a, b] of faceDirections) {
    const gap = support - a * x - b * z,
      rate = a * dx + b * dz;
    if (Math.abs(rate) < 1e-12) {
      if (gap < 0) return Infinity;
    } else if (rate > 0) far = Math.min(far, gap / rate);
    else near = Math.max(near, gap / rate);
    if (near > far) return Infinity;
  }
  return near > 0 ? near : Infinity;
}

// On the raised instrument, both halves of the 32-wide projections
// point upward. Read all three banks in the same order. The fourth
// bank is the 16-channel routed sum, with its own magnitude scale.
export function chamberCells(row, bank, selected) {
  const [key, label, tint] = banks[bank];
  const values = row[key];
  const max = Math.max(1e-10, ...values.map(Math.abs));
  const x = (bank - 1.5) * 1.71;
  return values.map((value, d) => {
    const strength = Math.abs(value) / max;
    const h = 0.34 + 2.42 * strength,
      base = 0.52;
    return {
      b: bank,
      d,
      value,
      tint,
      strength,
      h,
      base,
      x: bank === 3 ? x : x + (d < 16 ? -0.314 : 0.314),
      z: ((d % 16) - 7.5) * 0.35,
      y: base + h * 0.5,
      tip: base + h,
      side: 1,
      w: bank === 3 ? 0.394 : 0.246,
      depth: 0.165,
      active: d === selected,
      caption: label + " " + (d + 1) + " · " + value.toFixed(4),
    };
  });
}
