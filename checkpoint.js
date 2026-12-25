import { evaluation, lexicon } from "./weights.mjs";
const $ = (id) => document.getElementById(id);
const pct = (p) => (100 * p).toFixed(2) + "%";
const stats = evaluation.heldout;
const template = `
<section id="compare">
<div id="bases" role="group" aria-label="Active weights">
<button>Initial</button><button>Trained</button></div>
<div class="demoLine"><span id="modelPrompt"></span> <b>…</b></div>
<div id="examples" role="group" aria-label="Example prompts">
<button>we learn to</button><button>the future is</button><button>machines learn</button>
</div>
<p id="basisInfo"></p>
<div class="compareRow"><span>Next word</span><span>Initial</span><span>Trained</span></div>
<div id="odds"></div>
<button id="moreWords">All 19 words ↓</button>
<h3>What changed during training?</h3>
<div id="benchmarks"><div><span>Mean loss</span><b>${stats.initial.nll.toFixed(3)} → ${stats.trained.nll.toFixed(3)}</b></div><div><span>Top choice correct</span><b>${stats.initial.correct} → ${stats.trained.correct} of ${stats.targets}</b></div></div>
<p>The full decoder learned on ${evaluation.train.sentences} short sentences about machines, light, time and space. These results use ${stats.sentences} separate sentences. Lower loss means the model assigned more probability to the correct next words, measured by mean negative log probability.</p>
<details><summary>Data and limitations</summary>
<p>This toy language has 20 known inputs and 19 possible outputs. “Intelligence” is input-only. Training ignores that target. Other inputs keep a fixed vector for each spelling.</p>
<p>During ${evaluation.steps} AdamW steps the decoder updated 8,304 parameters, including all three attention blocks, embeddings and output weights. The training loss used ${Math.round(100 * evaluation.smoothing)}% label smoothing.</p>
<p>The scores above refer to the standard decoder with MHA, RoPE, RMSNorm, SwiGLU and temperature 1. Changing the settings reuses matching projections. Extra experts, routing, latent KV and the encoder and cross-attention blocks use their initial weights. You can train each output matrix further in this tab.</p>
</details></section>`;
export function compare(
  panel,
  model,
  other,
  { change, example, inspect, highlight },
) {
  panel("Compare weights", template);
  const pair =
    model.cfg.checkpoint === "Trained" ? [other, model] : [model, other];
  for (const b of $("bases").children) {
    const name = b.textContent;
    b.setAttribute("aria-pressed", String(model.cfg.checkpoint === name));
    b.onclick = () => change(name);
  }
  $("modelPrompt").textContent = model.tokens.join(" ");
  for (const b of $("examples").children)
    b.onclick = () => example(b.textContent);
  const oov = model.tokens.filter(
    (t) => !lexicon.includes(t.toLowerCase()),
  ).length;
  const settings =
    (model.encoder ? "Encoder–decoder · " : "") +
    model.cfg.attention +
    " · T " +
    model.cfg.temperature.toFixed(2);
  const changed = pair.map((item) => item.lesson.steps);
  $("basisInfo").textContent =
    settings +
    (oov
      ? " · " + oov + " unseen " + (oov === 1 ? "input" : "inputs")
      : " · all inputs known") +
    (changed.some(Boolean)
      ? " · " + changed.join(" / ") + " local updates"
      : "");
  const order = model.vocab
    .map((token, i) => ({
      token,
      p: pair.map((m) => m.probabilities[i]),
      peak: Math.max(...pair.map((m) => m.probabilities[i])),
    }))
    .sort((a, b) => b.peak - a.peak);
  for (const { token, p } of order) {
    const b = document.createElement("button");
    b.className = "compareRow";
    const rank = model.ranking.findIndex((r) => r.token === token);
    b.innerHTML = "<span></span><span></span><span></span>";
    b.children[0].textContent = token;
    p.forEach((value, i) => {
      const cell = b.children[i + 1];
      cell.style.setProperty("--pct", 100 * value + "%");
      cell.textContent = pct(value);
      cell.title = String(value);
    });
    b.onmouseenter = () => highlight(rank);
    b.onmouseleave = () => highlight();
    b.onclick = () => inspect(rank);
    $("odds").append(b);
  }
  $("moreWords").onclick = () => {
    const all = $("odds").classList.toggle("expanded");
    $("moreWords").textContent = all ? "Top five ↑" : "All 19 words ↓";
  };
}
