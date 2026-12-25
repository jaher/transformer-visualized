import { decode, draw, sample } from "../decoder.mjs";
import assert from "node:assert/strict";
for (const temperature of [0.25, 0.97, 1, 2.5]) {
  const m = decode("from here through space", { temperature });
  let left = 0;
  m.ranking.forEach((item, i) => {
    if (left < 1 && left + item.p > left) {
      const hit = draw(m, left);
      assert.equal(hit.rank, i);
      assert.equal(hit.token, item.token);
      assert.equal(hit.low, left);
      assert.equal(
        hit.high,
        i === m.ranking.length - 1 ? 1 : Math.min(left + item.p, 1),
      );
    }
    left += item.p;
  });
  for (let j = 0; j < 4096; j++) {
    const u = j / 4096;
    const hit = draw(m, u);
    assert.equal(hit.token, sample(m, u));
    assert(hit.low <= u && u < hit.high);
  }
}
for (const x of [-1, 1, Infinity, NaN])
  assert.throws(() => draw({}, x), RangeError);
assert.equal(draw({ ranking: [{ p: 0 }, { p: 1 }] }, 0).rank, 1);
console.log("19 cumulative bands at four temperatures and 16,384 draws passed");
