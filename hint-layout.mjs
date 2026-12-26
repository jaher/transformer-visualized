// Test the edges of each open rectangle as well as the four points
// nearest the cursor. A whole caption fits or it stays off the scene.
export function placeHint(x, y, w, h, width, height, obstacles) {
  const pad = 6,
    clearance = 6;
  const rx = width - w - pad,
    by = height - h - pad;
  if (rx < pad || by < pad) return null;
  const xs = new Set([pad, Math.floor(rx)]),
    ys = new Set([pad, Math.floor(by)]);
  const horizontal = (v) =>
    xs.add(Math.min(Math.floor(rx), Math.max(pad, Math.round(v))));
  const vertical = (v) =>
    ys.add(Math.min(Math.floor(by), Math.max(pad, Math.round(v))));
  for (const i of [0, 0.5, 1]) {
    horizontal(x - i * w);
    vertical(y - i * h);
  }
  for (const r of obstacles) {
    horizontal(Math.ceil(r.right + clearance));
    horizontal(Math.floor(r.left - w - clearance));
    vertical(Math.ceil(r.bottom + clearance));
    vertical(Math.floor(r.top - h - clearance));
  }
  const distance = (a, b, length) => Math.max(0, b - a, a - b - length);
  for (const gap of [40, 19, 8]) {
    horizontal(x + gap);
    horizontal(x - w - gap);
    vertical(y + gap);
    vertical(y - h - gap);
    let best = null,
      cost = Infinity;
    for (const top of ys) {
      const active = obstacles.filter(
        (r) => top + h + clearance > r.top && r.bottom + clearance > top,
      );
      const dy = distance(y, top, h);
      for (const left of xs) {
        if (
          active.some(
            (r) => left + w + clearance > r.left && r.right + clearance > left,
          )
        )
          continue;
        const dx = distance(x, left, w);
        const d = dx * dx + dy * dy;
        if (d < gap * gap) continue;
        const offsetX = left + w * 0.5 - x,
          offsetY = top + h * 0.5 - y;
        const score =
          d +
          0.085 * offsetX * offsetX +
          0.035 * offsetY * offsetY +
          Math.max(0, offsetY) * 1.5;
        if (score < cost) {
          best = { left, top };
          cost = score;
        }
      }
    }
    if (best) return best;
  }
  return null;
}
