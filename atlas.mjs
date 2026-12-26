// Three monochrome signs share one RGB tile. Find the grid with the
// greatest geometric mean texel density for these sign proportions.
export function atlasGrid(signs, w, h) {
  if (!signs.length) return [];
  const cells = Math.ceil(signs.length / 3);
  let best = -Infinity,
    cols,
    sw,
    sh,
    pad;
  for (let n = 1; n <= cells; n++) {
    const a = Math.floor(w / n),
      b = Math.floor(h / Math.ceil(cells / n));
    const gutter = Math.max(5, Math.floor(0.081 * Math.min(a, b)));
    const inner = a - 2 * gutter,
      high = b - 2 * gutter;
    if (inner < 22 || high < 22) continue;
    let score = 0;
    for (const sign of signs)
      score += Math.log(Math.min(high / sign.height, inner / sign.width));
    if (score > best) {
      best = score;
      cols = n;
      sw = a;
      sh = b;
      pad = gutter;
    }
  }
  if (!cols) throw new Error("Label atlas is full");
  return signs.map(({ width, height }, i) => {
    const tile = Math.floor(i / 3);
    const scale = Math.min((sw - 2 * pad) / width, (sh - 2 * pad) / height);
    return {
      x: Math.floor(sw * ((tile % cols) + 0.5)),
      y: Math.floor(sh * (Math.floor(tile / cols) + 0.5)),
      width: width * scale,
      height: height * scale,
      channel: i % 3,
      pad,
    };
  });
}
