import assert from "node:assert/strict";
import { atlasGrid } from "../atlas.mjs";

let count = 0,
  pairs = 0;
for (const h of [512, 1024]) {
  for (let n = 1; n <= 144; n++) {
    const signs = Array.from({ length: n }, (_, i) => ({
      width: 0.21 + (i % 21) * 0.163,
      height: 0.19 + (i % 9) * 0.088,
    }));
    const entries = atlasGrid(signs, 1024, h);
    for (const [i, e] of entries.entries()) {
      const { width, height, x, y, pad, channel } = e;
      assert.equal(channel, i % 3);
      assert(
        Math.abs(width / height - signs[i].width / signs[i].height) < 1e-9,
      );
      const inside = (x, w, edge) =>
        Math.min(x, edge - x) - Math.ceil(w * 0.5) >= pad - 1;
      assert(inside(x, width, 1024) && inside(y, height, h));
      count++;
      for (let j = channel; j < i; j += 3) {
        const a = entries[j];
        assert(
          Math.abs(a.x - x) >= (width + a.width) * 0.5 + pad ||
            Math.abs(a.y - y) >= (height + a.height) * 0.5 + pad,
        );
        pairs++;
      }
    }
  }
}
console.log(
  count,
  "texture rectangles with uniform physical scale and",
  pairs,
  "same-channel gutter checks",
);
