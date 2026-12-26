// The route weight is shared by all 32 terms feeding one output.
// Split by the sign after multiplication. Retain the existing sum order
// for the decoder output to avoid rounding differences from regrouping.
export function routedColumn(row, channel) {
  const route = row.routing[row.expert],
    weights = row.downWeights[channel];
  let plus = 0,
    minus = 0,
    peak = 0;
  const terms = weights.map((w, n) => {
    const value = w * row.product[n] * route;
    if (value > 0) plus += value;
    else minus += value;
    peak = Math.max(peak, Math.abs(value));
    return value;
  });
  return { terms, plus, minus, route, peak, net: row.down[channel] };
}
export function levelRails(row, x) {
  const groups = row.down.map((_, i) => routedColumn(row, i));
  const scale = Math.max(1e-12, ...groups.flatMap((g) => [g.plus, -g.minus]));
  const rails = [];
  for (const [channel, { terms, plus, minus }] of groups.entries()) {
    for (const side of [-1, 1]) {
      const sum = side > 0 ? plus : minus;
      if (!sum) continue;
      const strongest = side > 0 ? Math.max(...terms) : Math.min(...terms);
      const neuron = terms.indexOf(strongest);
      const h = (Math.abs(sum) * 2.54) / scale;
      rails.push({
        channel,
        neuron,
        x: x + side * 0.527,
        y: 0.564 + h * 0.5,
        z: (channel - 7.5) * 0.35,
        h,
        side,
        sum,
      });
    }
  }
  return rails;
}
