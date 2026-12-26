import assert from "node:assert/strict";
import { density, motionQuality } from "../resolution.mjs";
for (const software of [false, true]) {
  const q = motionQuality(),
    maximum = software ? 0.58 : 1;
  assert.equal(q.reset(maximum), maximum);
  for (let i = 0; i < 160; i++)
    assert.equal(q.observe(i === 32 ? 61 : 16.67, true, software), maximum);
  for (let i = 0; i < 160; i++)
    assert.equal(q.observe(58, false, software), maximum);
  assert.equal(q.observe(4500, true, software), maximum);
  let low;
  for (let i = 0; i < 200; i++) low = q.observe(33.3, true, software);
  assert.equal(low, software ? 0.435 : 0.57);
  for (let i = 0; i < 170; i++)
    assert.equal(q.observe(16.67, true, software), low);
  assert(q.observe(16, false, software) > low);
  for (let k = 0; k < 6; k++) {
    for (let i = 0; i < 120; i++) q.observe(16, true, software);
    q.observe(16, false, software);
  }
  assert.equal(q.observe(16, false, software), maximum);
  for (const [w, h] of [
    [1360, 850],
    [344, 790],
    [3840, 2160],
    [5120, 2880],
    [12800, 620],
    [768, 820],
  ]) {
    for (const dpr of [1, 2, 3]) {
      const d = (mode) => density(w, h, dpr, mode, software, 8192);
      assert(d("Auto") > 0 && d("Auto") <= 1.65);
      assert(d("Performance") <= d("Auto"));
      assert(d("Auto") <= d("Cinematic"));
      assert(w * h * d("Auto") ** 2 <= (software ? 1610001 : 2700001));
    }
  }
}
console.log(
  "Presentation budgets, slow-frame response, hysteresis and recovery passed",
);

// The motion controller must still work below 10 FPS. Consecutive
// misses can reduce the moving preview only, never a settled frame.
for (const gap of [50, 84, 125, 172, 310, 480]) {
  const q = motionQuality();
  q.reset(0.58);
  for (let i = 0; i < 5; i++) assert.equal(q.observe(gap, true, true), 0.58);
  assert.equal(q.observe(3500, true, true), 0.58);
  for (let i = 0; i < 5; i++) assert.equal(q.observe(gap, true, true), 0.58);
  assert.equal(q.observe(gap, false, true), 0.58);
  for (let i = 0; i < 5; i++) assert.equal(q.observe(gap, true, true), 0.58);
  assert(Math.abs(q.observe(gap, true, true) - 0.58 * 0.82) < 1e-8);
  for (let i = 0; i < 6; i++) q.observe(gap, true, true);
  assert.equal(q.observe(16, false, true), 0.435);
}
