export function itinerary(model) {
  const { cfg, tokens, ranking, layers } = model;
  const stops = [];
  function step(stage, x, y, z, title, caption, offset, block) {
    stops.push({ stage, x, y, z, title, caption, offset, block });
  }
  if (model.encoder)
    step(
      0,
      -1,
      3,
      -11,
      "Encode the source",
      model.encoder.tokens.length +
        " source tokens interact in both directions. Every encoder position can see every other position. The final states feed all three decoder blocks.",
      [-11, 13, 18],
    );
  step(
    1,
    -13,
    0,
    0,
    "From words to vectors",
    tokens.length +
      " tokens enter in parallel. Each luminous lane carries a 16-channel embedding. " +
      (cfg.checkpoint === "Trained"
        ? "This decoder learned from 76 short sentences."
        : "The decoder starts from seeded weights."),
    [-8, 5, 7],
  );
  step(
    2,
    -10.75,
    0.54,
    0,
    cfg.position,
    cfg.position === "RoPE"
      ? "Position rotates pairs of query and key channels inside every attention head. Their dot product depends on the relative position."
      : cfg.position === "None"
        ? "There is no explicit positional signal. The causal mask still limits each query to its prefix."
        : "Sinusoids at different frequencies are added to each embedding before the first block.",
    [-6, 3, 9],
  );
  for (let l = 0; l < 3; l++) {
    const x = -9.6 + l * 7,
      block = l + 1;
    const row = layers[l].rows.at(-1),
      a = row.heads[0],
      stats = layers[l].cache.at(-1).pre;
    step(
      3,
      x,
      0,
      0,
      cfg.norm + " gate",
      cfg.norm === "LayerNorm"
        ? "The last token has mean " +
            stats.mean.toFixed(3) +
            " and variance " +
            stats.variance.toFixed(3) +
            ". Center its channels and divide by √(variance + ε)."
        : "Scale each token by 1 / √(mean square + ε). The last token has RMS " +
            stats.rms.toFixed(3) +
            ". The skip path keeps the original vector.",
      [-6, 4, 9],
      block,
    );
    step(
      4,
      x + 1.6,
      2.3,
      0,
      "Four attention heads",
      "Queries meet keys. Divide the dot products by √4, mask " +
        (cfg.mask === "Causal"
          ? "future tokens"
          : "future tokens and keys outside the last four positions") +
        " and apply softmax. Head 1’s strongest final-query weight is " +
        (100 * Math.max(...a.weights)).toFixed(1) +
        "%.",
      [-10, 3.05, 5.65],
      block,
    );
    step(
      5,
      x + 1.7,
      -1.94,
      3.6,
      "Inside the KV vault",
      cfg.attention === "MLA"
        ? "Compress each normalized token to four latent channels and expand them into keys and values. This demo retains projections for inspection."
        : cfg.attention +
            " uses " +
            model.groups +
            " KV " +
            (model.groups === 1 ? "group" : "groups") +
            " per token. Reuse past keys and values when appending a token to the same prefix.",
      [-1.6, 1, 7],
      block,
    );
    step(
      6,
      x + 2,
      0.14,
      3.45,
      "Add the attention update",
      "Each head mixes its values using the softmax weights. Project the four concatenated results and add them to the original stream. Channel 1 becomes " +
        row.selfResidual[0].toFixed(3) +
        ".",
      [-2, 3, 8],
      block,
    );
    if (model.encoder)
      step(
        4,
        x + 1.7,
        3,
        -5.3,
        "Cross-attention",
        "The decoder queries the encoder’s keys. The strongest source weight in head 1 is " +
          (100 * Math.max(...row.cross.heads[0].weights)).toFixed(1) +
          "%. Add the projected value mixture to the stream.",
        [-5, 8, 6],
        block,
      );
    step(
      7,
      x + 4.9,
      0.42,
      0,
      cfg.mlp === "MoE"
        ? "Route to expert " + (row.expert + 1)
        : "Expand and gate",
      "Normalize again. Two projections expand 16 channels to 32. Multiply SiLU(gate) by up, project down to 16" +
        (cfg.mlp === "MoE"
          ? ", scale by the selected router probability"
          : "") +
        " and add the residual.",
      [-4, 6, 10],
      block,
    );
  }
  step(
    8,
    13.9,
    1.3,
    0,
    "Predict the next token",
    "Normalize the last state, project to logits and apply softmax. “" +
      ranking[0].token +
      "” leads at " +
      (ranking[0].p * 100).toFixed(2) +
      "%. Sampling can choose any token. Run with looping enabled to feed each sample back.",
    [13.75, 6.2, 10.5],
  );
  return stops;
}

export function director({ model, fly, reset, complete }) {
  const el = (id) => document.getElementById(id);
  const talk = window.speechSynthesis;
  let plan = [],
    index = 0,
    deadline = 0,
    paused = false,
    voice = false;
  function speak() {
    if (!voice || !talk) return;
    talk.cancel();
    const s = new SpeechSynthesisUtterance(
      plan[index].title + ". " + plan[index].caption,
    );
    s.lang = "en-US";
    talk.speak(s);
  }
  function visit(i) {
    if (i >= plan.length) {
      end();
      complete();
      return;
    }
    index = Math.max(0, i);
    const step = plan[index];
    el("story").textContent = step.caption;
    el("storytitle").textContent = step.title;
    el("counter").textContent =
      index +
      1 +
      " / " +
      plan.length +
      (step.block ? " · Block " + step.block : "");
    el("back").disabled = !index;
    el("next").textContent = index === plan.length - 1 ? "Finish" : "Next →";
    fly(step);
    deadline =
      performance.now() + Math.max(6800, step.caption.split(" ").length * 375);
    if (!paused) speak();
  }
  function end() {
    if (!plan.length) return;
    if (voice) talk?.cancel();
    plan = [];
    el("narrator").hidden = true;
    el("tour").textContent = "Start tour";
  }
  function start() {
    reset();
    plan = itinerary(model());
    const mode = el("route").value;
    if (mode === "Attention")
      plan = plan.filter(
        (s) => [2, 3, 4, 5, 6].includes(s.stage) && (!s.block || s.block === 1),
      );
    if (mode === "Generation")
      plan = plan.filter(
        (s) => [1, 5, 7, 8].includes(s.stage) && (!s.block || s.block === 3),
      );
    paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el("pause").textContent = paused ? "Play" : "Pause";
    el("narrator").hidden = false;
    el("tour").textContent = "End tour";
    visit(0);
  }
  el("route").onchange = start;
  el("tour").hidden = false;
  el("tour").onclick = () => (plan.length ? end() : start());
  el("back").onclick = () => visit(index - 1);
  el("next").onclick = () => visit(index + 1);
  el("pause").onclick = () => {
    paused = !paused;
    if (paused && voice) talk.cancel();
    if (!paused) visit(index);
    el("pause").textContent = paused ? "Play" : "Pause";
  };
  el("voice").hidden = !talk;
  el("voice").onclick = () => {
    voice = !voice;
    el("voice").setAttribute("aria-pressed", voice);
    if (voice) speak();
    else talk.cancel();
  };
  return {
    end,
    active: () => plan.length > 0,
    step: (delta) => visit(index + delta),
    refocus: () => fly(plan[index]),
    delay(ms) {
      if (plan.length) deadline += ms;
    },
    tick(time) {
      if (!plan.length) return null;
      if (time > deadline && !paused && (!voice || !talk?.speaking))
        visit(index + 1);
      return plan.length ? (plan[index].x + 14) / 28 : null;
    },
  };
}
