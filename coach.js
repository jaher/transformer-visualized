export function trainingControls(host, model, change, full = false) {
  const { lesson } = model;
  host.replaceChildren();
  const select = (title, key, options, selected, format = (x) => x) => {
    const field = document.createElement("select");
    field.setAttribute("aria-label", title);
    field.id = (full ? "learn-" : "train-") + key;
    options.forEach((value, i) => field.add(new Option(format(value), i)));
    field.selectedIndex = selected;
    field.onchange = () =>
      change({
        [key]:
          key === "target" ? field.selectedIndex : options[field.selectedIndex],
      });
    host.append(field);
  };
  select("Target word", "target", model.vocab, lesson.target, (x) => "→ " + x);
  if (full) {
    const methods = ["SGD", "Smooth 0.1", "Clip 1.0"];
    select("Update rule", "method", methods, methods.indexOf(lesson.method));
    const rates = [0.01, 0.05, 0.1, 0.2];
    select(
      "Learning rate",
      "rate",
      rates,
      rates.indexOf(lesson.rate),
      (v) => "η " + v,
    );
  }
  const button = (key, text) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = (full ? "learn-" : "train-") + key;
    btn.textContent = text;
    if (key === "step") btn.className = "teach";
    if (key === "reset") btn.disabled = lesson.steps === 0;
    btn.onclick = () => change(key);
    host.append(btn);
  };
  button("step", "Train ×1");
  button("reset", "Reset");
}

export function trainingRecord(model, vector) {
  const {
    target,
    labels,
    current,
    next,
    gradient,
    delta,
    method,
    steps,
    before,
    after,
    clip,
    magnitude,
    rate,
    weights,
  } = model.lesson;
  const fmt = (x) => x.toFixed(5),
    percent = (x) => (100 * x).toFixed(3) + "%";
  return (
    "<dt>Step " +
    steps +
    " · target “" +
    model.vocab[target] +
    '”</dt><dd id="loss">Loss ' +
    fmt(before) +
    " → " +
    fmt(after) +
    "<br>Probability " +
    percent(current[target]) +
    " → " +
    percent(next[target]) +
    "</dd>" +
    '<dd id="trainingControls"></dd>' +
    "<dd>This previews one update to the output matrix at temperature 1. Train ×1 applies it to future predictions in this tab. Reset restores this checkpoint. Reload clears your updates to both checkpoints.</dd>" +
    "<dt>Target logit gradient</dt><dd>p − y = " +
    fmt(current[target]) +
    " − " +
    fmt(labels[target]) +
    " = " +
    fmt(delta[target]) +
    "</dd>" +
    "<dt>Cross-entropy · −Σ y log p</dt><dd>" +
    (method === "Smooth 0.1"
      ? "Mix the target with 10% uniform probability. "
      : "") +
    "‖∇W‖ = " +
    fmt(magnitude) +
    (method === "Clip 1.0" ? " · clip factor " + fmt(clip) : "") +
    "<br>W′ = W − " +
    rate +
    " × " +
    fmt(clip) +
    " × ∇W</dd>" +
    vector("Label distribution", labels, target) +
    vector("Current softmax", current, target) +
    vector("∂L / ∂logits", delta, target) +
    vector("Hidden state", model.final.output) +
    vector("∂L / ∂W · target row", gradient[target]) +
    vector("Current weights", model.unembedding[target]) +
    vector("Weights after step", weights[target]) +
    vector("Next softmax", next, target)
  );
}
