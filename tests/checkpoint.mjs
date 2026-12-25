import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { decode, embedding } from "../decoder.mjs";
import { trainer } from "../training.mjs";
import { trained, lexicon, vocabulary, evaluation } from "../weights.mjs";
const read = (name) =>
  readFileSync(new URL(name, import.meta.url), "utf8").trim();
const reference = JSON.parse(read("./numpy.json"));
const diffs = [];
for (let i = 0; i < reference.logits.length; i++) {
  const target = decode(
    reference.prompt
      .split(" ")
      .slice(0, i + 1)
      .join(" "),
  );
  diffs.push(
    ...target.logits.map((v, j) => Math.abs(v - reference.logits[i][j])),
  );
  target.layers.forEach(({ rows }, layer) =>
    rows.at(-1).heads.forEach(({ weights }, h) => {
      weights.forEach((w, j) =>
        diffs.push(Math.abs(w - reference.attention[layer][h][i][j])),
      );
    }),
  );
}
// The browser stores K and V as float32. The NumPy reference uses float64.
const error = Math.max(...diffs);
assert(error < 1e-6, error);
assert.equal(Object.values(trained).flat(2).length, 8304);
assert.equal(evaluation.parameters, 8304);
assert.equal(lexicon.length, 20);
assert.equal(vocabulary.length, 19);
assert.deepEqual(embedding("THE"), embedding("the"));
assert.notDeepEqual(embedding("🌿"), embedding("☀️"));
assert.equal(decode(reference.prompt).ranking[0].token, "built");
assert.notDeepEqual(
  decode("machines learn").logits,
  decode("machines learn", { checkpoint: "Initial" }).logits,
);
const seen = new Set();
for (const split of ["train", "heldout"]) {
  const examples = read("../model/" + split + ".txt").split("\n");
  const report = evaluation[split];
  assert.equal(examples.length, report.sentences);
  for (const sentence of examples) {
    assert(!seen.has(sentence));
    seen.add(sentence);
    for (const word of sentence.split(" ")) assert(lexicon.includes(word));
  }
  for (const checkpoint of ["Initial", "Trained"]) {
    let loss = 0,
      correct = 0,
      targets = 0;
    for (const sentence of examples) {
      let prefix = "",
        previous;
      const words = sentence.split(" ");
      for (let i = 0; i < words.length - 1; i++) {
        prefix += (i ? " " : "") + words[i];
        const m = decode(prefix, { checkpoint }, previous);
        assert.equal(m.reuse, i);
        previous = m;
        const y = vocabulary.indexOf(words[i + 1]);
        if (y === -1) continue;
        targets++;
        if (m.ranking[0].token === words[i + 1]) correct++;
        loss -= Math.log(m.probabilities[y]);
      }
    }
    const expected = report[checkpoint.toLowerCase()];
    assert.equal(targets, report.targets);
    assert.equal(correct, expected.correct);
    assert(Math.abs(loss / targets - expected.nll) < 1e-6);
  }
}
const tutor = trainer(),
  a = tutor.attach(decode("light"));
tutor.change(a, "step");
const z = tutor.attach(decode("light", { checkpoint: "Initial" }));
assert.equal(z.lesson.steps, 0);
tutor.change(z, "step");
const v = tutor.attach(decode("light"));
assert.equal(v.lesson.steps, 1);
assert.deepEqual(v.logits, a.logits);
tutor.change(z, "reset");
assert.deepEqual(z.logits, decode("light", { checkpoint: "Initial" }).logits);
assert.deepEqual(tutor.attach(decode("light")).logits, a.logits);
assert.equal(decode("light and", { checkpoint: "Initial" }, a).reuse, 0);
console.log(
  "8,304 trained parameters, 555 teacher-forced predictions per checkpoint and isolated training. NumPy max error",
  error,
  "across",
  diffs.length,
  "logits and weights",
);
