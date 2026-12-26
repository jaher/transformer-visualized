// The encoder bank shares the decoder's material. It has a lower roof
// to leave the source carriers a clear passage between the gates.
export const canopy = 4.58;
const strongest = (values) =>
  values.reduce((k, v, i) => (Math.abs(v) > Math.abs(values[k]) ? i : k), 0);
export const furnaceX = (l, i) => -9.6 + l * 7 + 3.655 + i * 0.424;
export function sourceCells(row, l, query) {
  const cells = [];
  const weights = row.downWeights;
  const terms = weights.map((w) =>
    w.map((v, i) => v * row.product[i] * row.routing[row.expert]),
  );
  const peak = terms.map(strongest);
  const index = strongest(terms.map((col, d) => col[peak[d]]));
  const neuron = peak[index];
  for (const b of [2, 3]) {
    const out = b === 3;
    const values = out ? row.down : row.product;
    const max = Math.max(...values.map(Math.abs), 1e-10);
    values.forEach((value, d) => {
      const x = furnaceX(l, out ? 4 : d % 4);
      const z =
        -11 + (out ? d - 7.5 : Math.floor(d / 4) - 3.5) * (out ? 0.326 : 0.652);
      const base = 1.524;
      const strength = Math.abs(value) / max;
      const h = 0.52 + 2.25 * strength;
      const key = {
        query,
        neuron: out ? peak[d] : d,
        index: out ? d : strongest(terms.map((col) => col[d])),
      };
      cells.push({
        l,
        b,
        d,
        x,
        y: base + h * 0.5,
        z,
        base,
        h,
        tip: base + h,
        side: 1,
        w: 0.194,
        depth: out ? 0.151 : 0.284,
        strength,
        value,
        key,
        tint: out ? "#ffae66" : "#46efc1",
        active: d === (out ? index : neuron),
        caption:
          "Source " +
          (query + 1) +
          (out ? " · Down " : " · SiLU × Up ") +
          (d + 1) +
          " · " +
          value.toFixed(4),
      });
    });
  }
  return cells;
}
