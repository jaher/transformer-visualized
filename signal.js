import { explanationFor, productView } from "./products.js";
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
<div id="roles" role="group" aria-label="Attention projections" hidden></div>
<div id="flowCells"></div>
<output id="datum"></output>
${productView}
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
    return "Four projected queries, one per row. Select K or V to inspect the vectors read by attention.";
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
export function signalView(
  panel,
  move,
  resume,
  token,
  highlight = () => {},
  initial = 0,
) {
  panel("Live tensor", template, true);
  const selector = $("packetLane");
  let channel = initial,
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
    const domain = step.source ? model.encoder : model;
    const projection = step.label.includes("Q · ");
    let field = "Q";
    const roles = $("roles");
    roles.hidden = $("dotTerms").hidden = !projection;
    $("dotTerms").open = false;
    roles.replaceChildren();
    const auxiliary =
      (vector ? " Mint is nonnegative. Pink is negative." : "") +
      (step.skip && step.values.length > 1
        ? " " + step.skip + " cached tokens skipped."
        : "");
    if (projection) {
      for (const kind of [
        "Q",
        "K",
        "V",
        ...(domain.cfg.attention === "MLA" ? ["Latent"] : []),
      ]) {
        const button = document.createElement("button");
        button.textContent = kind;
        button.title = {
          Q: "Queries",
          K: "Keys",
          V: "Values",
          Latent: "Compressed latent channels",
        }[kind];
        button.onclick = () => {
          field = kind;
          draw();
        };
        roles.append(button);
      }
    }
    function draw() {
      for (const b of roles.children)
        b.setAttribute("aria-pressed", String(field === b.textContent));
      const cache = projection && domain.layers[step.layer].cache[token];
      const detail =
        field === "Q"
          ? explanation(step, model.cfg)
          : field === "Latent"
            ? "These four stored channels reconstruct all keys and values for this token."
            : { K: "Keys", V: "Values" }[field] +
              " as read by attention. " +
              (cache.latent
                ? "Each row is one reconstructed head."
                : "One row for each stored KV group.");
      $("stepDescription").textContent =
        detail +
        auxiliary +
        (projection
          ? " Expand the products and select a bar for full precision."
          : "");
      const row =
        field === "Latent"
          ? cache.latent
          : field !== "Q"
            ? cache[field].flat()
            : vector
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
        const head = projection
          ? explanationFor(step, model, token, field, k)
          : null;
        const guide = head === null ? k : 4 * head + (k % 4);
        show.highlight = () => highlight(step, token, guide);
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
  }
  return show;
}
