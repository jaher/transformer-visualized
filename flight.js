import { districtRail } from "./district-rail.js";
import { maskView } from "./mask-view.mjs";
import { flightGuide } from "./guide.js";
import { normView } from "./norm-view.mjs";
import { normControls } from "./norm-controls.js";
import { phaseName } from "./sweep.mjs";
import { rotorView } from "./rotor.mjs";
import { scoreControls } from "./score-controls.js";
import { dialView } from "./dial.mjs";
import { inlet } from "./inlet.mjs";
import { outputControls } from "./output-controls.js";
import { chamberBase } from "./reactor.mjs";
import { focusView } from "./focus.js";
import { transport } from "./transport.js";
import { bankStatus } from "./cache-flow.mjs";
import { hints } from "./hints.js";
import { createSharing } from "./share.js";
import { decodeView, choices } from "./view-link.mjs";
import { composer } from "./compose.js";
import { twinMarkers } from "./markers.js";
import { twinView } from "./duplex.mjs";
import { tourView } from "./tour-view.js";
import { headView } from "./head-view.mjs";
import { skylineCamera } from "./tower.mjs";
import { compare } from "./checkpoint.js";
import { returnTime } from "./feedback.js";
import { sampleView } from "./sampling.js";
import { destinationMap } from "./map.js";
import { link } from "./links.mjs";
import { signalView } from "./signal.js";
import { playback, gateSummary } from "./trace.mjs";
import { overview } from "./overview.mjs";
import { referenceUI, componentLink } from "./reference-ui.js";
import { stationCamera } from "./station-camera.mjs";
import { trainer } from "./training.mjs";
import { trainingControls } from "./coach.js";
import { tracking } from "./ride.js";
import { navigation } from "./navigation.js";
import { director } from "./tours.js";
import { inspect as renderInspector } from "./inspector.js";
import { load, districts } from "./stations.mjs";
import { engine, V, colors } from "./engine.js";
import { decode, defaults, draw, distribution } from "./decoder.mjs";
const $ = (q) => document.querySelector(q);
const paths = {
  search: "M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",
  settings:
    "M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m4 0h8M7 4h4v4H7zM13 10h4v4h-4zM9 16h4v4H9z",
  book: "M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",
  home: "M3 10 12 2l9 8v11h-6v-7H9v7H3Z",
  terminal: "M4 6l6 6-6 6m9 0h7",
  loop: "M4 11V6h16l-4-4m4 11v5H4l4 4",
  play: "M6 3v18l14-9Z",
};
function icons() {
  document
    .querySelectorAll("i[data-icon]")
    .forEach(
      (i) =>
        (i.outerHTML =
          '<svg viewBox="0 0 24 24"><path d="' +
          paths[i.dataset.icon] +
          '"/></svg>'),
    );
}
icons();
const stages = [
  ["Overview", -1.6, "#64f7dc"],
  ["Embedding", -13, "#62efd6"],
  ["Position", -10.8, "#54d6f7"],
  ["Normalization", -9.6, "#66bcff"],
  ["Attention", -8, "#82a0ff"],
  ["KV cache", -8, "#6699ee"],
  ["Residual", -0.9, "#a89bff"],
  ["Feed-forward", 2.2, "#ce91ff"],
  ["Output", 13.5, "#ffc778"],
  ["Training", 2.65, "#ff94ab"],
  ["Quantization", 10.5, "#ffb986"],
];
const entries = await load((loaded) => {
  $("#boot").firstChild.textContent =
    "Loading stations · " + loaded + " of 256… ";
}).catch((error) => {
  $("#boot").firstChild.textContent = "The station library is incomplete. ";
  $("#retryScene").hidden = false;
  throw error;
});
$("#boot").firstChild.textContent = "Starting WebGL… ";
function createWorld() {
  try {
    return engine($("#world"));
  } catch (error) {
    $("#boot").firstChild.textContent =
      "WebGL 2 is unavailable. Enable acceleration or ";
    throw error;
  }
}
let current;
const tutor = trainer();
const cfg = { ...defaults },
  world = createWorld(),
  prompt = $("#prompt");
const inputBar = composer(prompt);
const ride = tracking(world);
const focus = focusView({
  flight: beginRide,
  pause: () =>
    scores.review.active()
      ? scores.review.toggle()
      : tour.active()
        ? tour.pause()
        : start !== null && hold(),
});
let duration = 8000,
  pausedAt = null,
  quality = "Auto",
  scope = "Auto";
function finishRide() {
  ride.end();
  document.body.classList.remove("riding");
  $("#ride").setAttribute("aria-pressed", "false");
}
function beginRide() {
  $("#tip").hidden = true;
  if (ride.active()) {
    finishRide();
    go(0);
    return;
  }
  close();
  world.dock(null);
  run();
  duration = 16500;
  bank = -1;
  $("#headbar").hidden = true;
  scoring = matrix = false;
  scores.load(null);
  world.gates(0);
  $("#gatebar").hidden = true;
  world.expand();
  world.selectEdge();
  world.cell();
  ride.begin();
  document.body.classList.add("riding");
  $("#ride").setAttribute("aria-pressed", "true");
}
$("#ride").onclick = beginRide;
$("#rowScope").onchange = setScope;
const compactScope = matchMedia("(max-width: 339px)");
function scopeLabels() {
  for (const option of $("#rowScope").options)
    option.label = compactScope.matches
      ? option.value.split(" ")[0]
      : option.value;
}
compactScope.addEventListener("change", scopeLabels);
scopeLabels();
for (const key of ["mask", "attention"]) {
  const mode = $("#deck-" + key);
  if (key === "mask") {
    const compact = $("#focusMask");
    for (const option of choices.mask) {
      mode.add(new Option(option));
      compact.add(new Option(option));
    }
    compact.onchange = () => {
      mode.value = compact.value;
      mode.onchange();
    };
  }
  mode.onchange = () => {
    cfg[key] = mode.value;
    build();
    $("#phase").textContent = mode.value + " active";
  };
}
let model,
  start = null,
  selected = 0,
  projected = false,
  scoring = false,
  matrix = false,
  maskRegion = null,
  entrance = null,
  dial = -1,
  loop = false,
  activePrompt = "";
let timeline, observed, rankingAtStart, presentFrame, signal;
function frames() {
  if (
    model === observed &&
    rankingAtStart === model.ranking &&
    timeline.duration === duration
  )
    return;
  observed = model;
  rankingAtStart = model.ranking;
  timeline = playback(model, duration);
}
function activeNorm(step) {
  return (
    selected === 3 &&
    !current &&
    step.section === "Normalization" &&
    !step.source &&
    gateLayer === step.layer
  );
}
function focusNorm(step) {
  if (activeNorm(step)) {
    const { row, key } = norms.inspect();
    if (step.site === key.site && row >= step.skip) return row;
  }
  return step.tokens.length - 1;
}
function inspectSignal(token, frame = presentFrame) {
  if (start === null || !frame || !timeline.steps.includes(frame.step)) return;
  if (pausedAt === null) hold();
  // Lock to the actual picked frame, even on slow or suspended displays.
  freezeAt(frame.elapsed);
  if (current) close();
  const gate = activeNorm(frame.step);
  const channel = gate ? norms.inspect().key.channel : 0;
  if (gate) token ??= focusNorm(frame.step);
  signal = signalView(
    panel,
    stepSignal,
    hold,
    token,
    (step, t, d) => {
      if (activeNorm(step)) norms.match(t, d, step.site);
    },
    channel,
  );
  signal(frame, timeline.steps, model);
}
let speed = 1;
// The pass clock is separate from real time, the GPU's frame counter
// and the narration clock. Adjust its origin to keep the same pose when
// the rate changes. Scrubbing and exact operation steps use pass time.
function playTime(now) {
  return start === null ? 0 : Math.max(0, ((pausedAt ?? now) - start) * speed);
}
function changeSpeed(next) {
  if (!Number.isFinite(next) || next < 0.1 || next > 2) return;
  const now = pausedAt ?? lostAt ?? performance.now();
  if (start !== null) start = now - playTime(now) / next;
  speed = next;
}
function stepSignal(delta) {
  if (start === null || returning) return;
  if (pausedAt === null) hold();
  frames();
  const i = timeline.steps.indexOf(presentFrame?.step);
  freezeAt(timeline.seek(Math.max(0, i) + delta));
  if (signal) signal(presentFrame, timeline.steps, model);
}
const showTransport = transport(changeSpeed, stepSignal);
$("#readout").onclick = () => inspectSignal();
let receipt = null,
  returning = false;
function clearSample() {
  receipt = null;
  returning = false;
  $("#phase").disabled = true;
  $("#phase").title = "";
}
function showSample() {
  if (!receipt) return;
  if (returning && pausedAt === null) hold();
  sampleView(
    receipt,
    panel,
    returning
      ? () => {
          close();
          if (pausedAt !== null) hold();
        }
      : null,
  );
}
$("#phase").onclick = showSample;
function emit(time = performance.now(), back = false) {
  const result = draw(model);
  const next = result.token;
  receipt = {
    ...result,
    started: time,
    elapsed: 0,
    count: model.tokenCount,
    loop: back,
    heightScale: model.heightScale,
    temperature: model.cfg.temperature,
    cfg: { ...model.cfg },
  };
  $("#phase").disabled = false;
  $("#phase").title = "Inspect the random draw";
  prompt.value = (activePrompt ? activePrompt + " " : "") + next;
  inputBar.settle();
  const p = result.p;
  $("#phase").textContent =
    "Sampled “" + next + "” · " + (100 * p).toFixed(2) + "%";
  $("#readout").textContent = model.ranking
    .slice(0, 3)
    .map((r) => r.token + " " + (100 * r.p).toFixed(1) + "%")
    .join("   ·   ");
  $("#readout").hidden = false;
}
let pendingPrompt;
prompt.addEventListener("input", editPrompt);
prompt.addEventListener("compositionend", editPrompt);
function editPrompt(e) {
  if (guide) close();
  clearSample();
  if (start !== null) stop();
  if (tour.active()) tour.end();
  clearTimeout(pendingPrompt);
  if (!e.isComposing) pendingPrompt = setTimeout(() => build(model), 220);
  $("#readout").hidden = true;
  $("#phase").textContent = "●  Ready for input";
}
world.install(entries, stages);
function memory() {
  if (!$("#bytes")) return;
  const store = model.layers[0].store;
  $("#bytes").textContent =
    store.bytes * 3 +
    " bytes allocated across 3 decoder self-attention KV stores · " +
    store.pages.length +
    " " +
    (store.pages.length === 1 ? "page" : "pages") +
    " per block · " +
    store.stride +
    " bytes per token per block. Includes padding and scales. Inspector copies excluded.";
}
function leaders() {
  const row = $("#leaders");
  row.replaceChildren();
  model.ranking.slice(0, 3).forEach(({ token, p }, rank) => {
    const button = document.createElement("button");
    button.textContent = token + " " + (100 * p).toFixed(1) + "%";
    button.onmouseenter = () => world.outline(rank);
    button.onmouseleave = () => {
      if ($("aside").hidden) world.outline();
    };
    button.onclick = () =>
      inspect(model, panel, 2, model.tokens.length - 1, 0, "Output", rank);
    row.append(button);
  });
  $("#degree").textContent = cfg.temperature.toFixed(2);
}
$("#heightScale").onchange = (e) => {
  model.heightScale = e.target.value;
  if (receipt) receipt = { ...receipt, heightScale: model.heightScale };
  world.build(model);
};
let rescale = 0;
$("#temperature").oninput = (e) => {
  if (receipt) {
    if (returning) stop();
    clearSample();
    $("#phase").textContent = "Temperature changed";
    $("#readout").hidden = true;
  }
  cfg.temperature = Number(e.target.value);
  model.cfg.temperature = cfg.temperature;
  Object.assign(model, distribution(model, cfg.temperature));
  leaders();
  cancelAnimationFrame(rescale);
  rescale = requestAnimationFrame(() => {
    rescale = 0;
    world.build(model);
  });
};
function build(previous, full = false) {
  clearTimeout(pendingPrompt);
  const next = prompt.value.trim();
  if (
    !model ||
    (full && model.reuse) ||
    next !== activePrompt ||
    JSON.stringify(cfg) !== JSON.stringify(model.cfg)
  ) {
    clearSample();
    activePrompt = next;
    cancelAnimationFrame(rescale);
    rescale = 0;
    const before = model?.tokens.length;
    model = tutor.attach(decode(activePrompt, cfg, previous));
    model.heightScale = $("#heightScale").value;
    world.build(model);
    if (projected) wall.load(model);
    if (scoring) scores.load(model, gateLayer);
    if (dial >= 0 && before !== model.tokens.length) {
      dial = Math.min(dial, model.tokens.length - 1);
      if (!manualView && !ride.active()) aimDial(false);
    }
    if (
      entrance &&
      !manualView &&
      !ride.active() &&
      before !== model.tokens.length
    )
      aimCase(false);
    if (bank >= 0 && before !== model.tokens.length && !manualView) {
      const head = solo;
      go(4, false, V(-8 + bank * 7, 0, 0), null, matrix ? "matrix" : null);
      selectHead(head);
    }
  }
  syncScope();
  leaders();
  $("#sourceNav").hidden = !model.encoder;
  const mini = $("#mini");
  mini.classList.toggle("pair", !!model.encoder);
  mini.setAttribute(
    "aria-label",
    model.encoder
      ? "Minimap. Encoder above, cross-attention between stacks and decoder below. Enter opens the flight map."
      : "Minimap. Choose a location in the decoder. Enter opens the flight map.",
  );
  memory();
  switchesForStage();
  if (!$("aside").hidden && $("#compare")) refreshComparison();
  if (!$("aside").hidden && $("#layer"))
    inspect(
      model,
      panel,
      $("#layer").selectedIndex,
      Math.min(model.tokens.length - 1, $("#token").selectedIndex),
      $("#head").selectedIndex,
      $("#section").value,
      ["Encoder", "Cross-attention"].includes($("#section").value) &&
        selectedLink
        ? {
            query: selectedLink.q,
            key: selectedLink.k,
            channel: $("#channel").selectedIndex,
          }
        : $("#section").value === "Output"
          ? {
              rank: $("#candidate").selectedIndex,
              channel: $("#channel").selectedIndex,
            }
          : ["Feed-forward", "Encoder MLP", "Source input"].includes(
                $("#section").value,
              )
            ? {
                query: $("#sourceToken").selectedIndex,
                channel: $("#channel").selectedIndex,
                index: $("#channel").selectedIndex,
                neuron: $("#neuron").selectedIndex,
              }
            : $("#section").value === "Quantization"
              ? {
                  scalar: $("#scalar").selectedIndex - 1,
                  bit: Number($("#bits")?.dataset.bit ?? -1),
                }
              : ["Encoder norm", "Normalization"].includes($("#section").value)
                ? {
                    query: $("#sourceToken").selectedIndex,
                    site: $("#normSite").selectedIndex,
                    channel: $("#channel").selectedIndex,
                  }
                : ["Input", "Residual"].includes($("#section").value)
                  ? $("#channel").selectedIndex
                  : -1,
    );
  updateMeta();
}
function latest() {
  return (
    scope === "Last query" || (scope === "Auto" && model.tokens.length > 8)
  );
}
function syncScope() {
  for (const key of ["mask", "attention"])
    $("#deck-" + key).value = model.cfg[key];
  world.scope(latest() ? model.tokens.length - 1 : -1);
  $("#focusMask").value = model.cfg.mask;
  $("#rowScope").value = latest() ? "Last query" : "All queries";
  $("#rowScope").title =
    scope === "Auto" ? "Auto shows the last query above eight tokens" : scope;
  if ($("#beamScope")) $("#beamScope").value = scope;
  updateMeta();
}
function setScope(e) {
  scope = e.target.value;
  syncScope();
}
function updateMeta() {
  if (bridgeView && model.encoder) {
    $("#meta").textContent =
      "Block " +
      (gateLayer + 1) +
      " / " +
      model.encoder.tokens.length +
      " source · " +
      model.tokens.length +
      " target";
    return;
  }
  const count = model.tokens.length;
  const name = stages[selected][0];
  const unit = count === 1 ? " token" : " tokens";
  $("#meta").textContent =
    bank >= 0 || scoring
      ? "Block " +
        ((scoring ? gateLayer : bank) + 1) +
        " / " +
        model.cfg.attention +
        " · " +
        count +
        unit
      : selected
        ? ([3, 5, 6, 7, 10].includes(selected)
            ? "Block " + (gateLayer + 1)
            : "Decoder") +
          " / " +
          name +
          " · " +
          count +
          unit
        : model.encoder
          ? "3 + 3 blocks · " +
            model.encoder.tokens.length +
            " source · " +
            count +
            " target"
          : "3 layers · 4 heads · " +
            count +
            " tokens · " +
            entries.length +
            " entries";
  if (latest() && (bank >= 0 || !selected))
    $("#meta").textContent += " · Q" + count;
  if (model.lesson.steps > 0)
    $("#meta").textContent += " · " + model.lesson.steps + " SGD";
}
let manualView = false;
function freeCamera(active = true) {
  $("#tip").hidden = true;
  if (active === manualView) return;
  manualView = active;
  document.body.classList.toggle("free-camera", active);
}
// OrbitControls starts on pointerdown even for an ordinary tap. Only
// an actual camera move should disable prompt-length framing.
let bank = -1,
  solo = -1;
function selectHead(head) {
  solo = head;
  world.selectEdge(bank, head);
  $("#headbar")
    .querySelectorAll("button:not(#scoreEnter)")
    .forEach((el, i) =>
      el.setAttribute("aria-pressed", String(i - 1 === head)),
    );
}
for (let i = -1; i < 4; i++) {
  const button = document.createElement("button");
  button.textContent = i < 0 ? "All" : "H" + (i + 1);
  button.style.setProperty("--tone", colors[i] || "#d4e3fa");
  button.setAttribute(
    "aria-label",
    i < 0 ? "All heads" : "Isolate head " + (i + 1),
  );
  button.onclick = () => selectHead(i === solo ? -1 : i);
  $("#headbar").append(button);
}
const norms = normControls(world.selectChannel);
const scoreInspect = (l, h, q, k) => {
  inspect(model, panel, l, q, h, "Attention", k);
  $("#scoreNote")?.scrollIntoView({ block: "center", behavior: "instant" });
};
const scores = scoreControls(
  world.selectEdge,
  (on) => {
    const layer = gateLayer;
    const previous = on ? Math.max(0, solo) : scores.state().head;
    go(4, false, V(-8 + layer * 7, 0.5, 0), null, on ? "scores" : null);
    if (on) scores.choose(previous, -1, -1);
    else selectHead(previous);
    history.pushState(
      null,
      "",
      "#flight/" + (on ? "scores" : "4") + "/" + (layer + 1),
    );
  },
  scoreInspect,
  world.previewScore,
);
function inspect(model, panel, layer, token, head, section, key = -1) {
  renderInspector(
    model,
    panel,
    layer,
    token,
    head,
    section,
    key,
    (l, h, t, k) => {
      if (scoring) {
        if (l == null) return;
        if (l !== gateLayer) {
          go(4, false, V(-8 + l * 7, 0.5, 0), null, "scores");
          history.replaceState(null, "", "#flight/scores/" + (l + 1));
        }
        scores.choose(h, t, k);
      } else if (l == null) world.selectEdge(bank, solo);
      else {
        if (bank >= 0 && bank !== l) {
          go(4, false, V(-8 + l * 7, 5.43, 0), null, matrix ? "matrix" : null);
          history.replaceState(
            null,
            "",
            (matrix ? "#flight/matrix/" : "#flight/4/") + (l + 1),
          );
        }
        world.selectEdge(l, h, t, k);
      }
    },
    (rank, d) => (projected ? wall.match(rank, d) : world.outline(rank, d)),
    (l, i, d, n, operation) => {
      if (
        operation &&
        operation !== (selected === 1 ? "Input" : stages[selected][0])
      ) {
        world.selectChannel();
        return;
      }
      if (l != null && [3, 5, 6, 7, 10].includes(selected) && gateLayer !== l) {
        go(selected, false, V(-9.6 + l * 7, 0, 0));
        history.replaceState(null, "", "#flight/" + selected + "/" + (l + 1));
      }
      if (selected === 1 && operation === "Input") updateEmbedding(i, d);
      else if (selected === 3 && operation === "Normalization")
        norms.match(i, d, n);
      else world.selectChannel(i, d, n);
    },
    adjustLesson,
    (cross, l, q, h, k) => {
      if (!model.encoder || !bridgeView) return;
      const mode = cross ? "cross" : "encoder";
      if (bridgeView !== mode || l !== gateLayer)
        showBank(mode, false, l, true);
      setLink(q, h, k);
    },
  );
}
let gateLayer = 0,
  bridgeView = null,
  selectedLink = null;
let lane = -1,
  component = 0;
function selectedToken() {
  return model.tokens[lane] ? lane : model.tokens.length - 1;
}
function dialPose() {
  return dialView(innerWidth, innerHeight, model.tokens.length, dial);
}
function aimDial(instant) {
  const { position, offset } = dialPose();
  world.fly(position, offset, instant);
}
function chooseDial(i) {
  if (current || tour.active() || start !== null) return;
  const t = Math.max(-1, Math.min(model.tokens.length - 1, i));
  go(2, false, null, null, t);
  history.replaceState(
    null,
    "",
    t < 0
      ? "#flight/2"
      : "#flight/2/dial?view=1&q=" + (1 + t) + "&position=" + cfg.position,
  );
}
function dialSelector(bar) {
  const control = document.createElement("select");
  control.id = "dialToken";
  control.setAttribute("aria-label", "Focus position dial");
  control.add(new Option("All dials"));
  model.tokens.forEach((token, i) =>
    control.add(new Option(1 + i + " · " + token)),
  );
  control.selectedIndex = 1 + dial;
  control.onchange = () => chooseDial(control.selectedIndex - 1);
  bar.append(control);
}
function caseView() {
  return inlet(
    innerWidth,
    innerHeight,
    model.tokens.length,
    selectedToken(),
    entrance === "zoom",
  );
}
function aimCase(instant) {
  const { position, offset } = caseView();
  world.fly(position, offset, instant);
}
function pickCase(view) {
  if (current || tour.active()) return;
  if (start !== null) stop();
  go(1, false, null, null, view);
  history.pushState(null, "", "#flight/1" + (view ? "/" + view : ""));
}
function updateEmbedding(t, d) {
  lane = t < model.tokens.length ? t : -1;
  component = d;
  const token = selectedToken();
  world.selectChannel(token, d);
  if (entrance) world.cell(token, d);
  if ($("#lane")) {
    $("#lane").selectedIndex = token;
    $("#component").selectedIndex = d;
    const fmt = (n) => n.toFixed(4);
    $("#sum").textContent =
      "E " +
      fmt(model.embeddings[token][d]) +
      " + P (" +
      fmt(model.offsets[token][d]) +
      ") = " +
      fmt(model.input[token][d]);
  }
}
function embeddingControls(bar) {
  function select(id, label, values) {
    const select = document.createElement("select");
    select.id = id;
    select.setAttribute("aria-label", label);
    values.forEach((v) => select.add(new Option(v)));
    bar.append(select);
    return select;
  }
  const view = select("inputView", "Embedding view", [
    "Bars",
    "Tokens",
    "Zoom",
  ]);
  const modes = [null, "tokens", "zoom"];
  view.selectedIndex = modes.indexOf(entrance);
  view.onchange = () => pickCase(modes[view.selectedIndex]);
  const words = select(
    "lane",
    "Input token",
    model.tokens.map((t, i) => i + 1 + " · " + t),
  );
  const dimensions = select(
    "component",
    "Embedding channel",
    Array.from({ length: 16 }, (_, j) => "Ch " + (j + 1)),
  );
  const sum = document.createElement("output");
  sum.id = "sum";
  bar.append(sum);
  words.onchange = dimensions.onchange = () => {
    updateEmbedding(words.selectedIndex, dimensions.selectedIndex);
    if (entrance === "zoom") {
      freeCamera(false);
      aimCase(false);
    }
  };
  updateEmbedding(lane, component);
  const positions = select("embeddingMode", "Position encoding", [
    "RoPE",
    "Sinusoidal",
    "None",
  ]);
  positions.value = model.cfg.position;
  positions.onchange = () => {
    cfg.position = positions.value;
    build();
    $("#phase").textContent = "Embedding · " + cfg.position;
  };
}
function adjustLesson(action) {
  if (start !== null) stop();
  if (prompt.value.trim() !== activePrompt) build();
  const lesson = model.lesson;
  clearSample();
  tutor.change(model, action);
  world.build(model);
  leaders();
  updateMeta();
  switchesForStage();
  $("#readout").hidden = true;
  $("#phase").textContent =
    action === "step"
      ? "Loss " +
        lesson.before.toFixed(3) +
        " → " +
        model.lesson.before.toFixed(3)
      : action === "reset"
        ? cfg.checkpoint + " weights restored"
        : "Target “" +
          model.vocab[model.lesson.target] +
          "” · " +
          model.lesson.method;
}
function switchesForStage() {
  const choices = {
    1: ["position", "RoPE", "Sinusoidal", "None"],
    2: ["position", "RoPE", "Sinusoidal", "None"],
    3: ["norm", "RMSNorm", "LayerNorm"],
    5: ["layout", "Dense", "Paged"],
    7: ["mlp", "SwiGLU", "MoE"],
    10: ["precision", "FP32", "FP8", "INT8", "INT4"],
  };
  const bar = $("#gatebar");
  if (bridgeView && model.encoder && !current) {
    bar.hidden = false;
    bridgeControls(bar);
    return;
  }
  const choice = choices[selected];
  if (selected === 9 && !current) {
    bar.hidden = false;
    trainingControls(bar, model, adjustLesson);
    return;
  }
  bar.hidden = !choice || !!current;
  // A normalization station can be the initial URL. Keep the inspector
  // selection ready even while the station hides its stage controls.
  if (bar.hidden && selected !== 3) return;
  bar.replaceChildren();
  if (selected === 1) embeddingControls(bar);
  const [key, ...modes] = choice;
  if (selected === 5) {
    for (const [key, title, modes] of [
      ["attention", "KV grouping", ["MHA", "GQA", "MQA", "MLA"]],
      ["precision", "KV precision", ["FP32", "FP8", "INT8", "INT4"]],
    ]) {
      const select = document.createElement("select");
      select.id = "vault-" + key;
      select.setAttribute("aria-label", title);
      modes.forEach((m) => select.add(new Option(m)));
      select.value = model.cfg[key];
      select.onchange = () => {
        cfg[key] = select.value;
        build();
        $("#phase").textContent = cfg[key] + " active";
      };
      bar.append(select);
    }
  }
  for (const mode of modes) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = mode;
    button.setAttribute("aria-pressed", String(model.cfg[key] === mode));
    button.onclick = () => {
      cfg[key] = mode;
      build();
      $("#readout").hidden = true;
      $("#phase").textContent =
        mode === "None" ? "Position disabled" : mode + " active";
      bar
        .querySelectorAll("button")
        .forEach((b) =>
          b.setAttribute("aria-pressed", String(b.textContent === mode)),
        );
    };
    bar.append(button);
  }
  if (selected === 2) dialSelector(bar);
  if (selected === 3) norms.mount(bar, model);
}
const shots = [
  null,
  [-7, 8, 6],
  [-7, 3, 8],
  [-7, 4, 10],
  [-10, 3.05, 5.65],
  [-2, 1, 7],
  [-3, 4, 9],
  [-5, 7, 9],
  [13.75, 6.2, 10.5],
  [-2, 1, 8],
  [-2, 1, 6],
];
let guided = null,
  unguided;
const wall = outputControls({
  fly: ({ target, offset }, instant) => {
    freeCamera(false);
    world.fly(V(...target), V(...offset), instant);
  },
  inspect: (address) =>
    inspect(model, panel, 2, model.tokens.length - 1, 0, "Output", address),
  outline: world.outline,
});
function go(i, instant = false, position = null, offset = null, view = null) {
  world.cell();
  entrance =
    i === 1 && !current && (view === "zoom" || view === "tokens") ? view : null;
  document.body.classList.toggle("token-view", !!entrance);
  projected = i === 8 && view === "logits";
  scoring = i === 4 && !current && view === "scores";
  dial =
    i === 2 && !current && Number.isInteger(view)
      ? Math.max(-1, Math.min(view, model.tokens.length - 1))
      : -1;
  matrix = i === 4 && !current && view === "matrix";
  $("#maskZoom").setAttribute("aria-pressed", String(matrix));
  $("#maskZoom").textContent = matrix ? "Arcs" : "Matrix";
  $("#maskZoom").title = matrix
    ? "Show attention beams · Z"
    : "Zoom in on the softmax matrix · Z";
  bridgeView =
    projected || entrance || scoring || matrix || i === 2 ? null : view;
  $("#projector").hidden = $("#focusTerm").hidden = !projected;
  document.body.classList.toggle("projecting", projected);
  const project = $("#project");
  project.title = projected
    ? "Show probability skyline"
    : "Inspect the projection wall";
  project.textContent = projected ? "Skyline" : "Logits";
  if (!bridgeView) selectedLink = null;
  finishRide();
  if (selected === 3 && i !== 3) {
    norms.reset();
    world.selectChannel();
  }
  if (guided && i === 3) norms.reset();
  selected = i;
  if (!current) world.dock(null, instant);
  if (i !== 1 && (lane >= 0 || component !== 0)) {
    lane = -1;
    component = 0;
    world.selectChannel();
  }
  freeCamera(false);
  world.outline();
  $("#prediction").hidden = i !== 8 || !!current;
  const elevated = i === 4 && !scoring && !current && (position?.z ?? 0) > -4;
  const layer = Math.max(
    0,
    Math.min(2, Math.floor(((position?.x ?? stages[i][1]) + 10) / 7)),
  );
  bank = elevated ? layer : -1;
  $("#headbar").hidden = bank < 0;
  if (!scoring) selectHead(-1);
  scores.load(scoring ? model : null, layer);
  world.expand(bank, instant, matrix);
  gateLayer = layer;
  const instrument =
    !entrance && !current && [1, 2, 3, 5, 6, 7, 9, 10].includes(i);
  world.gates(
    scoring
      ? 14
      : projected
        ? 13
        : bridgeView
          ? bridgeView === "cross"
            ? 12
            : 11
          : instrument || elevated
            ? i
            : 0,
    layer,
    instant,
    matrix,
  );
  if (instrument && i === 1) {
    const wide = innerWidth / innerHeight;
    position = V(-13.48, 2.82, 0);
    offset = (
      wide < 0.76 ? V(-11.8, 1.64, 0.92) : V(-12.56, 2.46, 3.76)
    ).multiplyScalar(
      Math.max(1, 1.03 / wide, Math.min(1.41, 720 / innerHeight)),
    );
  } else if (instrument && i === 6) {
    position = V(-7.9 + 7 * layer, -1.35, 7.63);
    offset = V(-4.5, 6.9, 14.3).multiplyScalar(
      Math.max(
        1,
        (1.02 * innerHeight) / innerWidth,
        Math.min(1.3, 720 / innerHeight),
      ),
    );
  } else if (instrument && i === 9) {
    position = V(2.65, -2.15, 7.45);
    offset = V(-2.62, 8.17, 15.12).multiplyScalar(
      Math.max(
        1,
        (1.04 * innerHeight) / innerWidth,
        Math.min(1.3, 732 / innerHeight),
      ),
    );
  } else if (instrument && i === 10) {
    position = V(-3.5 + layer * 7, -1.34, 7.94);
    offset = V(-3.55, 4.52, 12.44).multiplyScalar(
      Math.max(
        1,
        (1.1 * innerHeight) / innerWidth,
        Math.min(1.36, 720 / innerHeight),
      ),
    );
  } else if (instrument && i === 5) {
    position = V(-8 + layer * 7, -1.33, 7.54);
    offset = V(-3.28, 1.68, 13.64).multiplyScalar(
      Math.max(
        1,
        (1.04 * innerHeight) / innerWidth,
        Math.min(1.3, 714 / innerHeight),
      ),
    );
  } else if (instrument && i === 7) {
    position = V(-4.7 + layer * 7, chamberBase + 1.37, 0);
    offset = V(-3.25, 9.25, 14.05).multiplyScalar(
      Math.max(1, (0.94 * innerHeight) / innerWidth),
    );
  } else if (instrument && i === 3) {
    ({ position, offset } = normView(layer, innerWidth, innerHeight));
  } else if (instrument) {
    const x = -10.75;
    const wide = innerWidth / innerHeight;
    position = V(x, model.tokens.length > 6 ? 4.74 : 4.02, 0);
    offset =
      wide < 0.8
        ? V(-10, 1.5, 0.9).multiplyScalar(1.15 / wide)
        : V(-9.65, 2.27, 3.48).multiplyScalar(Math.max(1, 0.99 / wide));
  }
  switchesForStage();
  if (scoring)
    ({ position, offset } = rotorView(layer, innerWidth, innerHeight));
  if (elevated) {
    ({
      position,
      offset,
      box: maskRegion,
    } = (matrix ? maskView : headView)(
      model.tokens.length,
      layer,
      innerWidth,
      innerHeight,
    ));
    if (start === null) $("#readout").hidden = true;
  }
  wall.load(projected ? model : null);
  if (entrance) ({ position, offset } = caseView());
  if (dial >= 0) ({ position, offset } = dialPose());
  if (i === 8 && !position) {
    const pose = projected
      ? wall.pose()
      : skylineCamera(innerWidth, innerHeight);
    position = V(...pose.target);
    offset = V(...pose.offset);
  }
  if (!i && model.encoder && !position) {
    ({ position, offset } = twinView(innerWidth, innerHeight));
  }
  if (!i && !position)
    position = V(...overview(innerWidth, innerHeight).target);
  const total = entries.filter((e) => e.stage === i).length;
  $("#browse").textContent = districts[i] + " · " + total + " ↗";
  $("#browse").dataset.short = total + " ↗";
  const [name, x] = stages[i];
  document.body.classList.toggle("detail-view", !!i);
  $("#crumb").textContent = scoring
    ? "Softmax"
    : projected
      ? "Unembedding"
      : i
        ? name
        : model.encoder
          ? "Encoder–decoder"
          : "Decoder stack";
  updateMeta();
  rail.select(i);
  position ??= V(
    x,
    i === 5 ? -2 : i >= 9 ? -3.6 : i === 4 ? 5.43 : i === 8 ? 1 : -0.25,
    i >= 9 ? 4 : i === 5 || i === 6 ? 3.55 : 0,
  );
  offset ??= i
    ? V(...shots[i]).multiplyScalar(innerWidth < 700 ? 1.5 : 1)
    : null;
  if (guided) {
    unguided = { position, offset };
    const shot = tourView(world, model, guided, offset, tour.reading());
    if (shot) ({ position, offset } = shot);
  }
  world.fly(position, offset, instant);
}
const rail = districtRail($("#map"), $("#hud"), stages, entries, navigate);
function toggleMatrix() {
  if (
    bank < 0 ||
    current ||
    tour.active() ||
    start !== null ||
    !$("aside").hidden
  )
    return;
  const h = solo;
  go(4, false, V(-8 + bank * 7, 0.5, 0), null, matrix ? null : "matrix");
  selectHead(h);
  history.pushState(
    null,
    "",
    "#flight/" + (matrix ? "matrix" : "4") + "/" + (bank + 1),
  );
}
$("#maskZoom").onclick = toggleMatrix;
function zoom(f) {
  freeCamera();
  finishRide();
  world.interrupt();
  const t = world.controls.target;
  world.camera.position.sub(t).multiplyScalar(f).add(t);
  world.controls.update();
}
let destinations = null,
  departure;
function dismissMap(restore = true) {
  if (!destinations) return;
  destinations.end();
  destinations = null;
  document.body.classList.remove("mapping");
  $("#crumb").setAttribute("aria-expanded", "false");
  if (restore) {
    const instrument = bridgeView
      ? bridgeView === "cross"
        ? 12
        : 11
      : [1, 2, 3, 4, 5, 6, 7, 9, 10].includes(selected)
        ? selected
        : 0;
    if (scoring) scores.load(model, gateLayer);
    world.gates(
      entrance ? 0 : scoring ? 14 : projected ? 13 : instrument,
      gateLayer,
      false,
      matrix,
    );
    world.expand(bank, false, matrix);
    world.fly(departure.target, departure.offset);
    $("#crumb").focus({ preventScroll: true });
  }
}
function showMap() {
  if (destinations) {
    close();
    return;
  }
  if (current) {
    close();
    go(selected, true);
  }
  panel("Flight map", "");
  const target = world.controls.target.clone();
  departure = { target, offset: world.camera.position.clone().sub(target) };
  document.body.classList.add("mapping");
  $("#crumb").setAttribute("aria-expanded", "true");
  world.gates(0);
  world.expand(-1);
  world.selectEdge();
  destinations = destinationMap({
    stages,
    entries,
    world,
    block: gateLayer,
    current: bridgeView ?? selected,
    dual: !!model.encoder,
    leave: close,
    library: search,
    visit(hash) {
      dismissMap(false);
      if (location.hash !== hash) history.pushState(null, "", hash);
      route();
    },
  });
}
$("#crumb").onclick = showMap;
let guide = null;
function panel(title, html, preserveRide = false, preserveTour = false) {
  guide = null;
  focus.toggle(false);
  scores.review.freeze();
  dismissMap();
  signal = null;
  world.selectChannel();
  world.outline();
  if (!scoring) world.selectEdge(bank, solo);
  if (!preserveRide) finishRide();
  if (!preserveTour) tour.end();
  $("aside").hidden = false;
  $("#heading").textContent = title;
  $("#content").innerHTML = html;
  $("aside").scrollTop = 0;
}
function close() {
  const exitGuide = !!guide;
  guide = null;
  dismissMap();
  signal = null;
  world.highlight(null);
  if (selected === 1 && !current) updateEmbedding(lane, component);
  else if (selected === 3 && !current) norms.choose();
  else world.selectChannel();
  world.outline();
  if (scoring) scores.load(model, gateLayer);
  else world.selectEdge(bank, solo);
  tour.end();
  $("aside").hidden = true;
  if (exitGuide)
    $(start !== null ? "#hold" : "#help").focus({ preventScroll: true });
  if (projected) wall.refresh();
  if (current) {
    current = null;
    world.highlight(null);
    history.replaceState(null, "", "#flight/" + selected);
  }
}
function dismissPanel() {
  if (tour.reading()) tour.back();
  else close();
}
$("#close").onclick = dismissPanel;
$("#home").onclick = () => navigate(0);
$("#sourceNav").onclick = () =>
  showBank(
    bridgeView === "encoder" ? "cross" : "encoder",
    false,
    bridgeView ? gateLayer : 1,
  );
$("#plus").onclick = () => zoom(0.77);
$("#minus").onclick = () => zoom(1.3);
function openGuide() {
  if (guide) return close();
  if (start !== null && pausedAt === null) hold();
  panel("Flight guide", '<div id="guide"></div>', true);
  guide = flightGuide($("#guide"), {
    model,
    block: gateLayer,
    total: entries.length,
    stages,
    held: start !== null,
    back: close,
    visit(id) {
      close();
      if (id === "resume") {
        if (start !== null && pausedAt !== null) hold();
        return;
      }
      if (id === "ride") return beginRide();
      if (id === "tour") {
        $("#route").selectedIndex = 0;
        $("#tour").click();
        return;
      }
      if (id === "atlas") return search();
      if (start !== null) {
        stop();
        clearSample();
        $("#readout").hidden = true;
        $("#phase").textContent = "●  Ready for input";
      }
      const hash = "#flight/" + id;
      if (location.hash !== hash) history.pushState(null, "", hash);
      route();
    },
  });
}
$("#help").onclick = openGuide;
function refreshComparison() {
  const other = tutor.attach(
    decode(activePrompt, {
      ...cfg,
      checkpoint: cfg.checkpoint === "Trained" ? "Initial" : "Trained",
    }),
  );
  compare(panel, model, other, {
    change(name) {
      cfg.checkpoint = name;
      build();
      $("#phase").textContent = name + " weights";
    },
    example(text) {
      prompt.value = text;
      inputBar.settle();
      build();
      $("#phase").textContent = cfg.checkpoint + " weights";
    },
    inspect(rank) {
      inspect(model, panel, 2, model.tokens.length - 1, 0, "Output", rank);
    },
    highlight: world.outline,
  });
}
function showComparison() {
  if (start !== null) stop();
  clearSample();
  $("#readout").hidden = true;
  $("#phase").textContent = cfg.checkpoint + " weights";
  navigate(8);
  build();
  refreshComparison();
}
$("#contrast").onclick = showComparison;
$("#project").onclick = () => {
  if (projected) navigate(8);
  else {
    close();
    go(8, false, null, null, "logits");
    history.pushState(null, "", "#flight/8/logits");
  }
};
$("#settings").onclick = () => {
  panel(
    "Model settings",
    '<button id="compareLink">Compare initial and trained weights ↗</button>' +
      Object.entries(choices)
        .map(
          ([key, values]) =>
            "<label>" +
            (key === "layout"
              ? "KV LAYOUT"
              : key === "precision"
                ? "KV PRECISION"
                : key.toUpperCase()) +
            '<select id="' +
            key +
            '">' +
            values
              .map(
                (v) =>
                  "<option " +
                  (v === cfg[key] ? "selected" : "") +
                  ">" +
                  v +
                  "</option>",
              )
              .join("") +
            "</select></label>",
        )
        .join("") +
      '<label>ATTENTION BEAMS<select id="beamScope"><option>Auto</option><option>All queries</option><option>Last query</option></select></label><label>RENDERING<select id="quality"><option>Auto</option><option>Performance</option><option>Cinematic</option></select></label><div id="sourceForm" hidden><label>Source<input id="sourceText" maxlength="180" aria-label="Source sequence"></label><button id="applySource">Encode source</button><button id="bridge">Cross-attention</button></div><p id="bytes"></p><button id="vault">View KV cache ↗</button><p>Trained uses 76 short sentences. Initial uses the starting weights. Extra projections for encoder, cross-attention, MLA and MoE keep their initial values. Training updates the output matrix separately for each checkpoint in this tab. The last 16 tokens are used. MLA demonstrates low-rank KV projection. MoE uses top-1 routing. Auto shows the last query’s beams above eight tokens. Window masks include the current token. Sink masks also keep the first key in view. The vault retains every key for inspection.</p>',
  );
  $("#compareLink").onclick = showComparison;
  $("#beamScope").value = scope;
  $("#beamScope").onchange = setScope;
  $("#quality").value = quality;
  $("#quality").onchange = (e) => world.quality((quality = e.target.value));
  $("#sourceForm").hidden = !model.encoder;
  $("#sourceText").value = cfg.source;
  $("#applySource").onclick = () => {
    cfg.source = $("#sourceText").value;
    build();
    showBank("encoder");
  };
  $("#bridge").onclick = () => showBank("cross");
  $("#vault").onclick = () => navigate(5);
  memory();
  document
    .querySelectorAll("#content select:not(#quality, #beamScope)")
    .forEach(
      (s) =>
        (s.onchange = () => {
          cfg[s.id] = s.value;
          if (s.id === "architecture") {
            $("#sourceForm").hidden = cfg.architecture === "Decoder";
            stop();
            build();
            go(0);
            history.replaceState(
              null,
              "",
              model.encoder ? "#flight/dual" : "#flight/0",
            );
            return;
          }
          if (start !== null) run();
          else {
            build();
            $("#readout").hidden = true;
            $("#phase").textContent = "●  Ready for input";
          }
        }),
    );
};
$("#loop").onclick = () => {
  $("#loop").setAttribute("aria-pressed", String((loop = !loop)));
};
function run(previous) {
  scores.review.clear();
  if (signal || (!$("aside").hidden && ($("#sampleDetail") || $("#compare"))))
    close();
  clearSample();
  presentFrame = null;
  $("#readout").disabled = false;
  $("#readout").title = "Pause and inspect the active tensor";
  tour.end();
  duration = 8000;
  pausedAt = null;
  build(previous || model);
  $("#readout").hidden = false;
  $("#readout").textContent = model.tokens.join("  ·  ");
  start = performance.now();
  $("#scrub").hidden = false;
  $("#hold").hidden = false;
  $("#hold").textContent = "Ⅱ";
  $("#run").textContent = "Stop";
}
function stop() {
  if (signal || (!$("aside").hidden && ($("#sampleDetail") || $("#compare"))))
    close();
  if (returning) {
    returning = false;
    receipt.elapsed = returnTime;
    receipt.started = performance.now() - returnTime;
    $("#readout").hidden = true;
  }
  presentFrame = null;
  $("#readout").disabled = true;
  $("#readout").title = "";
  finishRide();
  pausedAt = null;
  start = null;
  $("#scrub").hidden = true;
  $("#hold").hidden = true;
  $("#run").innerHTML = '<i data-icon="play"></i>Run';
  icons();
}
$("form").onsubmit = (e) => {
  e.preventDefault();
  if (start === null) run();
  else {
    stop();
    clearSample();
    $("#readout").hidden = true;
    $("#phase").textContent = "Stopped";
  }
};
// Match the selected scalar to the instrument that produced it. The
// 16-value mixture is still grouped by head before the output projection.
function guideSelection(step, t, d) {
  const head =
    step.label.includes("Weighted values") || step.label.includes("Q · ")
      ? Math.floor(d / 4)
      : 0;
  if (bridgeView) {
    const query = bridgeView === "encoder" && !step.source ? 0 : t;
    setLink(query, head, -1);
  } else if (selected === 4) {
    const edge = model.layers[step.layer].rows[t].heads[head];
    world.selectEdge(
      step.layer,
      head,
      t,
      edge.weights.indexOf(Math.max(...edge.weights)),
    );
  } else if (selected === 8) {
    world.outline(
      step.values.length
        ? -1
        : model.ranking.findIndex((r) => r.token === model.vocab[d]),
    );
  } else if ([1, 3, 5, 6, 7].includes(selected)) {
    world.selectChannel(
      t,
      selected === 5 ? head : d,
      selected === 3 ? step.site : -1,
    );
  }
}
const tour = director({
  model: () => model,
  reset() {
    close();
    stop();
    build(undefined, true);
    clearSample();
    $("#phase").textContent = "●  Ready for input";
  },
  openTensor(move, resume) {
    const display = signalView(
      (_, html) => panel("Tour tensor", html, true, true),
      move,
      resume,
      undefined,
      guideSelection,
    );
    $("#resumeSignal").textContent = "▶ Resume tour";
    $("#resumeSignal").focus({ preventScroll: true });
    return display;
  },
  closeTensor() {
    world.selectChannel();
    world.outline();
    $("aside").hidden = true;
    $("#content").replaceChildren();
  },
  fly(step) {
    guided = step;
    const { stage, block, view, key } = step;
    const layer = (block ?? 1) - 1;
    if (view === "encoder" || view === "cross") {
      selectedLink = null;
      showBank(view, false, layer, true);
      setLink(view === "encoder" ? 0 : -1, 0, key);
    } else {
      if (view === "source") {
        const portrait = innerWidth / innerHeight < 0.76;
        go(0, false, V(-1, 3, -11), portrait ? V(-43, 29, 4) : V(-21, 23, 26));
        $("#crumb").textContent = "Encoder";
      } else go(stage, false, block ? V(-9.6 + 7 * layer, 1, 0) : null);
      if (stage === 4) {
        selectHead(0);
        world.selectEdge(layer, 0, model.tokens.length - 1, key);
      }
      history.replaceState(
        null,
        "",
        "#flight/" +
          (view === "source" ? "dual" : stage) +
          (block ? "/" + block : ""),
      );
    }
    $("#meta").textContent =
      (view === "source" || view === "encoder" ? "Encoder / " : "Decoder / ") +
      (block ? "Block " + block + " / " : "") +
      (view === "cross"
        ? "Cross-attention"
        : view === "encoder"
          ? "Self-attention"
          : view === "source"
            ? "Input"
            : stages[stage][0]);
    guided = null;
  },
  release() {
    if (unguided && !manualView) world.fly(unguided.position, unguided.offset);
    unguided = null;
    updateMeta();
  },
  complete() {
    emit();
  },
});
function stepStage(delta) {
  if (signal || (start !== null && !returning)) {
    stepSignal(delta);
    return;
  }
  if (current && $(".neighbors")) {
    const options = $(".neighbors").querySelectorAll("a");
    // Synchronous routing keeps successive bumper or bracket inputs in step,
    // even if the browser has not dispatched a hashchange event yet.
    history.pushState(null, "", options[delta < 0 ? 0 : 1].hash);
    route();
    return;
  }
  if (tour.active()) tour.step(delta);
  else navigate((selected + delta + stages.length) % stages.length);
}
function jump(x, z, lane) {
  close();
  const block = Math.min(2, Math.max(0, Math.floor((x + 10) / 7)));
  if (model.encoder && lane) {
    showBank(lane, false, block);
    return;
  }
  const stage =
    x < -11
      ? 1
      : x < -10
        ? 2
        : x > 11
          ? 8
          : x + 9.6 - 7 * block < 3.4
            ? z > 3
              ? 5
              : 4
            : 7;
  go(stage, false, V(x, stage === 5 ? -1.8 : 0.3, z), V(-4, 5, 11));
  history.pushState(null, "", "#flight/" + stage + "/" + (block + 1));
}
const move = navigation(world, {
  home: () => navigate(0),
  inspect: () => $("#inspect").click(),
  close: () => (focus.active() ? focus.toggle(false) : dismissPanel()),
  focus: () => focus.toggle(),
  tour: () => $("#tour").click(),
  step: stepStage,
  map: showMap,
  board: () => destinations ?? guide,
  tile: (dx, dy, cycle) => {
    if (
      cycle &&
      !selected &&
      !bridgeView &&
      !current &&
      !tour.active() &&
      start === null
    )
      return openGuide();
    if (cycle && bank >= 0) return toggleMatrix();
    if (cycle && selected !== 3) return;
    if (scoring) scores.step(dx, dy);
    else if (projected) wall.step(dx, dy);
    else if (selected === 3 && !current && !tour.active() && start === null)
      norms.step(dx, dy, cycle);
    else if (selected === 2 && !current && !tour.active() && start === null) {
      const n = model.tokens.length;
      if (dx) chooseDial(dial < 0 ? (dx > 0 ? 0 : n - 1) : (dial + dx + n) % n);
      else if (dy) chooseDial(dial < 0 ? n - 1 : -1);
    } else if (selected === 1 && !current && !tour.active() && start === null) {
      const t = Math.max(
        0,
        Math.min(model.tokens.length - 1, selectedToken() + dx),
      );
      updateEmbedding(t, (component - dy + 16) % 16);
      if (entrance === "zoom" && dx) {
        freeCamera(false);
        aimCase(false);
      }
    }
  },
  jump,
});
$("#phase").textContent = "●  Ready for input";

window.onresize = () => {
  world.resize();
  $("#tip").hidden = true;
  if (destinations) destinations.view();
  else if (tour.active()) tour.refocus();
  // A fold or keyboard can send its resize event after a hash change.
  // Keep a manual bearing or a tracking shot under its own controller.
  else if (ride.active() || manualView) return;
  else if (current) focusNode(current);
  else if (model.encoder && bridgeView)
    showBank(bridgeView, false, gateLayer, true, false);
  else if (scoring) go(4, false, V(-8 + gateLayer * 7, 0.5, 0), null, "scores");
  else if (bank >= 0) {
    const head = solo;
    go(4, false, V(-8 + bank * 7, 5.43, 0), null, matrix ? "matrix" : null);
    selectHead(head);
  } else if ([3, 5, 6, 7, 10].includes(selected))
    go(selected, false, V(-9.6 + gateLayer * 7, 0, 0));
  else if (projected) go(8, false, null, null, "logits");
  else if (entrance) go(1, false, null, null, entrance);
  else if (dial >= 0) go(2, false, null, null, dial);
  else go(selected);
};
let presented = false,
  submitted = false;
let lastCheck = 0,
  last = null,
  count = 0;
function clearRate() {
  last = null;
  count = 0;
  $("#fps").textContent = "";
}
document.addEventListener("visibilitychange", clearRate);
// Keep the frequently updated HUD out of layout while a pass is moving.
const progressBar = $("#progress div"),
  scrubber = $("#scrub"),
  callouts = $("#labels");
// Three restores the GL state first. Redraw our cached passes before
// lifting the banner and leave manual pause and the current route intact.
let lostAt = null,
  lastVisible = null,
  recoveryFrames = 0,
  restoring = false;
// A context can be available well before the first frame reaches the
// display. Do not consume a token or a narration stop behind the loader.
function keepPose(now) {
  now = Math.max(now, lastVisible);
  const elapsed = now - lastVisible;
  if (start !== null && pausedAt === null)
    start += Math.min(elapsed, Math.max(0, now - start));
  if (receipt && !returning)
    receipt.started += Math.min(elapsed, Math.max(0, now - receipt.started));
  tour.delay(elapsed);
  scores.review.freeze();
  world.delayView(elapsed);
  lastVisible = now;
  return now;
}
const screenCanvas = $("#world");
screenCanvas.addEventListener("webglcontextlost", (event) => {
  event.preventDefault();
  if (lostAt !== null) return;
  lostAt = lastVisible ?? performance.now();
  lastVisible = lostAt;
  world.release();
  $("#boot").firstChild.textContent = "Restoring the 3D view… ";
  $("#boot").hidden = false;
  clearRate();
});
screenCanvas.addEventListener("webglcontextrestored", () => {
  if (lostAt === null) return;
  keepPose(performance.now());
  world.recover();
  restoring = true;
  lostAt = null;
  presented = submitted = false;
});
const markerView = twinMarkers(world.camera, (part) => {
  if (part === "decoder") navigate(4);
  else showBank(part);
});
let displayedFraction = -1,
  shownToken = -1;
function tick(time) {
  if (lostAt !== null) {
    requestAnimationFrame(tick);
    return;
  }
  if (restoring) time = keepPose(time);
  else if (recoveryFrames > 0) {
    // The first few callbacks can still be waiting on queued driver
    // work after the banner disappears. Let the pass advance by at
    // most 100 ms per frame until those submissions have drained.
    time = Math.max(time, lastVisible);
    if (time - lastVisible > 100) keepPose(time - 100);
    recoveryFrames--;
  }
  if (move(time)) {
    freeCamera();
    finishRide();
  }
  let trace = tour.tick(time);
  let p = trace ? (trace.x + 14) / 28 : null,
    encoding = trace?.step.source;
  if (returning) {
    receipt.elapsed = playTime(time);
    if (!loop) stop();
    else if (receipt.elapsed >= returnTime) run(model);
  } else if (receipt) receipt.elapsed = Math.max(0, time - receipt.started);
  if (start !== null) frames();
  const prefill = start === null ? 0 : timeline.prefill;
  const elapsed = playTime(time);
  if (ride.active())
    ride.update(elapsed, duration, prefill, model.encoder?.tokens.length);
  else if (document.body.classList.contains("riding")) finishRide();
  if (start !== null && !returning) {
    trace = timeline.trace(elapsed);
    trace.follow = ride.active();
    showTransport(timeline, trace.step);
    encoding = trace.step.source;
    p = (trace.x + 14) / 28;
    const gateToken =
      trace.step.section === "Normalization" ? focusNorm(trace.step) : -1;
    if (
      gateToken !== shownToken ||
      presentFrame?.step !== trace.step ||
      $("#phase").textContent !== trace.step.label
    ) {
      $("#phase").textContent = trace.step.label;
      $("#readout").toggleAttribute(
        "data-writing",
        trace.step.section === "KV cache",
      );
      shownToken = gateToken;
      $("#readout").toggleAttribute("data-norm", gateToken >= 0);
      $("#readout").textContent =
        gateToken < 0
          ? trace.step.readout
          : gateSummary(model, trace.step, gateToken);
    }
    if (trace.step.section === "KV cache") {
      const text = bankStatus(trace, model);
      if ($("#readout").textContent !== text) $("#readout").textContent = text;
    }
    if (
      scoring &&
      trace.step.transfer === "self" &&
      trace.step.layer === gateLayer
    ) {
      const { head, query } = scores.state();
      const label =
        "H" +
        (head + 1) +
        " · Q" +
        (query + 1) +
        " · " +
        (query < trace.step.skip ? "Cached query" : phaseName(trace.phase));
      if ($("#readout").textContent !== label)
        $("#readout").textContent = label;
    }
    presentFrame = trace;
    if (signal) signal(trace, timeline.steps, model);
    if (trace.done) {
      trace = null;
      emit(time, loop);
      if (ride.active()) {
        finishRide();
        navigate(loop ? 0 : 8);
      }
      if (loop) {
        returning = true;
        p = null;
        start = time;
        presentFrame = null;
        $("#scrub").hidden = true;
        $("#readout").disabled = true;
        $("#readout").title = "";
        $("#readout").textContent =
          "Returning “" + receipt.token + "” to the input";
      } else stop();
    }
  }
  const fraction = returning
    ? 1 - receipt.elapsed / returnTime
    : start !== null
      ? Math.max(0, elapsed / (duration + prefill))
      : p;
  const shown = Math.min(1, Math.max(0, fraction ?? 0));
  if (shown !== displayedFraction) {
    displayedFraction = shown;
    progressBar.style.transform = "scaleX(" + shown + ")";
    if (start !== null) {
      const step = Math.min(999, Math.round(shown * 1000));
      if (
        pausedAt !== null ||
        scrubber.matches(":hover,:focus") ||
        Math.abs(step - scrubber.valueAsNumber) >= 10
      )
        scrubber.value = step;
    }
  }
  scores.review.tick(time, scoring && !tour.active() && start === null);
  focus.status(
    start !== null || tour.active() || scores.review.active(),
    scores.review.active()
      ? scores.review.paused()
      : tour.active()
        ? tour.paused()
        : pausedAt !== null,
    ride.active(),
  );
  world.compose(
    !$("aside").hidden && !current && !tour.reading(),
    time,
    false,
    start !== null &&
      !focus.active() &&
      !ride.active() &&
      !manualView &&
      !destinations &&
      !current,
    !!guide,
    bank >= 0 &&
      !manualView &&
      !destinations &&
      !ride.active() &&
      !tour.active()
      ? model.tokens.length
      : 0,
  );
  const rendered = world.frame(time, p, encoding ? -11 : 0, trace, receipt);
  const wantCallouts =
    !focus.active() &&
    !current &&
    (!receipt || receipt.elapsed > 3700) &&
    !tour.active() &&
    start === null &&
    $("aside").hidden &&
    selected === 0 &&
    !bridgeView;
  markerView(wantCallouts && !!model.encoder && !manualView && !destinations);
  const single = wantCallouts && !model.encoder;
  if (callouts.hidden === single) callouts.hidden = !single;
  if (single) updateLabels();
  if (
    !current &&
    start === null &&
    $("aside").hidden &&
    !tour.active() &&
    time - lastCheck > 125
  ) {
    lastCheck = time;
    const { x, y, z } = world.camera.position;
    const near = entries.find(
      ({ point: [u, v, w] }) =>
        (x - u) ** 2 + (y - v) ** 2 + (z - w) ** 2 < 0.055,
    );
    if (near) location.hash = "node/" + near.id;
  }
  if (!presented && submitted) {
    // Let the browser present the first WebGL frame before clearing the
    // loading status. Cold shader setup is separate from the live counter.
    $("#boot").hidden = true;
    if (!restoring)
      $("#fps").title =
        "First frame · " +
        Math.round(performance.now()) +
        " ms after navigation";
    if (restoring) {
      time = keepPose(performance.now());
      recoveryFrames = 4;
    }
    restoring = false;
    presented = true;
  } else if (!submitted) submitted = true;
  lastVisible = time;
  // A callback timestamp can precede a long shader compile. Measure
  // completed submissions after reveal and omit time in hidden tabs.
  if (!rendered) {
    if (last !== null || $("#fps").textContent !== "Still") {
      clearRate();
      $("#fps").textContent = "Still";
    }
  } else if (presented && !document.hidden) {
    const done = performance.now();
    if (last === null) {
      if ($("#fps").textContent === "Still") $("#fps").textContent = "";
      last = done;
    } else if (done > last) {
      count++;
      if (done - last >= 1200) {
        const rate = (count * 1000) / (done - last);
        $("#fps").textContent = (rate < 1 ? "<1" : Math.round(rate)) + " FPS";
        last = done;
        count = 0;
      }
    }
  }
  requestAnimationFrame(tick);
}

const { open: readEntry, search } = referenceUI(entries, stages, {
  close,
  panel,
  highlight: world.highlight,
});
function focusNode(entry, instant = false) {
  const view = stationCamera(entry, innerWidth, innerHeight);
  world.dock(entry, instant);
  world.fly(V(...view.target), V(...view.offset), instant);
  world.highlight(entry);
}
const switches = {
  "encoder-decoder": ["architecture", "Encoder–decoder"],
  "decoder-only": ["architecture", "Decoder"],
  "cross-attention": ["architecture", "Encoder–decoder"],
  "scaled-dot-product-mha": ["attention", "MHA"],
  gqa: ["attention", "GQA"],
  mqa: ["attention", "MQA"],
  mla: ["attention", "MLA"],
  "sliding-window": ["mask", "Window 4"],
  "attention-sinks": ["mask", "Sink + 2"],
  streamingllm: ["mask", "Sink + 2"],
  rope: ["position", "RoPE"],
  nope: ["position", "None"],
  sinusoidal: ["position", "Sinusoidal"],
  "sinusoidal-position": ["position", "Sinusoidal"],
  rmsnorm: ["norm", "RMSNorm"],
  layernorm: ["norm", "LayerNorm"],
  swiglu: ["mlp", "SwiGLU"],
  fp8: ["precision", "FP8"],
  "grad-clipping": ["training", "Clip 1.0"],
  "label-smoothing": ["training", "Smooth 0.1"],
  "switch-moe": ["mlp", "MoE"],
  pagedattention: ["layout", "Paged"],
};
function openNode(entry, instant = false) {
  world.compose(false, performance.now(), instant);
  current = entry;
  go(entry.stage, instant);
  focusNode(entry, instant);
  const { raw } = entry;
  readEntry(entry);
  const shareNode = document.createElement("button");
  shareNode.type = "button";
  shareNode.className = "shareNode";
  shareNode.textContent = "Share view";
  shareNode.onclick = shared.open;
  $("#nodeActions").append(shareNode);
  const variant = switches[raw.slug || raw.id];
  if (variant) {
    const [setting, value] = variant;
    const tryIt = document.createElement("button");
    tryIt.className = "primary try";
    tryIt.textContent = "Try " + value;
    tryIt.onclick = () => {
      if (setting === "training") {
        navigate(9);
        adjustLesson({ method: value });
        return;
      }
      cfg[setting] = value;
      build();
      if (setting === "architecture" && raw.id === "cross-attention")
        showBank("cross");
      else {
        const target =
          setting === "mask"
            ? "#flight/4/" + (entry.bank + 1)
            : componentLink(entry);
        history.pushState(null, "", target);
        route();
      }
      $("#phase").textContent = value + " active";
    };
    $("#nodeActions").append(tryIt);
  }
}
function navigate(i) {
  close();
  go(i);
  const next = "#flight/" + (!i && model.encoder ? "dual" : i);
  if (location.hash !== next) history.pushState(null, "", next);
}
function setLink(query, h, k) {
  const cross = bridgeView === "cross";
  const edge = link(model, cross, gateLayer, query, h, k);
  selectedLink = edge;
  world.selectSource(edge.q, edge.h, edge.k);
  if ($("#sourceLane")) {
    $("#sourceLane").selectedIndex = edge.q;
    $("#sourceHead").selectedIndex = edge.h;
    $("#sourceLayer").selectedIndex = gateLayer;
    $("#sourceKey").selectedIndex = edge.k;
  }
}
function bridgeControls(bar) {
  bar.replaceChildren();
  const cross = bridgeView === "cross";
  function field(id, title, options) {
    const control = document.createElement("select");
    control.id = id;
    control.setAttribute("aria-label", title);
    options.forEach((x) => control.add(new Option(x)));
    bar.append(control);
    return control;
  }
  const layer = field("sourceLayer", "Attention block", [
    "Block 1",
    "Block 2",
    "Block 3",
  ]);
  const head = field("sourceHead", "Attention head", ["H1", "H2", "H3", "H4"]);
  const tags = (pre) => (word, i) => pre + (i + 1) + " · " + word;
  const query = field(
    "sourceLane",
    cross ? "Target query" : "Source query",
    (cross ? model : model.encoder).tokens.map(tags("Q")),
  );
  const key = field(
    "sourceKey",
    "Source key",
    model.encoder.tokens.map(tags("K")),
  );
  layer.onchange = () => showBank(bridgeView, false, layer.selectedIndex);
  head.onchange = query.onchange = () =>
    setLink(query.selectedIndex, head.selectedIndex, -1);
  key.onchange = () =>
    setLink(query.selectedIndex, head.selectedIndex, key.selectedIndex);
  setLink(selectedLink?.q ?? -1, selectedLink?.h ?? 0, selectedLink?.k ?? -1);
}
function showBank(
  which,
  instant = false,
  l = 1,
  keepPanel = false,
  write = true,
) {
  if (!keepPanel) close();
  if (bridgeView !== which) selectedLink = null;
  const source = which === "encoder";
  const narrow = innerWidth / innerHeight < 0.76;
  const factor = Math.max(
    1,
    (1.219 * innerHeight) / innerWidth,
    Math.min(1.36, 720 / innerHeight),
  );
  go(
    source ? 0 : 4,
    instant,
    V(
      -7.94 + 7 * l,
      narrow ? 11.97 : innerHeight < 410 ? 9.48 : 10.05,
      source ? -11 : -5.77,
    ),
    (narrow ? V(-11.7, 1.68, 1.48) : V(-12.99, 2.5, 3.28)).multiplyScalar(
      factor,
    ),
    which,
  );
  document.body.classList.add("detail-view");
  $("#crumb").textContent = source ? "Encoder" : "Cross-attention";
  if (write) history.replaceState(null, "", "#flight/" + which + "/" + (l + 1));
}
const shared = createSharing(() => {
  const offset = world.camera.position.clone().sub(world.controls.target);
  return {
    title: current?.raw.name ?? $("#crumb").textContent,
    cfg: { ...cfg },
    scope,
    scale: $("#heightScale").value,
    record: current?.id,
    stage: selected,
    entrance,
    projected,
    ...(projected ? wall.link() : {}),
    layer: gateLayer,
    bridge: bridgeView,
    head: selectedLink?.h ?? solo,
    query: selected === 2 ? dial : (selectedLink?.q ?? lane),
    key: selectedLink?.k,
    scoring,
    matrix,
    ...(scoring ? scores.state() : {}),
    component,
    ...(selected === 3 ? norms.link() : {}),
    text: prompt.value,
    angle: [...world.controls.target.toArray(), ...offset.toArray()],
  };
});
function route(instant = false) {
  guide = null;
  const hash = location.hash;
  const view = decodeView(hash);
  const [path, id, block] = hash.slice(1).split("?")[0].split("/");
  if ($("#snapshot").open) shared.close();
  dismissMap(false);
  if (signal) close();
  tour.end();
  current = null;
  world.highlight(null);
  $("aside").hidden = true;
  if (view) {
    if (start !== null) stop();
    bridgeView = selectedLink = null;
    clearSample();
    $("#readout").hidden = true;
    $("#phase").textContent = "●  Ready for input";
    $("#temperature").value = view.cfg.temperature;
    $("#heightScale").value = view.scale;
    Object.assign(cfg, view.cfg);
    scope = view.scope;
    if (view.text !== null) {
      prompt.value = view.text;
      inputBar.settle();
    }
    // A bookmarked scale can change independently of the model options.
    if (model && model.heightScale !== view.scale) model = null;
    build(undefined, true);
  } else if (!model) build();
  if (path === "flight" && id === "3") norms.reset();
  arrive(path, id, block, !!view || instant, !!view);
  if (!view) return;
  if (!current) {
    if (bridgeView) setLink(view.query, Math.max(0, view.head), view.key);
    else if (scoring) scores.load(model, gateLayer, view);
    else if (projected) wall.remember(view);
    else if (selected === 4) selectHead(view.head);
    else if (selected === 3)
      norms.choose(view.query, view.component, view.site);
    else if (
      selected === 2 &&
      dial >= 0 &&
      view.query >= 0 &&
      view.query !== dial
    ) {
      dial = Math.min(view.query, model.tokens.length - 1);
      aimDial(true);
      switchesForStage();
    } else if (selected === 1) {
      updateEmbedding(view.query, view.component);
      if (entrance === "zoom") aimCase(true);
    }
  }
  if (view.angle) {
    const [a, b, c, x, y, z] = view.angle;
    world.fly(V(a, b, c), V(x, y, z), true);
    freeCamera();
  }
}
function arrive(path, id, block, instant, preserve) {
  if (path === "flight" && id === "1" && ["tokens", "zoom"].includes(block))
    return go(1, instant, null, null, block);
  if (path === "flight" && id === "2" && block === "dial")
    return go(2, instant, null, null, model.tokens.length - 1);
  if (path === "flight" && (id === "scores" || id === "matrix")) {
    const l = [1, 2, 3].includes(+block) ? +block - 1 : 0;
    return go(4, instant, V(-8 + l * 7, 0.5, 0), null, id);
  }
  if (path === "flight" && id === "8" && block === "logits")
    return go(8, instant, null, null, "logits");

  if (path === "flight" && ["encoder", "cross", "dual"].includes(id)) {
    if (!model.encoder) {
      cfg.architecture = "Encoder–decoder";
      build();
    }
    if (id === "dual") go(0, instant);
    else
      showBank(
        id,
        instant,
        [1, 2, 3].includes(+block) ? +block - 1 : 1,
        false,
        !preserve,
      );
    return;
  }
  const entry = path === "node" && entries.find((x) => x.id === id);
  if (entry) openNode(entry, instant);
  else if (
    path === "flight" &&
    [3, 4, 5, 6, 7, 10].includes(+id) &&
    [1, 2, 3].includes(+block)
  ) {
    const x =
      { 3: -9.6, 4: -8, 5: -8, 6: -7.6, 7: -4.7, 10: -3.5 }[+id] +
      7 * (block - 1);
    go(+id, instant, V(x, +id === 5 ? -2 : 0.5, +id === 5 ? 3.6 : 0));
  } else go(path === "flight" && stages[+id] ? +id : 0, instant);
}
window.onhashchange = () => route();
$("#search").hidden = false;
$("#search").onclick = () => search();
$("#browse").onclick = () => search(selected);
let down, tap, pressedPacket;
let multitouch = false;
const pointers = new Set();
const canvas = $("#world");
const showHint = hints($("#tip"), world.camera);
canvas.addEventListener("pointerdown", (e) => {
  tap = null;
  pointers.add(e.pointerId);
  multitouch = pointers.size > 1;
  down = [e.clientX, e.clientY];
  if (multitouch || e.button !== 0) {
    if (multitouch) freeCamera();
    if (ride.active()) finishRide();
    pressedPacket = null;
    return;
  }
  const hit = start !== null && world.pick(e.clientX, e.clientY);
  pressedPacket = hit?.packet ? hit : null;
});
canvas.addEventListener(
  "wheel",
  () => {
    freeCamera();
    if (ride.active()) finishRide();
  },
  { passive: true },
);
canvas.addEventListener("pointercancel", (e) => {
  pointers.delete(e.pointerId);
  pressedPacket = null;
});
canvas.addEventListener("pointerup", (e) => {
  pointers.delete(e.pointerId);
  if (multitouch || e.button !== 0) return;
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
  tap = { x: e.clientX, y: e.clientY };
});
// Touch browsers dispatch a click after pointerup. Open the inspector
// on that click so it cannot hit a new control under the same finger.
canvas.addEventListener("click", () => {
  if (!tap) return;
  const { x, y } = tap;
  tap = null;
  const hit =
      pressedPacket && timeline?.steps.includes(pressedPacket.packet.step)
        ? pressedPacket
        : world.pick(x, y),
    entry = entries[hit?.entry];
  $("#tip").hidden = true;
  pressedPacket = null;
  if (hit?.maskSwitch) {
    close();
    const mode = $("#deck-mask");
    mode.value = cfg.mask === "Causal" ? "Window 4" : "Causal";
    mode.dispatchEvent(new Event("change"));
    return;
  }
  if (hit?.receipt) {
    showSample();
    return;
  }
  if (hit?.packet) {
    inspectSignal(hit.token, hit.packet);
    return;
  }
  if (hit && !entry) {
    close();
    if (scoring && hit.section === "Attention")
      return scoreInspect(hit.l, hit.head, hit.token, hit.key);
    if (hit.section === "Training") adjustLesson({ target: hit.key });
    if (["Encoder", "Cross-attention"].includes(hit.section) && !bridgeView)
      showBank(hit.section === "Encoder" ? "encoder" : "cross", false, hit.l);
    inspect(
      model,
      panel,
      hit.l,
      Math.min(model.tokens.length - 1, hit.token),
      hit.head,
      hit.caption === "KV cache" ? "KV cache" : hit.section,
      hit.section === "Output"
        ? hit.key?.rank != null
          ? hit.key
          : hit.rank
        : hit.key,
    );
    return;
  }
  if (entry) {
    if (location.hash === "#node/" + entry.id) openNode(entry);
    else location.hash = "node/" + entry.id;
  }
});
canvas.addEventListener("pointermove", (e) => {
  if (
    pointers.has(e.pointerId) &&
    down &&
    Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6
  ) {
    freeCamera();
    down = null;
    pressedPacket = null;
    if (ride.active()) finishRide();
  }
  const hit = !e.buttons && world.pick(e.clientX, e.clientY),
    entry = entries[hit?.entry];
  world.highlight(entry || current);
  if ($("aside").hidden) {
    if (projected && (hit?.rank ?? -1) < 0) wall.highlight();
    else world.outline(hit?.rank, hit?.key?.channel);
  }
  canvas.style.cursor = hit ? "pointer" : "";
  if (hit) {
    const caption =
      hit.receipt || hit.maskSwitch
        ? hit.caption
        : hit.section === "Output"
          ? hit.caption + " · logit " + model.ranking[hit.rank].logit.toFixed(3)
          : hit.packet
            ? hit.caption + " · Freeze"
            : entry
              ? entry.raw.name
              : hit.section === "Residual" && hit.caption
                ? hit.caption + " · B" + (hit.l + 1)
                : (hit.caption || hit.section) +
                  " · Inspect " +
                  (hit.section === "Input" || hit.section === "Position"
                    ? "token " + (hit.token + 1)
                    : "block " + (hit.l + 1));
    showHint(
      e,
      caption,
      hit.section === "Output" && selected === 8,
      matrix ? maskRegion : hit.box,
      matrix || hit.dial,
    );
  } else showHint(e, null);
});
canvas.onpointerleave = () => {
  if ($("aside").hidden) projected ? wall.highlight() : world.outline();
  $("#tip").hidden = true;
  world.highlight(current);
};
window.addEventListener("keydown", (e) => {
  if ($("#snapshot").open || focus.key(e)) return;
  if (
    e.key === "?" &&
    !e.target.matches("input,select,textarea") &&
    !e.altKey &&
    !e.metaKey &&
    !e.ctrlKey
  ) {
    e.preventDefault();
    if (!e.repeat) openGuide();
    return;
  }
  if (guide && e.key === "Escape") return close();
  if (
    scoring &&
    start === null &&
    !tour.active() &&
    $("aside").hidden &&
    !e.target.matches("input,select,textarea") &&
    !e.ctrlKey &&
    !e.altKey &&
    !e.metaKey &&
    (e.key.toLowerCase() === "p" ||
      (e.key === " " &&
        scores.review.active() &&
        !e.target.matches("button,a")))
  ) {
    if (!e.repeat) scores.review.toggle();
    e.preventDefault();
    return;
  }
  if (
    e.key.toLowerCase() === "z" &&
    (projected ||
      (([1, 2, 3].includes(selected) || bank >= 0) &&
        !current &&
        start === null)) &&
    !tour.active() &&
    $("aside").hidden &&
    !e.target.matches("input,select,textarea") &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey
  ) {
    if (!e.repeat) {
      if (projected) $("#focusTerm").click();
      else if (bank >= 0) toggleMatrix();
      else if (selected === 3) norms.step(0, 0, true);
      else if (selected === 2)
        chooseDial(dial < 0 ? model.tokens.length - 1 : -1);
      else pickCase(entrance === "zoom" ? "tokens" : "zoom");
    }
    return;
  }
  if (e.key === "Escape") {
    if (tour.reading()) {
      tour.back();
      return;
    }
    if (signal) {
      close();
      return;
    }
    if (ride.active()) {
      finishRide();
      go(0);
    }
    close();
    return;
  }
  if (e.target.matches("input,select,textarea")) return;
  if (
    e.key.toLowerCase() === "r" &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    !e.repeat
  )
    beginRide();
  if (e.key === " " && tour.active() && !e.target.matches("button,a")) {
    e.preventDefault();
    tour.pause();
  }
  if (e.key === " " && start !== null && !e.target.matches("button,a")) {
    e.preventDefault();
    hold();
  }
  if (e.key === "/") {
    e.preventDefault();
    search();
  }
});

$("#inspect").onclick = () => {
  if (tour.active()) return tour.inspect();
  close();
  if (scoring) {
    const { head, query, key } = scores.state();
    return scoreInspect(gateLayer, head, query, key);
  }
  if (bridgeView && selectedLink) {
    const { cross, q, k, h } = selectedLink;
    inspect(
      model,
      panel,
      gateLayer,
      cross ? q : model.tokens.length - 1,
      h,
      cross ? "Cross-attention" : "Encoder",
      { query: q, key: k },
    );
    return;
  }
  inspect(
    model,
    panel,
    [3, 5, 6, 7, 10].includes(selected)
      ? gateLayer
      : bank >= 0
        ? bank
        : Math.max(
            0,
            Math.min(2, Math.floor((world.controls.target.x + 10) / 7)),
          ),
    selected === 1
      ? selectedToken()
      : selected === 3
        ? norms.inspect().row
        : dial >= 0
          ? dial
          : model.tokens.length - 1,
    Math.max(0, solo),
    selected === 1
      ? "Input"
      : selected === 5
        ? "KV cache"
        : !selected
          ? "Attention"
          : stages[selected][0],
    selected === 1
      ? component
      : selected === 3
        ? norms.inspect().key
        : projected
          ? wall.selected()
          : -1,
  );
};

// Keep the overview callouts above the machine. Fade all of them away
// during a close pass or an orbit into the reverse side.
const landmarks = [
  [1, "Tokens", -13.21, 2.5, -1.5],
  [4, "Attention", -8, 6, -3.4],
  [7, "Feed-forward", 2.25, 5.3, -2.3],
  [8, "Logits", 13, 5.9, -2.6],
].map(([stage, label, x, y, z]) => {
  const b = document.createElement("button");
  b.textContent = label;
  b.style.setProperty("--tone", stages[stage][2]);
  b.onclick = () => navigate(stage);
  $("#labels").append(b);
  return { b, anchor: V(x, y, z) };
});
// Project a sparse silhouette of the highest surfaces. The soft margin
// prevents label jumps as a rack or a gate moves under an anchor.
const profile = entries.filter((e) => e.point[1] > 1).map((e) => V(...e.point));
for (let x = -10.75; x < 12; x += 0.6) profile.push(V(x, 3.24, -3.6));
for (let x = 12; x <= 16; x += 0.5) profile.push(V(x, 4.98, -2.46));
let lastPose = "";
function updateLabels() {
  if (innerWidth < 940 || innerHeight < 660 || selected || tour.active())
    return;
  const p = world.camera.position,
    pose = p
      .toArray()
      .concat(world.controls.target.toArray(), innerWidth, innerHeight)
      .join("/");
  if (lastPose === pose) return;
  lastPose = pose;
  let previous = 0;
  const obstacles = ["#map", "#hud", "#camera", "#mini"].map((q) =>
    $(q).getBoundingClientRect(),
  );
  const projected = profile.map((v) => v.clone().project(world.camera));
  for (const { b, anchor } of landmarks) {
    const a = anchor.clone().project(world.camera);
    const anchorX = (1 + a.x) * innerWidth * 0.5;
    let y = (1 - a.y) * innerHeight * 0.5;
    for (const top of projected) {
      const distance = Math.abs(anchorX - (1 + top.x) * innerWidth * 0.5);
      const margin = Math.max(0, distance - 72);
      y = Math.min(
        y,
        (1 - top.y) * innerHeight * 0.5 + 4 + 0.043 * margin * margin,
      );
    }
    let x = anchorX;
    for (const r of obstacles) {
      if (
        r.right > x - 76 &&
        r.left < x + 76 &&
        r.top < y - 22 &&
        r.bottom > y - 63 &&
        r.right + 76 - x < 64
      )
        x = r.right + 76;
    }
    b.style.setProperty("--shift", anchorX - x + "px");
    b.hidden =
      obstacles.some(
        (r) =>
          r.right > x - 76 &&
          r.left < x + 76 &&
          r.top < y - 22 &&
          r.bottom > y - 63,
      ) ||
      x < previous + 128 ||
      x < 188 ||
      x > innerWidth - 115 ||
      y < 146 ||
      y > innerHeight * 0.62 ||
      p.y < 6 ||
      p.z < 16 ||
      p.x > 1 ||
      world.controls.target.length() > 6;
    if (!b.hidden) {
      b.style.transform =
        "translate3d(" +
        Math.round(x - 58) +
        "px," +
        Math.round(y - 57) +
        "px,0)";
      previous = x;
    }
  }
}

// Resolve the initial deep link after the station and control tables exist.
route(true);
$("#boot").firstChild.textContent =
  "Rendering " + entries.length + " stations… ";
requestAnimationFrame(tick);

function freezeAt(elapsed) {
  start = pausedAt - elapsed / speed;
  // The moving thumb is normally updated in 1% steps. Pause must publish
  // the exact displayed pose synchronously, even before a context loss.
  frames();
  presentFrame = timeline.trace(elapsed);
  showTransport(timeline, presentFrame.step);
  const { prefill } = timeline;
  scrubber.value = Math.min(
    999,
    Math.round((1000 * elapsed) / (duration + prefill)),
  );
}
function hold() {
  const now = performance.now();
  if (pausedAt === null) {
    pausedAt = now;
    if (returning) start = pausedAt - receipt.elapsed / speed;
    else freezeAt(presentFrame?.elapsed ?? 0);
    $("#hold").textContent = "▶";
  } else {
    if (signal || (!$("aside").hidden && ($("#sampleDetail") || $("#compare"))))
      close();
    start += now - pausedAt;
    pausedAt = null;
    $("#hold").textContent = "Ⅱ";
  }
}
$("#hold").onclick = hold;
$("#scrub").oninput = (e) => {
  if (start === null || returning) return;
  const next = e.target.valueAsNumber;
  if (pausedAt === null) hold();
  frames();
  const { prefill } = timeline;
  freezeAt(((duration + prefill) * next) / 1000);
};
