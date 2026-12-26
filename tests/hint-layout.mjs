import assert from "node:assert/strict";
import { placeHint } from "../hint-layout.mjs";
// Compare against an exhaustive search on small integer screens, where
// even eight pixels of pointer clearance can exhaust an available gap.
let seed = 1513,
  placed = 0,
  hidden = 0;
const random = (n) =>
  (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) % n;
for (let i = 0; i < 4000; i++) {
  const width = 20 + random(104),
    height = 28 + random(67);
  const w = 1 + random(55),
    h = 1 + random(18);
  const x = random(width),
    y = random(height);
  const obstacles = Array.from({ length: random(8) }, () => {
    const left = random(width + 20) - 10,
      top = random(height + 8) - 4;
    return {
      left,
      top,
      right: left + random(50) + 1,
      bottom: top + random(42) + 1,
    };
  });
  const fits = (u, v) =>
    u >= 6 &&
    v >= 6 &&
    u + w <= width - 6 &&
    v + h <= height - 6 &&
    Math.hypot(Math.max(0, x - u - w, u - x), Math.max(0, y - v - h, v - y)) >=
      8 &&
    obstacles.every(
      (r) =>
        u >= r.right + 6 ||
        v >= r.bottom + 6 ||
        u + w <= r.left - 6 ||
        v + h <= r.top - 6,
    );
  const result = placeHint(x, y, w, h, width, height, obstacles);
  if (result) {
    assert(fits(result.left, result.top));
    placed++;
  } else {
    for (let u = 6; u <= width - 6 - w; u++)
      for (let v = 6; v <= height - 6 - h; v++)
        assert(
          !fits(u, v),
          JSON.stringify({ x, y, w, h, width, height, obstacles, u, v }),
        );
    hidden++;
  }
}
assert(placed > 400 && hidden > 400);
console.log(
  "4000 small screens, " +
    placed +
    " clear captions and " +
    hidden +
    " without a safe placement",
);
