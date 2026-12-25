import { dot } from "./decoder.mjs";
const format = (v) => (v === -Infinity ? "−∞" : v.toFixed(4));
function vector(title, x) {
  return (
    "<dt>" +
    title +
    '</dt><dd class="tensor">' +
    x
      .map(
        (v, i) =>
          '<span title="[' +
          i +
          "] " +
          v +
          '" style="background:rgba(' +
          (v >= 0 ? "52,220,194" : "229,112,168") +
          "," +
          (0.08 + 0.36 * Math.abs(Math.tanh(v))) +
          ')">' +
          format(v) +
          "</span>",
      )
      .join("") +
    "</dd>"
  );
}
function stats(title, s) {
  return (
    "<dt>" +
    title +
    "</dt><dd>μ " +
    format(s.mean) +
    " · σ² " +
    format(s.variance) +
    " · RMS " +
    format(s.rms) +
    "</dd>" +
    vector("Normalized", s.output)
  );
}
export function inspect(
  model,
  panel,
  layer = 0,
  token = model.tokens.length - 1,
  head = 0,
  section = "Attention",
) {
  const sections = [
    "Input",
    "Normalization",
    "Attention",
    "Residual",
    "Feed-forward",
    "Output",
  ];
  panel(
    "Tensor inspector",
    '<div class="pickers"><select id="layer" aria-label="Block"></select><select id="token" aria-label="Token"></select><select id="head" aria-label="Head"></select></div><select id="section" aria-label="Operation"></select><dl id="data"></dl><small>Untrained decoder · ε = 0.00001 · hover a value for full precision.</small>',
  );
  const select = (id, values, index) => {
    const el = document.getElementById(id);
    values.forEach((v) => el.add(new Option(v)));
    el.selectedIndex = index;
    el.onchange = draw;
    return el;
  };
  const l = select("layer", ["Block 1", "Block 2", "Block 3"], layer),
    t = select(
      "token",
      model.tokens.map((v, i) => i + 1 + " · " + v),
      token,
    ),
    h = select("head", ["Head 1", "Head 2", "Head 3", "Head 4"], head),
    s = select("section", sections, Math.max(0, sections.indexOf(section)));
  function draw() {
    const i = t.selectedIndex,
      j = h.selectedIndex,
      k = l.selectedIndex;
    const { cache, rows } = model.layers[k],
      row = rows[i],
      { pre, Q } = cache[i],
      a = row.heads[j];
    const x = k ? model.layers[k - 1].rows[i].output : model.input[i];
    const norm = model.cfg.norm;
    let html = "";
    switch (s.value) {
      case "Input":
        html =
          vector("Embedding input · " + model.cfg.position, model.input[i]) +
          vector("Block input", x);
        break;
      case "Normalization":
        html =
          stats("Pre-attention · " + norm, pre) +
          stats("Pre-MLP · " + norm, row.post);
        break;
      case "Attention": {
        const g = a.group;
        html =
          "<dt>" +
          model.cfg.attention +
          " · " +
          model.cfg.mask +
          " · KV group " +
          (g + 1) +
          "</dt><dd>" +
          model.reuse +
          " cached prefix tokens reused</dd>" +
          vector("Q · query", Q[j]) +
          vector("K · this token", cache[i].K[g]) +
          vector("V · this token", cache[i].V[g]) +
          (cache[i].latent ? vector("Latent KV", cache[i].latent) : "") +
          vector(
            "QKᵀ / √4",
            cache.map((c) => dot(Q[j], c.K[g]) / 2),
          ) +
          vector("After mask", a.scores) +
          vector("Softmax weights", a.weights) +
          vector("Σ weight × V", a.value) +
          vector("Concatenate heads · project", row.attention);
        break;
      }
      case "Residual":
        html =
          vector("x", x) +
          vector("Attention", row.attention) +
          vector("r = x + attention", row.residual) +
          vector("MLP", row.down) +
          vector("y = r + MLP", row.output);
        break;
      case "Feed-forward":
        html =
          (row.routing.length > 1
            ? vector("Router · expert " + (row.expert + 1), row.routing)
            : "") +
          vector("Gate", row.gate) +
          vector("Up", row.up) +
          vector("SiLU(gate) ⊙ up", row.product) +
          vector("Down · weighted output", row.down);
        break;
      case "Output":
        html =
          stats("Final token · " + norm, model.final) +
          "<dt>Vocabulary · logit · probability</dt>" +
          model.ranking
            .map(
              (r) =>
                '<div class="prob" style="--p:' +
                (r.p * 100) / model.ranking[0].p +
                '%"><b>' +
                r.token +
                "</b><span>" +
                format(r.logit) +
                "</span><span>" +
                (100 * r.p).toFixed(3) +
                "%</span></div>",
            )
            .join("");
        break;
    }
    document.getElementById("data").innerHTML = html;
  }
  draw();
}
