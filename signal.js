// Keep the moving packet's four rows in the same order as the side lights.
const $ = (id) => document.getElementById(id);
const template = `<section id="signal">
<div class="signalBar">
<button id="priorStep" aria-label="Previous operation">←</button>
<button id="resumeSignal">▶ Resume</button>
<button id="nextStep" aria-label="Next operation">→</button>
</div>
<p id="stepName"></p>
<label>Token<select id="packetLane"></select></label>
<div id="flowCells"></div>
<output id="datum"></output>
<p id="stepDescription"></p>
</section>`;

function explanation(step, cfg) {
  if (step.section === "Position" && cfg.position === "None")
    return "No positional offset or rotation is applied.";
  if (step.section === "Position")
    return cfg.position === "RoPE"
      ? "The input is unchanged here. RoPE rotates paired channels of Q and K in each attention block."
      : "Each channel adds its sinusoidal offset to the embedding.";
  if (step.label.endsWith("Weighted values"))
    return "Each row is one head’s weighted sum of value vectors. Read the four rows together for the input to the output projection.";
  if (step.label.includes("Q · "))
    return "Four projected queries, one per row. The keys and values are stored separately.";
  if (step.label.includes("Residual"))
    return step.readout.split(" · ")[0] + " addition.";
  if (step.label.endsWith("Attention") || step.section === "Cross-attention")
    return "The output projection combines the four heads. This is the update before residual addition.";
  if (step.section === "Feed-forward")
    return "Sixteen channels after the down projection, before residual addition.";
  if (step.label === "Logits")
    return "Dot products with the rows of the output matrix, in vocabulary order.";
  if (step.label === "Sampling")
    return "Softmax of the logits divided by temperature, in vocabulary order. Sampling draws from this distribution.";
  if (step.label.endsWith("norm") || step.label.endsWith("Norm"))
    return cfg.norm + " output.";
  return step.label.endsWith("Embedding")
    ? cfg.checkpoint === "Initial"
      ? "Each distinct spelling has an initial embedding. Known words ignore case."
      : "The decoder learned 20 word embeddings. Unseen tokens use the initial vector for that spelling."
    : "Normalized encoder output for cross-attention.";
}
export function signalView(panel, move, resume, token, highlight = () => {}) {
  panel("Live tensor", template, true);
  const selector = $("packetLane");
  let channel = 0,
    previous;
  $("priorStep").onclick = () => move(-1);
  $("nextStep").onclick = () => move(1);
  $("resumeSignal").onclick = resume;
  function show({ step }, steps, model) {
    if (step === previous) return;
    const i = steps.indexOf(step);
    previous = step;
    $("stepName").textContent =
      i + 1 + " / " + steps.length + " · " + step.label;
    $("priorStep").disabled = i === 0;
    $("nextStep").disabled = i === steps.length - 1;
    const first = Math.max(step.focus, step.skip);
    token =
      token >= first && token < step.tokens.length
        ? token
        : step.tokens.length - 1;
    selector.replaceChildren();
    for (let j = first; j < step.tokens.length; j++) {
      selector.add(new Option(j + 1 + " · " + step.tokens[j], j));
    }
    selector.value = token;
    selector.disabled = selector.length < 2;
    const vector = !!step.values.length;
    const box = $("flowCells");
    box.classList.toggle("vocabulary", !vector);
    function draw() {
      const row = vector
        ? step.values[token - step.focus]
        : step.label === "Logits"
          ? model.logits
          : model.probabilities;
      if (channel >= row.length) channel = 0;
      box.replaceChildren();
      const select = (k) => {
        channel = k;
        for (const [j, b] of Array.from(box.children).entries())
          b.setAttribute("aria-pressed", String(j === k));
        $("datum").textContent =
          (vector ? "C" + (k + 1) : model.vocab[k]) + " = " + row[k];
        show.highlight = () => highlight(step, token, k);
        show.highlight();
      };
      for (const [k, v] of row.entries()) {
        const b = document.createElement("button");
        const name = vector ? "C" + (k + 1) : model.vocab[k];
        b.title = name + " = " + v;
        b.setAttribute("aria-label", b.title);
        b.dataset.value = v;
        b.textContent = vector ? v.toFixed(3) : name + " " + v.toFixed(3);
        b.style.setProperty("--fill", v < 0 ? "255 64 138" : "31 255 209");
        b.style.setProperty("--energy", 0.05 + 0.26 * Math.abs(Math.tanh(v)));
        b.onclick = () => select(k);
        box.append(b);
      }
      select(channel);
    }
    selector.onchange = () => {
      token = +selector.value;
      draw();
    };
    draw();
    $("stepDescription").textContent =
      explanation(step, model.cfg) +
      (vector ? " Mint is nonnegative. Pink is negative." : "") +
      (step.skip && step.values.length > 1
        ? " " + step.skip + " cached tokens skipped."
        : "");
  }
  return show;
}
