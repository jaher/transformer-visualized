import { softmax, dot, distribution } from "./decoder.mjs";

// One supervised example, temperature one. Only the 19 × 16 unembedding
// changes. The rest of the transformer supplies a fixed feature vector.
export function objective(logits, targets) {
  const m = Math.max(...logits);
  const lse = m + Math.log(logits.reduce((s, z) => s + Math.exp(z - m), 0));
  return lse - dot(logits, targets);
}
export function preview(model, target, rate = 0.1, method = "SGD") {
  const hidden = model.final.output;
  const smoothing = method === "Smooth 0.1" ? 0.1 : 0;
  const labels = model.vocab.map(
    (_, i) =>
      smoothing / model.vocab.length + (i === target ? 1 - smoothing : 0),
  );
  const current = softmax(model.logits);
  const delta = current.map((p, i) => p - labels[i]);
  const gradient = delta.map((q) => hidden.map((h) => q * h));
  const magnitude = Math.sqrt(gradient.reduce((s, w) => s + dot(w, w), 0));
  const clip = method === "Clip 1.0" && magnitude > 1 ? 1 / magnitude : 1;
  const weights = model.unembedding.map((w, i) =>
    w.map((v, j) => v - rate * clip * gradient[i][j]),
  );
  const logits = weights.map((w) => dot(w, hidden)),
    next = softmax(logits);
  return {
    target,
    rate,
    method,
    labels,
    current,
    delta,
    gradient,
    magnitude,
    clip,
    weights,
    logits,
    next,
    before: objective(model.logits, labels),
    after: objective(logits, labels),
  };
}

export function trainer() {
  // Keep edits for each checkpoint in the current tab. Switching to the
  // other checkpoint never applies a learned readout to unrelated features.
  const updates = new Map();
  const bases = new WeakMap();
  let options = { target: 5, method: "SGD", rate: 0.1 };
  function attach(model) {
    if (!bases.has(model)) bases.set(model, model.unembedding);
    const { weights, steps } = updates.get(model.cfg.checkpoint) ?? {
      weights: null,
      steps: 0,
    };
    model.unembedding = weights ?? bases.get(model);
    model.logits = model.unembedding.map((w) => dot(w, model.final.output));
    Object.assign(model, distribution(model, model.cfg.temperature));
    model.lesson = {
      ...preview(model, options.target, options.rate, options.method),
      steps,
    };
    return model;
  }
  function change(model, newOptions) {
    if (newOptions === "step") {
      updates.set(model.cfg.checkpoint, {
        weights: model.lesson.weights,
        steps: model.lesson.steps + 1,
      });
    } else if (newOptions === "reset") {
      updates.delete(model.cfg.checkpoint);
    } else options = { ...options, ...newOptions };
    return attach(model);
  }
  return { attach, change };
}
