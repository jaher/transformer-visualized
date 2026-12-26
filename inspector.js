import { productView, explanationFor } from "./products.js";
import { gateResult, gateNames } from "./normalization.mjs";
import { scoreNote } from "./score-note.js";
import { phaseReadout } from "./azimuth.js";
import { projectionColumn } from "./projection.mjs";
import { columnView } from "./contribution.js";
import { link } from "./links.mjs";
import { trainingControls, trainingRecord } from "./coach.js";
import { read, precisionTrace, unpackFP8 } from "./cache.mjs";
import { field } from "./precision.js";
import { dot, angles, strongest, norm as normalize } from "./decoder.mjs";
const format = (v) => (v === -Infinity ? "−∞" : v.toFixed(4));
function vector(title, x, active = -1) {
  return (
    "<dt>" +
    title +
    '</dt><dd class="tensor">' +
    x
      .map(
        (v, i) =>
          "<span " +
          (active === i ? 'class="term" ' : "") +
          'title="[' +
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
  keyIndex = -1,
  trace = () => {},
  outline = () => {},
  onChannel = () => {},
  adjustLesson = () => {},
  onLink = () => {},
) {
  const sourceMlp = "Encoder MLP",
    sourceNorm = "Encoder norm",
    sourceIn = "Source input";
  const sourceOnly = (value) =>
    value === sourceMlp || value === sourceIn || value === sourceNorm;
  const isGate = (value) => value === "Normalization" || value === sourceNorm;
  if (section === sourceNorm && !model.encoder) section = "Normalization";
  if (section === sourceIn && !model.encoder) {
    section = "Input";
    keyIndex = keyIndex?.channel ?? 0;
  }
  if (section === sourceMlp && !model.encoder) section = "Feed-forward";
  const isMlp = (value) => value === "Feed-forward" || value === sourceMlp;
  const sections = [
    "Input",
    "Position",
    "Normalization",
    "Attention",
    "KV cache",
    "Residual",
    "Feed-forward",
    "Output",
    "Quantization",
    "Training",
    ...(model.encoder
      ? [sourceIn, sourceNorm, "Encoder", sourceMlp, "Cross-attention"]
      : []),
  ];
  panel(
    "Tensor inspector",
    '<div class="pickers"><select id="layer" aria-label="Block"></select><select id="token" aria-label="Token"></select><select id="head" aria-label="Head"></select></div><select id="section" aria-label="Operation"></select><select id="sourceToken" aria-label="Source token" hidden></select><select id="originKey" aria-label="Source key" hidden></select><select id="candidate" aria-label="Predicted token" hidden></select><select id="scalar" hidden aria-label="Stored scalar"></select><select id="normSite" aria-label="Normalization input" hidden></select><select id="neuron" hidden aria-label="Hidden neuron"></select><select id="channel" hidden aria-label="Residual channel"></select><dl id="data"></dl><small>' +
      model.cfg.checkpoint +
      " decoder · ε = 0.00001 · hover a value for full precision.</small>",
  );
  const select = (id, values, index) => {
    const el = document.getElementById(id);
    values.forEach((v) => el.add(new Option(v)));
    el.selectedIndex = index;
    el.onchange = () => {
      keyIndex = -1;
      draw();
    };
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
  let queryBand = section === "Attention" ? keyIndex?.band : undefined;
  if (queryBand !== undefined) keyIndex = -1;
  const sourceData = model.encoder?.tokens || [];
  const fallback = sourceData.length - 1;
  const sourcePosition = (j) => (sourceData[j] !== undefined ? j : fallback);
  const originKey = select(
    "originKey",
    sourceData.map((name, i) => "Key " + (i + 1) + " · " + name),
    sourcePosition(keyIndex?.key),
  );
  const source = select(
    "sourceToken",
    (model.encoder?.tokens || []).map(
      (v, i) => "Source " + (i + 1) + " · " + v,
    ),
    sourcePosition(
      section === "Encoder" || sourceOnly(section)
        ? keyIndex?.query
        : keyIndex?.key,
    ),
  );
  const memoryChannel =
    section === "Cross-attention" ? (keyIndex?.channel ?? 0) : 0;
  if (["Encoder", "Cross-attention"].includes(section)) keyIndex = -1;
  const candidate = select(
    "candidate",
    model.ranking.map((r) => r.token + " · " + (100 * r.p).toFixed(3) + "%"),
    section === "Output" ? Math.max(0, keyIndex?.rank ?? keyIndex) : 0,
  );
  const width = model.layers[0].store.width;
  const initial = section === "Quantization" ? keyIndex : null;
  const scalar = select(
    "scalar",
    [
      "Largest absolute error",
      ...Array.from({ length: width }, (_, d) =>
        model.cfg.attention === "MLA"
          ? "Latent " + (d + 1)
          : (d < width / 2 ? "Key " : "Value ") + ((d % (width / 2)) + 1),
      ),
    ],
    Math.min(width, (initial?.scalar ?? -1) + 1),
  );
  let bit = initial?.bit ?? -1;
  if (section === "Quantization") keyIndex = -1;
  const ffn = isMlp(section);
  const outputIndex = ffn
    ? (keyIndex?.index ?? (keyIndex >= 32 ? keyIndex - 32 : 0))
    : 0;
  const neuron = select(
    "neuron",
    Array.from({ length: 32 }, (_, i) => "Neuron " + (i + 1)),
    ffn
      ? (keyIndex?.neuron ??
          (keyIndex >= 0 && keyIndex < 32
            ? keyIndex
            : strongest(
                section === sourceMlp
                  ? model.encoder.layers[layer].rows[source.selectedIndex]
                  : model.layers[layer].rows[token],
                keyIndex >= 32 ? outputIndex : -1,
              )))
      : 0,
  );
  const normSite = select(
    "normSite",
    gateNames.slice(0, model.encoder ? 3 : 2),
    isGate(section) &&
      ((keyIndex?.site === 2 && model.encoder) || keyIndex?.site === 1)
      ? keyIndex.site
      : 0,
  );
  if (isGate(section) && typeof keyIndex === "object")
    keyIndex = keyIndex?.channel ?? 0;
  const channel = select(
    "channel",
    Array.from({ length: 16 }, (_, i) => "Channel " + (i + 1)),
    ["Input", "Normalization", sourceNorm, "Residual"].includes(section)
      ? Math.max(0, keyIndex)
      : section === "Output" || section === sourceIn
        ? (keyIndex?.channel ?? 0)
        : section === "Cross-attention"
          ? memoryChannel
          : outputIndex,
  );
  if (
    [
      "Output",
      "Input",
      "Normalization",
      "Residual",
      sourceIn,
      sourceNorm,
    ].includes(section) ||
    ffn
  )
    keyIndex = -1;
  let rotor = keyIndex?.rotor ?? 0;
  function draw() {
    candidate.hidden = s.value !== "Output";
    outline(
      s.value === "Output" ? candidate.selectedIndex : -1,
      channel.selectedIndex,
    );
    l.disabled = ["Output", "Training"].includes(s.value);
    if (l.disabled) {
      l.selectedIndex = 2;
      t.selectedIndex = model.tokens.length - 1;
    }
    originKey.hidden = s.value !== "Encoder";
    source.setAttribute(
      "aria-label",
      s.value === "Encoder"
        ? "Encoder query"
        : sourceOnly(s.value)
          ? "Source token"
          : "Source key",
    );
    source.hidden = ![
      sourceIn,
      sourceNorm,
      "Encoder",
      sourceMlp,
      "Cross-attention",
    ].includes(s.value);
    t.hidden = h.hidden = sourceOnly(s.value);
    t.disabled = s.value === "Encoder" || sourceOnly(s.value) || l.disabled;
    h.disabled = ![
      "Attention",
      "Position",
      "KV cache",
      "Cross-attention",
      "Encoder",
    ].includes(s.value);
    const i = t.selectedIndex,
      j = h.selectedIndex,
      k = l.selectedIndex;
    scalar.hidden = s.value !== "Quantization";
    normSite.hidden = !isGate(s.value);
    // The bidirectional source stack has no cross-attention sublayer.
    if (normSite.options[2]) {
      normSite.options[2].hidden = normSite.options[2].disabled =
        s.value === sourceNorm;
      if (s.value === sourceNorm && normSite.selectedIndex === 2)
        normSite.selectedIndex = 0;
    }
    neuron.hidden = !isMlp(s.value);
    channel.hidden =
      neuron.hidden &&
      ![
        "Input",
        "Normalization",
        "Residual",
        "Output",
        sourceIn,
        sourceNorm,
        "Cross-attention",
      ].includes(s.value);
    if (s.value === "Quantization") {
      if (bit >= model.layers[k].store.bits) bit = -1;
      onChannel(k, i, scalar.selectedIndex - 1, bit, s.value);
    } else if (s.value === "KV cache") onChannel(k, i, j, -1, s.value);
    else if (channel.hidden) onChannel();
    else
      onChannel(
        k,
        i,
        channel.selectedIndex,
        !normSite.hidden
          ? normSite.selectedIndex
          : neuron.hidden
            ? -1
            : neuron.selectedIndex,
        s.value,
      );
    const { cache, rows } = model.layers[k],
      row = rows[i],
      { pre, Q } = cache[i],
      a = row.heads[j];
    const x = k ? model.layers[k - 1].rows[i].output : model.input[i];
    const norm = model.cfg.norm;
    const groupInfo = () => {
      if (cache[i].latent)
        return "One latent vector is shared by H1, H2, H3 and H4. Each head reconstructs its own key and value.";
      const members = row.heads.flatMap((other, index) =>
        other.group === a.group ? ["H" + (index + 1)] : [],
      );
      return (
        "Head " +
        (j + 1) +
        " reads KV group " +
        (a.group + 1) +
        (members.length === 1
          ? " exclusively"
          : ", shared by " + members.join(" + ")) +
        "."
      );
    };
    let html = "";
    switch (s.value) {
      case "Encoder":
      case "Cross-attention": {
        const cross = s.value === "Cross-attention";
        const query = cross ? i : source.selectedIndex;
        const key = cross ? source.selectedIndex : originKey.selectedIndex;
        const edge = link(model, cross, k, query, j, key);
        const w = edge.weights[key],
          score = edge.scores[key];
        const sum = edge.weights.reduce((a, b) => a + b, 0);
        onLink(cross, k, query, j, key);
        html =
          '<dt id="sourceRead">H' +
          (j + 1) +
          " · Q" +
          (query + 1) +
          " → K" +
          (key + 1) +
          " · " +
          (100 * w).toFixed(3) +
          "%</dt><dd>" +
          (cross
            ? "A target query reads every source position. This projection uses four KV heads."
            : model.cfg.attention === "MLA"
              ? "Each source query can read earlier and later positions. All four heads reconstruct keys and values from the shared latent."
              : "Each source query can read earlier and later positions. KV group " +
                (edge.group + 1) +
                " of " +
                model.encoder.groups +
                ".") +
          " The highlighted beam carries the chosen key’s weight. Faint lines mark the strongest key at each other head. The four bars show the signed value mixture, with mint above zero and pink below.</dd>" +
          vector(cross ? "Decoder Q" : "Source query", edge.Q) +
          vector("Encoder K", edge.K) +
          vector("Encoder V", edge.V) +
          vector("Products / √4", edge.scaled) +
          vector("QKᵀ / √4", edge.scores, key) +
          "<dt>Score = " +
          format(score) +
          " · softmax sum = " +
          format(sum) +
          "</dt>" +
          vector(
            cross ? "Weights over source" : "Bidirectional weights",
            edge.weights,
            key,
          ) +
          vector("Weighted V from K" + (key + 1), edge.contribution) +
          vector("Value mixture", edge.value) +
          scoreNote(model, k, j, query, key, s.value);
        if (cross) {
          const d = channel.selectedIndex;
          const state = model.encoder.layers.at(-1).rows[key].output;
          const final = normalize(state, norm);
          const centered = norm === "LayerNorm";
          const center = centered ? final.mean : 0;
          const divisor = Math.sqrt(
            (centered ? final.variance : final.rms ** 2) + 1e-5,
          );
          html =
            "<dt>Memory K" +
            (key + 1) +
            " · " +
            norm +
            " · C" +
            (d + 1) +
            '</dt><dd id="memoryEquation">(' +
            format(state[d]) +
            " − " +
            format(center) +
            ") / " +
            format(divisor) +
            " = " +
            format(final.output[d]) +
            "</dd><dd>Each gold or rose strip stores one signed channel after the last encoder block. The roof repeats the 16 channels in a grid. The decoder projects this vector into keys and values.</dd>" +
            html;
          html +=
            vector(
              "Source memory at K" + (key + 1),
              model.encoder.context[key],
              d,
            ) +
            vector("Last encoder output", state, d) +
            stats("Final source " + norm, final) +
            stats(norm + " before cross-attention", row.cross.pre) +
            vector("Cross update", row.cross.update) +
            vector("Residual", row.residual);
        } else {
          const block = model.encoder.layers[k];
          const r = block.rows[query];
          html +=
            vector("Source embedding", model.encoder.embeddings[query]) +
            vector("Position offset", model.encoder.offsets[query]) +
            vector("Encoder input", model.encoder.input[query]) +
            stats(norm + " before source attention", block.cache[query].pre) +
            vector("After attention", r.residual) +
            stats(norm + " before source MLP", r.post) +
            vector("SiLU(gate) ⊙ up", r.product) +
            vector("MLP update", r.down) +
            vector("Block output", r.output) +
            vector("Final source memory", model.encoder.context[query]);
        }
        break;
      }
      case "Position": {
        html = "<dt>" + model.cfg.position + " · position " + i + "</dt>";
        html += phaseReadout(model, k, i, j, rotor);
        if (model.cfg.position === "RoPE") {
          html +=
            "<dd>Each hand shows the angle of one query and key pair. Mint is the first pair, violet the second. Values use zero-based positions and radians. During Q · KV cache the moving lights sweep out those angles. The fixed hands show the endpoints.</dd>" +
            vector("Pair angles · radians", angles(4, i)) +
            vector("Q before rotation", cache[i].q0[j]) +
            vector("Q after rotation", Q[j]) +
            vector("K before rotation", cache[i].k0[a.group]) +
            vector(
              cache[i].latent
                ? "K after reconstruction and rotation"
                : "K after storage",
              cache[i].K[a.group],
            );
        } else {
          html +=
            "<dd>" +
            (model.cfg.position === "None"
              ? "No sinusoidal offsets or rotations are applied."
              : "Each spoke shows one of sixteen sine and cosine offsets. Mint is positive and rose is negative. Follow the lights during the Position step.") +
            "</dd>" +
            vector("Token embedding", model.embeddings[i]) +
            vector("Position offset", model.offsets[i]) +
            vector("Embedding + offset", model.input[i]);
        }
        break;
      }
      case sourceIn:
      case "Input": {
        const src = s.value === sourceIn;
        const stack = src ? model.encoder : model;
        const i = src ? source.selectedIndex : t.selectedIndex;
        const entry = k ? stack.layers[k - 1].rows[i].output : stack.input[i];
        const d = channel.selectedIndex;
        const skipped = Math.max(0, stack.tokenCount - stack.tokens.length);
        const value = stack.embeddings[i][d],
          offset = stack.offsets[i][d];
        const count = stack.tokenCount
          ? (src ? "Source " : "Token ") +
            (skipped + i + 1) +
            " of " +
            stack.tokenCount +
            (skipped ? " · " + skipped + " earlier tokens omitted" : "")
          : "Empty prompt · ∅ placeholder";
        html =
          "<dt>" +
          count +
          "</dt><dd>Position " +
          i +
          " · Channel " +
          (d + 1) +
          "</dd>" +
          '<dd id="lookup">E ' +
          value.toFixed(6) +
          " + P (" +
          offset.toFixed(6) +
          ") = " +
          stack.input[i][d].toFixed(6) +
          "</dd>" +
          "<dd>" +
          (stack.cfg.position === "Sinusoidal"
            ? "The sinusoidal position vector is added before the first block."
            : stack.cfg.position === "RoPE"
              ? "RoPE rotates queries and keys inside attention. The input offset is zero."
              : "Position is disabled. The input offset is zero.") +
          "</dd>" +
          vector("Token embedding E", stack.embeddings[i], d) +
          vector("Position offset P", stack.offsets[i], d) +
          vector("Embedding input · " + stack.cfg.position, stack.input[i], d) +
          vector("Block input", entry, d) +
          "<dt>Reading the columns</dt><dd>One column per token. Longer bars show larger embedding magnitudes. Mint is positive and rose is negative. The first channel is at the top.</dd><dd>This demo groups consecutive letters and digits, splits punctuation into separate tokens and ignores spaces. It keeps the last 16 tokens. Known inputs ignore case. " +
          (stack.cfg.checkpoint === "Trained"
            ? "The decoder learned 20 word vectors. Unseen tokens keep a fixed initial vector for each spelling."
            : "The demo uses a fixed initial vector for each spelling.") +
          "</dd>";
        break;
      }
      case sourceNorm:
      case "Normalization": {
        const d = channel.selectedIndex;
        const src = s.value === sourceNorm;
        const gate = gateResult(
          src ? model.encoder : model,
          k,
          src ? source.selectedIndex : i,
          normSite.selectedIndex,
        );
        const { input, stat, center, ms, divisor } = gate;
        const centered = norm === "LayerNorm";
        const base = centered ? stat.variance : ms;
        const numerator = input.map((v) => v - center);
        const scalar = (v) =>
          '<span title="' + v + '">' + format(v) + "</span>";
        html =
          "<dt>" +
          (src ? "Encoder · " : "") +
          gate.name +
          " · " +
          norm +
          " · channel " +
          (d + 1) +
          '</dt><dd id="normEquation">(' +
          scalar(input[d]) +
          " − " +
          scalar(center) +
          ") / " +
          scalar(divisor) +
          " = " +
          scalar(stat.output[d]) +
          '</dd><dt>Divisor</dt><dd id="normScale">√(' +
          (centered ? "variance" : "mean square") +
          " + ε) = √(" +
          scalar(base) +
          " + 0.00001)" +
          "</dd><dd>" +
          (centered
            ? "LayerNorm subtracts the input mean from every channel."
            : "RMSNorm keeps the input uncentered.") +
          " Values are rounded for display.</dd>" +
          vector(gate.name + " · input", input, d) +
          (centered ? vector("Subtract the mean", numerator, d) : "") +
          vector("Normalized output", stat.output, d) +
          vector(
            "Squares · before averaging",
            numerator.map((v) => v * v),
            d,
          ) +
          "<dt>Input statistics</dt><dd>μ " +
          scalar(stat.mean) +
          " · σ² " +
          scalar(stat.variance) +
          " · RMS " +
          scalar(stat.rms) +
          "</dd>";
        break;
      }
      case "Training":
        html = trainingRecord(model, vector);
        break;
      case "Quantization": {
        const layer = model.layers[k],
          { store } = layer;
        const {
          d,
          binary,
          raw,
          packet,
          pageByte,
          name,
          maximum,
          rmse,
          errors,
          reference,
        } = precisionTrace(layer, i, scalar.selectedIndex - 1);
        const fmt = (v) => v.toPrecision(7);
        const role =
          bit < 0
            ? "Choose a bit to trace it."
            : field(store, bit) +
              " · bit " +
              (store.bits - 1 - bit) +
              " = " +
              binary[bit];
        const shift = d % 2 ? "upper" : "lower";
        html =
          "<dt>" +
          (store.precision === "FP8" ? "FP8 · E4M3FN" : store.precision) +
          " · " +
          name +
          '</dt><dd id="quantEquation">Before storage ' +
          fmt(reference[d]) +
          "<br>" +
          (store.header
            ? (store.precision === "FP8"
                ? unpackFP8(packet.codes[d])
                : packet.codes[d]) +
              " × " +
              fmt(packet.scale) +
              " = "
            : "Stored ") +
          fmt(packet.values[d]) +
          "<br>Signed error " +
          fmt(errors[d]) +
          '</dd><dd id="bits" data-bit="' +
          bit +
          '">' +
          [...binary]
            .map(
              (b, j) =>
                '<button data-kind="' +
                field(store, j) +
                '" aria-pressed="' +
                (bit === j) +
                '" aria-label="' +
                field(store, j) +
                " bit " +
                (store.bits - 1 - j) +
                " equals " +
                b +
                '">' +
                b +
                "</button>",
            )
            .join("") +
          '</dd><dd id="bitDetail">' +
          role +
          "<br>Page " +
          (1 + Math.floor(i / store.pageSize)) +
          " · byte offset " +
          pageByte +
          (store.bits === 4
            ? " · " + shift + " half of 0x" + raw.toString(16).padStart(2, "0")
            : store.bits === 32
              ? " · little-endian storage"
              : "") +
          "</dd><dd>Largest error " +
          fmt(maximum) +
          " · RMS error " +
          fmt(rmse) +
          " over " +
          reference.length +
          " stored values.</dd><dd>Blue shows the original magnitude and amber the stored magnitude. Rose lamps mark negative values. Read the dial clockwise from the top. Rose is the sign, gold the exponent, blue the fraction and mint the remaining integer bits. A raised light is a one.</dd>" +
          vector("Before storage", reference, d) +
          vector("After storage", packet.values, d) +
          vector("Signed errors", errors, d);
        break;
      }
      case "KV cache": {
        const store = model.layers[k].store,
          packet = read(store, i);
        html =
          "<dt>" +
          model.cfg.layout +
          " · " +
          model.cfg.precision +
          "</dt><dd>Page " +
          (1 + Math.floor(i / store.pageSize)) +
          " of " +
          store.pages.length +
          " · slot " +
          ((i % store.pageSize) + 1) +
          " of " +
          store.pageSize +
          "<br>" +
          store.bytes +
          " bytes in this block · " +
          model.reuse +
          " prefix tokens reused</dd><dd id='occupancy'>" +
          store.count +
          " / " +
          store.pageSize * store.pages.length +
          " slots · " +
          store.count * store.stride +
          " B used · " +
          (store.bytes - store.count * store.stride) +
          " B padding</dd><dd>" +
          groupInfo() +
          (cache[i].latent
            ? " Amber lamps show the latent channels."
            : " Blue lamps show keys and violet lamps show values.") +
          " Each lamp gets brighter with magnitude.</dd>";
        if (store.header)
          html +=
            "<dt>Per-token scale</dt><dd>" +
            packet.scale +
            "</dd>" +
            vector(
              store.precision === "FP8"
                ? "E4M3FN · unsigned bytes"
                : "Signed codes",
              packet.codes,
            );
        html +=
          vector(
            cache[i].latent ? "Latent KV" : "All keys, then values",
            packet.values,
          ) +
          vector("Head key", cache[i].K[a.group]) +
          vector("Head value", cache[i].V[a.group]);
        break;
      }
      case "Attention": {
        const g = a.group;
        html =
          "<dt>" +
          model.cfg.attention +
          " · " +
          model.cfg.mask +
          (cache[i].latent
            ? " · H" + (j + 1) + " reconstruction"
            : " · KV group " + (g + 1)) +
          "</dt><dd>" +
          groupInfo() +
          "</dd>" +
          (queryBand !== undefined
            ? '<dt id="queryRing">Query globe · H' +
              (j + 1) +
              '</dt><dd>The four bands run from top to bottom. Mint is positive, rose negative. Longer lights mean larger magnitudes.</dd><dd id="queryChannels" role="group" aria-label="Query channels">' +
              Q[j]
                .map(
                  (x, d) =>
                    '<button type="button" title="' +
                    x +
                    '" data-sign="' +
                    (x < 0 ? "negative" : "positive") +
                    '">C' +
                    (d + 1) +
                    "<span>" +
                    format(x) +
                    "</span></button>",
                )
                .join("") +
              "</dd><dd>" +
              productView +
              "</dd>"
            : "") +
          "<dd>" +
          model.reuse +
          " cached prefix tokens reused</dd>" +
          (model.cfg.position === "RoPE"
            ? vector("Q before RoPE", cache[i].q0[j]) +
              vector("K before RoPE", cache[i].k0[g]) +
              vector("Rotation angles · radians", angles(4, i))
            : "") +
          (queryBand === undefined ? vector("Q · query", Q[j]) : "") +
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
          vector("Concatenate heads · project", row.attention) +
          scoreNote(model, k, j, i, keyIndex, s.value);
        break;
      }
      case "Residual": {
        const d = channel.selectedIndex;
        const add = (a, b, c) =>
          format(a[d]) + " + (" + format(b[d]) + ") = " + format(c[d]);
        html =
          "<dt>Channel " +
          (d + 1) +
          ' · residual additions</dt><dd id="residualEquation">Self · ' +
          add(x, row.attention, row.selfResidual) +
          (row.cross
            ? "<br>Cross · " +
              add(row.selfResidual, row.cross.update, row.residual)
            : "") +
          "<br>MLP · " +
          add(row.residual, row.down, row.output) +
          "</dd><dd>Each strand carries one channel. Height at a junction gives its value on a shared scale. Amber, rose and violet show the attention, cross-attention and feed-forward updates.</dd>" +
          vector("x", x, d) +
          vector("Attention", row.attention, d) +
          vector("x + self-attention", row.selfResidual, d) +
          (row.cross
            ? vector("Cross update", row.cross.update, d) +
              vector("r after cross-attention", row.residual, d)
            : "") +
          vector("MLP", row.down, d) +
          vector("y = r + MLP", row.output, d);
        break;
      }
      case sourceMlp:
      case "Feed-forward": {
        const row =
          s.value === sourceMlp
            ? model.encoder.layers[k].rows[source.selectedIndex]
            : rows[i];
        const m = neuron.selectedIndex,
          d = channel.selectedIndex,
          w = row.downWeights[d];
        const terms = w.map((c, p) => c * row.product[p]),
          gate = row.gate[m],
          silu = gate / (1 + Math.exp(-gate));
        html =
          "<dt>" +
          model.cfg.mlp +
          " · neuron " +
          (m + 1) +
          " → channel " +
          (d + 1) +
          '</dt><dd id="mlpEquation">SiLU(' +
          format(gate) +
          ") = " +
          format(silu) +
          "<br>" +
          format(silu) +
          " × " +
          format(row.up[m]) +
          " = " +
          format(row.product[m]) +
          "<br>× W↓ = " +
          format(row.product[m]) +
          " × " +
          format(w[m]) +
          " = " +
          format(terms[m]) +
          '<br><span id="routedTerm" title="' +
          terms[m] * row.routing[row.expert] +
          '">N' +
          (m + 1) +
          " → C" +
          (d + 1) +
          " · " +
          format(terms[m]) +
          " × " +
          format(row.routing[row.expert]) +
          " = " +
          format(terms[m] * row.routing[row.expert]) +
          "</span>" +
          "<br>Σ₃₂ × route = " +
          format(dot(w, row.product)) +
          " × " +
          format(row.routing[row.expert]) +
          " = " +
          format(row.down[d]) +
          "</dd><dd>One routed term feeds the selected channel. The last line sums all 32 terms with the same route weight. Height scales by the peak magnitude of each bank. A rose ring at the base and cap marks a negative value.</dd>" +
          columnView(row, d, m, s.value === sourceMlp) +
          (row.routing.length > 1
            ? vector(
                "Router · expert " + (row.expert + 1),
                row.routing,
                row.expert,
              )
            : "") +
          vector("Gate", row.gate, m) +
          vector("Up", row.up, m) +
          vector("SiLU(gate) ⊙ up", row.product, m) +
          vector("Down row · weights", w, m) +
          vector("Terms before routing", terms, m) +
          vector("Down · weighted output", row.down, d);
        break;
      }
      case "Output": {
        const d = channel.selectedIndex;
        const {
          item,
          weights,
          products: terms,
          state,
          shifted,
          total,
          numerator,
          max,
        } = projectionColumn(model, candidate.selectedIndex);
        html =
          "<dt>Unembedding · " +
          item.token +
          "</dt><dd id='logit'>Logit " +
          format(item.logit) +
          " · T " +
          model.cfg.temperature.toFixed(2) +
          " · softmax(logits / T) → " +
          (100 * item.p).toFixed(3) +
          "%</dd>" +
          "<dt>Channel " +
          (d + 1) +
          ' · weight × state</dt><dd id="projectionFactor" title="' +
          weights[d] +
          " × " +
          state[d] +
          " = " +
          terms[d] +
          '">' +
          format(weights[d]) +
          " × " +
          format(state[d]) +
          " = " +
          format(terms[d]) +
          "</dd>" +
          vector("W × final state · 16 terms", terms, d) +
          "<dd>Sum the 16 terms to get this logit. On the projection wall, each column is a word. Channel one is at the bottom. Gold adds and violet subtracts. Ring length shows magnitude relative to the largest of all 304 products.</dd>" +
          '<dt>Stable softmax</dt><dd id="posterior" title="' +
          numerator +
          " / " +
          total +
          " = " +
          item.p +
          '">Logit / T − max = ' +
          format(item.logit / model.cfg.temperature) +
          " − (" +
          format(max) +
          ") = " +
          format(shifted) +
          "<br>exp(" +
          format(shifted) +
          ") / Σ exp = " +
          format(numerator) +
          " / " +
          format(total) +
          "<br>p = " +
          item.p.toPrecision(7) +
          "</dd>" +
          "<dt>Probability tower · rank " +
          (candidate.selectedIndex + 1) +
          "</dt><dd>The line connects this word to its projection column. Above the plinth, height is proportional to " +
          (model.heightScale === "Linear"
            ? "p, the sampling probability."
            : "√p, the square root of the sampling probability. This makes small values easier to see.") +
          " The tallest word sets the scale. The sampler always uses p.</dd>" +
          stats("Final token · " + norm, model.final) +
          vector("Unembedding row", weights, d) +
          "<dt>Vocabulary · logit · probability</dt>" +
          model.ranking
            .map(
              (r, index) =>
                '<button class="prob" aria-pressed="' +
                (index === candidate.selectedIndex) +
                '" style="--p:' +
                (r.p * 100) / model.ranking[0].p +
                '%"><b>' +
                r.token +
                "</b><span>" +
                format(r.logit) +
                "</span><span>" +
                (100 * r.p).toFixed(3) +
                "%</span></button>",
            )
            .join("");
        break;
      }
    }
    if (s.value === "Attention") trace(k, j, i, keyIndex);
    else trace();
    const output = document.getElementById("data");
    output.innerHTML = html;
    if (s.value === "Attention" && queryBand !== undefined) {
      const buttons = output.querySelectorAll("#queryChannels button");
      const details = document.getElementById("dotTerms");
      details.hidden = false;
      function change(ch) {
        queryBand = ch;
        const idx = 4 * j + ch;
        explanationFor({ layer: k }, model, i, "Q", idx);
        details.querySelector("summary").textContent =
          "Trace Q · H" + (j + 1) + " · C" + (ch + 1) + " · 16 products";
        buttons.forEach((b, d) =>
          b.setAttribute("aria-pressed", String(ch === d)),
        );
      }
      change(queryBand);
      buttons.forEach(
        (btn, d) =>
          (btn.onclick = () => {
            change(d);
            details.open = true;
          }),
      );
    }
    output.querySelectorAll("#scoreNote button").forEach((button, index) => {
      button.onclick = () => {
        if (s.value === "Encoder") originKey.selectedIndex = index;
        else if (s.value === "Cross-attention") source.selectedIndex = index;
        else keyIndex = index;
        const sheet = output.closest("aside");
        const y = button.getBoundingClientRect().top;
        draw();
        const current = output.querySelectorAll("#scoreNote button")[index];
        sheet.scrollTop += current.getBoundingClientRect().top - y;
        current.focus({ preventScroll: true });
      };
    });
    const ring = output.querySelector("#pairPlane");
    if (ring)
      ring.onchange = () => {
        rotor = ring.selectedIndex;
        draw();
        document.getElementById("pairPlane").focus({ preventScroll: true });
      };
    if (s.value === "Output") {
      const cells = output.querySelector(".tensor");
      cells.id = "logitTerms";
      Array.from(cells.children).forEach((part, id) => {
        const key = document.createElement("button");
        key.type = "button";
        key.setAttribute(
          "aria-label",
          "Channel " + (id + 1) + " · " + part.title.split(" ")[1],
        );
        key.setAttribute("aria-pressed", String(id === channel.selectedIndex));
        part.replaceWith(key);
        key.append(part);
        key.onclick = () => {
          const top = key.getBoundingClientRect().top;
          channel.selectedIndex = id;
          draw();
          const next = output.querySelector("#logitTerms").children[id];
          output.closest("aside").scrollTop +=
            next.getBoundingClientRect().top - top;
          next.focus({ preventScroll: true });
        };
      });
    }
    if (isMlp(s.value)) {
      const cells = () => output.querySelectorAll(".weights32 button");
      cells().forEach(
        (b, id) =>
          (b.onclick = () => {
            const panel = output.closest("aside");
            const top = b.getBoundingClientRect().top;
            neuron.selectedIndex = id;
            draw();
            const key = cells()[id];
            panel.scrollTop += key.getBoundingClientRect().top - top;
            key.focus({ preventScroll: true });
          }),
      );
    }
    if (s.value === "Training") {
      trainingControls(
        document.getElementById("trainingControls"),
        model,
        (action) => {
          const id = document.activeElement?.id;
          adjustLesson(action);
          draw();
          if (id) document.getElementById(id)?.focus({ preventScroll: true });
        },
        true,
      );
    }
    if (s.value === "Quantization") {
      output.querySelectorAll("#bits button").forEach(
        (b, j) =>
          (b.onclick = () => {
            bit = j;
            draw();
            output
              .querySelectorAll("#bits button")
              [j].focus({ preventScroll: true });
          }),
      );
    }
    if (s.value === "Output") {
      output.querySelectorAll(".prob").forEach(
        (node, index) =>
          (node.onclick = () => {
            candidate.selectedIndex = index;
            draw();
            candidate.closest("aside").scrollTop = 0;
          }),
      );
    }
    if (s.value === "Attention") {
      const heat = document.createElement("div");
      heat.className = "heat";
      heat.style.setProperty("--n", rows.length);
      rows.forEach((r, q) =>
        r.heads[j].weights.forEach((weight, key) => {
          const cell = document.createElement("button");
          cell.style.background = weight
            ? "rgba(83,242,216," + (0.12 + weight * 0.88) + ")"
            : "#472838";
          cell.title =
            "Query " + (q + 1) + " → key " + (key + 1) + " · " + weight;
          cell.setAttribute("aria-label", cell.title);
          cell.onclick = () => {
            t.selectedIndex = q;
            keyIndex = key;
            draw();
          };
          if (q === i) cell.style.outline = "1px solid white";
          if (q === i && key === keyIndex) cell.classList.add("chosen");
          heat.append(cell);
        }),
      );
      output.insertAdjacentHTML(
        "afterbegin",
        '<dt>Queries ↓ · keys →</dt><dd id="edge">Select a square. Rose means masked.</dd>',
      );
      output.firstChild.after(heat);
      if (keyIndex >= 0) {
        const label = document.getElementById("edge"),
          paired = cache[keyIndex];
        const raw = dot(Q[j], paired.K[a.group]) / 2;
        label.textContent =
          "Q" +
          (i + 1) +
          " “" +
          model.tokens[i] +
          "” → K" +
          (keyIndex + 1) +
          " “" +
          model.tokens[keyIndex] +
          "” · " +
          format(raw) +
          (a.weights[keyIndex] === 0 ? " · masked to −∞" : "") +
          " · " +
          (100 * a.weights[keyIndex]).toFixed(3) +
          "%";
        label.insertAdjacentHTML(
          "afterend",
          vector("Selected key", paired.K[a.group]) +
            vector(
              "V × attention weight",
              paired.V[a.group].map((v) => v * a.weights[keyIndex]),
            ),
        );
      }
    }
  }
  draw();
}
