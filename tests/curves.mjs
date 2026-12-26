import assert from "node:assert/strict";
import { Vector3, Line3 } from "three";
import { selfArc, loopSteps } from "../exchange.mjs";
import { plans } from "../curves.mjs";

// Check every chord against the original samples. Include a closed
// self-attention loop, almost-straight spans and section boundaries.
const points = (n, fn) =>
  Array.from({ length: n + 1 }, (_, i) => new Vector3(...fn(i / n)));
const paths = [
  points(24, (t) => [
    2 + 0.22 * (1 - t),
    4.09 - 3.39 * t + 5.65 * Math.sin(t ** 1.7 * Math.PI),
    -7.1 + 4.4 * t,
  ]),
  points(16, (t) => [
    0.14 * Math.sin(2 * Math.PI * t),
    0.46 * Math.sin(Math.PI * t),
    0,
  ]),
  points(168, (t) => [
    24 * t,
    0.16 * Math.sin(12 * Math.PI * t),
    2.6 + 1.64 * Math.sin(6 * Math.PI * t) ** 2,
  ]),
  points(144, (t) => [
    21 * t,
    0.11 * Math.sin(12 * Math.PI * t),
    0.81 * Math.sin(6 * Math.PI * t) ** 2,
  ]),
  points(1, (t) => [t, 0.23, 0]),
  points(12, () => [1, 1, 1]),
  points(12, (t) => [t, 2 * t, t * t * 0.0001]),
];
// Measure the actual gap between a point on the analytic loop and
// its displayed chord, independent of the simplification algorithm.
const loop = selfArc(0, 0, 0);
const arc = Array.from({ length: loopSteps + 1 }, (_, i) =>
  loop(i / loopSteps),
);
paths.push(arc);
function deviation(count) {
  let peak = 0;
  const line = new Line3(),
    foot = new Vector3();
  for (let i = 0; i < count; i++) {
    line.set(loop(i / count), loop((i + 1) / count));
    for (let k = 0; k < 256; k++) {
      const point = loop((i + k / 256) / count);
      peak = Math.max(
        peak,
        line.closestPointToPoint(point, true, foot).distanceTo(point),
      );
    }
  }
  return peak;
}
const before = deviation(16),
  after = deviation(loopSteps);
assert(after < 0.00049 && after < before / 6);
console.log("Terminal loop peak deviation", before, "→", after);
for (const length of [14, 20, 28])
  for (let sep = 0; sep <= 15; sep++)
    paths.push(
      points(length, (t) => [
        0.08 * Math.sin(t * Math.PI),
        (0.75 + 0.33 * sep) * Math.sin(Math.PI * t),
        sep * 0.375 * t,
      ]),
    );
const nearest = new Vector3();
let n = 0,
  checks = 0;
for (const curve of paths) {
  const original = curve.map((v) => v.clone());
  for (const step of [8, 10, 12, 16, loopSteps]) {
    for (let from = 0; from < curve.length - 1; from += step) {
      const to = Math.min(curve.length - 1, from + step);
      const moves = new Map();
      const first = 78004 + n;
      const levels = plans(curve, from, to, first, (i, delta, limit) => {
        assert(!moves.has(i));
        assert(i > from && i < to);
        assert(delta.length() <= limit + 1e-12);
        moves.set(i, { delta: delta.clone(), limit });
      });
      let prior = 0;
      let kept = new Set(
        Array.from({ length: to - from + 1 }, (_, i) => i + from),
      );
      for (const { indices, limit } of levels) {
        assert(limit > prior);
        prior = limit;
        const now = new Set([from]);
        let start = from;
        for (let p = 0; p < indices.length; p += 6) {
          const a = first + 2 * start,
            b = indices[p + 2],
            end = (b - first) / 2;
          assert.deepEqual(
            [...indices.subarray(p, p + 6)],
            [a, a + 1, b, b, a + 1, b + 1],
          );
          assert(end > start && end <= to && kept.has(end));
          const chord = new Line3(curve[start], curve[end]);
          for (let j = start + 1; j < end; j++) {
            if (chord.distanceSq() === 0) nearest.copy(chord.start);
            else chord.closestPointToPoint(curve[j], true, nearest);
            assert(curve[j].distanceTo(nearest) <= limit + 1e-12);
            if (kept.has(j)) {
              const move = moves.get(j);
              assert.equal(move.limit, limit);
              assert(
                curve[j].clone().sub(move.delta).distanceTo(nearest) < 1e-10,
              );
            }
            checks++;
          }
          now.add(end);
          start = end;
        }
        assert.equal(start, to);
        assert(now.size < kept.size);
        kept = now;
      }
      n++;
    }
  }
  assert.deepEqual(curve, original);
}
console.log(
  n,
  "ribbon spans and",
  checks,
  "chord errors passed. Full-resolution samples preserved.",
);
