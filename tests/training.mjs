import assert from "node:assert/strict";
import { decode, dot, softmax } from "../decoder.mjs";
import { objective, trainer, preview } from "../training.mjs";
const eq = (a, b, tolerance = 1e-8) =>
  assert(Math.abs(a - b) < tolerance, a + " differs from " + b);
const prompt = "The next token is";
for (const method of ["SGD", "Smooth 0.1", "Clip 1.0"]) {
  const original = decode(prompt);
  const lesson = preview(original, 5, 0.1, method);
  eq(
    lesson.labels.reduce((a, b) => a + b),
    1,
  );
  eq(lesson.before, -dot(lesson.labels, lesson.current.map(Math.log)));
  assert(lesson.after < lesson.before);
  for (let i = 0; i < 19; i++)
    for (let j = 0; j < 16; j++) {
      const f = (epsilon) => {
        const copy = original.unembedding[i].slice();
        copy[j] += epsilon;
        const logits = original.logits.slice();
        logits[i] = dot(copy, original.final.output);
        return objective(logits, lesson.labels);
      };
      eq((f(1e-5) - f(-1e-5)) / 2e-5, lesson.gradient[i][j]);
      eq(
        lesson.weights[i][j],
        original.unembedding[i][j] - 0.1 * lesson.clip * lesson.gradient[i][j],
      );
    }
  if (method === "Clip 1.0") eq(lesson.clip * lesson.magnitude, 1);
  const tutor = trainer(),
    adapted = tutor.attach(decode(prompt, { temperature: 0.6 }));
  tutor.change(adapted, { method });
  tutor.change(adapted, "step");
  eq(adapted.lesson.before, lesson.after);
  assert.deepEqual(adapted.logits, lesson.logits);
  assert.deepEqual(
    adapted.probabilities,
    softmax(lesson.logits.map((z) => z / 0.6)),
  );
  for (let i = 0; i < 10; i++) tutor.change(adapted, "step");
  assert(adapted.lesson.before < lesson.after);
  const next = tutor.attach(
    decode(prompt + " light", { temperature: 0.6 }, adapted),
  );
  assert.equal(next.reuse, original.tokens.length);
  assert.equal(next.lesson.steps, 11);
  assert.notDeepEqual(next.unembedding, original.unembedding);
  tutor.change(next, "reset");
  assert.deepEqual(next.unembedding, original.unembedding);
  assert.deepEqual(next.logits, decode(prompt + " light").logits);
  assert.deepEqual(decode(prompt).logits, original.logits);
}
console.log(
  "912 output-layer derivatives matched centered differences, including smoothing, clipping, incremental decoding and reset",
);
