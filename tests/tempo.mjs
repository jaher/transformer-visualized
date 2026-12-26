import assert from "node:assert/strict";
import { decode } from "../decoder.mjs";
import { playback } from "../trace.mjs";
let checked = 0;
for (const architecture of ["Decoder", "Encoder–decoder"])
  for (const duration of [8000, 16500])
    for (const prefix of [false, true]) {
      const prompt = "The future of intelligence";
      const options = { architecture };
      const previous = prefix ? decode(prompt, options) : null;
      const model = decode(prompt + " is", options, previous);
      const clock = playback(model, duration);
      const { steps, trace, startAt, seek, prefill } = clock;
      const total = prefill + duration;
      assert.equal(startAt(0), 0);
      assert.equal(startAt(steps.length), total);
      for (const [i, step] of steps.entries()) {
        const start = startAt(i),
          end = startAt(i + 1);
        assert(start <= seek(i) && seek(i) < end);
        assert(end > start);
        for (const t of [
          start + 0.001,
          (start + end) / 2,
          end - 0.001,
          seek(i),
        ])
          assert.equal(trace(t).step, step);
        for (const speed of [0.1, 0.25, 0.5, 1, 1.5, 2]) {
          const offset = 9876.5;
          const now = offset + seek(i) / speed;
          assert.equal(trace((now - offset) * speed).step, step);
          for (const next of [0.1, 0.25, 0.5, 1, 1.5, 2]) {
            const origin = now - ((now - offset) * speed) / next;
            assert(Math.abs((now - origin) * next - seek(i)) < 1e-8);
            assert.equal(trace((now - origin) * next).step, step);
            checked++;
          }
        }
      }
    }
console.log(
  checked +
    " rate changes on pass boundaries, seeks, source approaches and prefix reuse",
);
