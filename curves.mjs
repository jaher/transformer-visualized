// A span is bounded by two fixed endpoints used by the frustum culler.
// Build the Douglas–Peucker split tree once. The largest error along a
// chord determines which sample has to remain at the coarsest level.
const scales = [
  0.000625, 0.00125, 0.0025, 0.005, 0.0075, 0.01, 0.015, 0.02, 0.03, 0.04, 0.06,
  0.08,
];
const errors = scales.map((s) => s * s);
export function plans(points, from, to, first, change) {
  if (to - from < 2) return [];
  const level = new Uint8Array(to - from);
  const chord = points[from].clone(),
    delta = chord.clone();
  let bits = 0;
  function difference(i, start, span) {
    delta.subVectors(points[i], start);
    const fraction =
      span > 0 ? Math.max(0, Math.min(1, delta.dot(chord) / span)) : 0;
    return delta.addScaledVector(chord, -fraction);
  }
  function split(l, r, max) {
    if (r - l <= 1) return;
    const a = points[l];
    const span = chord.subVectors(points[r], a).lengthSq();
    let d = -1,
      p;
    for (let i = l + 1; i < r; i++) {
      const e = difference(i, a, span).lengthSq();
      if (e > d) {
        d = e;
        p = i;
      }
    }
    let cut = 0;
    while (cut < max && d > errors[cut]) cut++;
    level[p - from] = cut;
    bits |= 1 << cut;
    split(l, p, cut);
    split(p, r, cut);
  }
  split(from, to, scales.length);
  const result = [];
  for (let k = 0; k < scales.length; k++) {
    if (!(bits & (1 << k))) continue;
    const limit = scales[k];
    const strip = [];
    let prev = from;
    for (let i = from + 1; i <= to; i++) {
      if (i < to && level[i - from] <= k) continue;
      const a = first + 2 * prev,
        b = first + 2 * i;
      strip.push(a, a + 1, b, b, a + 1, b + 1);
      if (i > prev + 1) {
        const start = points[prev],
          span = chord.subVectors(points[i], start).lengthSq();
        for (let j = prev + 1; j < i; j++)
          if (level[j - from] === k)
            change(j, difference(j, start, span), limit);
      }
      prev = i;
    }
    result.push({ limit, indices: new Uint32Array(strip) });
  }
  return result;
}
