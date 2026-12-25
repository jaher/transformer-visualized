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
import { decode, defaults, sample, distribution } from "./decoder.mjs";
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
const entries = await load().catch((error) => {
  $("#boot").firstChild.textContent =
    "Could not load the four data files. Reload or ";
  throw error;
});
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
const ride = tracking(world);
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
  world.gates(0);
  $("#gatebar").hidden = true;
  world.expand();
  world.selectEdge();
  ride.begin();
  document.body.classList.add("riding");
  $("#ride").setAttribute("aria-pressed", "true");
}
$("#ride").onclick = beginRide;
$("#rowScope").onchange = setScope;
for (const key of ["mask", "attention"]) {
  const mode = $("#deck-" + key);
  mode.onchange = () => {
    cfg[key] = mode.value;
    build();
    $("#phase").textContent = mode.value + " active";
  };
}
let model,
  start = null,
  selected = 0,
  loop = false,
  activePrompt = "";
const timeline = [
  [-14, "Embedding"],
  [-11, "Position"],
  ...[0, 1, 2].flatMap((i) =>
    [
      [0, "Norm"],
      [1.5, "Attention"],
      [2.35, "KV cache"],
      [3.2, "Residual"],
      [4.8, "Feed-forward"],
      [6.2, "Residual"],
    ].map(([x, s]) => [x - 9.6 + i * 7, "Block " + (i + 1) + " · " + s]),
  ),
  [12, "Final norm"],
  [13.3, "Logits"],
  [15, "Sampling"],
];
function emit() {
  const next = sample(model);
  prompt.value = (activePrompt ? activePrompt + " " : "") + next;
  prompt.scrollLeft = prompt.scrollWidth;
  const p = model.ranking.find((r) => r.token === next).p;
  $("#phase").textContent =
    "Sampled “" + next + "” · " + (100 * p).toFixed(2) + "%";
  $("#readout").textContent = model.ranking
    .slice(0, 3)
    .map((r) => r.token + " " + (100 * r.p).toFixed(1) + "%")
    .join("   ·   ");
  $("#readout").hidden = false;
}
let pendingPrompt;
prompt.addEventListener("input", () => {
  if (start !== null) stop();
  if (tour.active()) tour.end();
  clearTimeout(pendingPrompt);
  pendingPrompt = setTimeout(() => build(model), 220);
  $("#readout").hidden = true;
  $("#phase").textContent = "●  Ready for input";
});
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
let rescale = 0;
$("#temperature").oninput = (e) => {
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
function build(previous) {
  clearTimeout(pendingPrompt);
  const next = prompt.value.trim();
  if (
    !model ||
    next !== activePrompt ||
    JSON.stringify(cfg) !== JSON.stringify(model.cfg)
  ) {
    activePrompt = next;
    cancelAnimationFrame(rescale);
    rescale = 0;
    const before = model?.tokens.length;
    model = tutor.attach(decode(activePrompt, cfg, previous));
    world.build(model);
    if (bank >= 0 && before !== model.tokens.length && !manualView) {
      const head = solo;
      go(4, false, V(-8 + bank * 7, 0, 0));
      selectHead(head);
    }
  }
  syncScope();
  leaders();
  $("#sourceNav").hidden = !model.encoder;
  memory();
  switchesForStage();
  if (!$("aside").hidden && $("#layer"))
    inspect(
      model,
      panel,
      $("#layer").selectedIndex,
      Math.min(model.tokens.length - 1, $("#token").selectedIndex),
      $("#head").selectedIndex,
      $("#section").value,
      $("#section").value === "Output"
        ? $("#candidate").selectedIndex
        : $("#section").value === "Feed-forward"
          ? {
              index: $("#channel").selectedIndex,
              neuron: $("#neuron").selectedIndex,
            }
          : $("#section").value === "Quantization"
            ? {
                scalar: $("#scalar").selectedIndex - 1,
                bit: Number($("#bits")?.dataset.bit ?? -1),
              }
            : ["Input", "Normalization", "Residual"].includes(
                  $("#section").value,
                )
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
  const count = model.tokens.length;
  const name = stages[selected][0];
  const unit = count === 1 ? " token" : " tokens";
  $("#meta").textContent =
    bank >= 0
      ? "Block " +
        (bank + 1) +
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
world.controls.addEventListener("start", () => {
  manualView = true;
});
let bank = -1,
  solo = -1;
function selectHead(head) {
  solo = head;
  world.selectEdge(bank, head);
  $("#headbar")
    .querySelectorAll("button")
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
      if (l == null) world.selectEdge(bank, solo);
      else {
        if (bank >= 0 && bank !== l) {
          go(4, false, V(-8 + l * 7, 5.43, 0));
          history.replaceState(null, "", "#flight/4/" + (l + 1));
        }
        world.selectEdge(l, h, t, k);
      }
    },
    world.outline,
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
      else world.selectChannel(i, d, n);
    },
    adjustLesson,
  );
}
let gateLayer = 0;
let lane = -1,
  component = 0;
function selectedToken() {
  return model.tokens[lane] ? lane : model.tokens.length - 1;
}
function updateEmbedding(t, d) {
  lane = t < model.tokens.length ? t : -1;
  component = d;
  const token = selectedToken();
  world.selectChannel(token, d);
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
  words.onchange = dimensions.onchange = () =>
    updateEmbedding(words.selectedIndex, dimensions.selectedIndex);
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
        ? "Seeded weights restored"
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
  const choice = choices[selected];
  if (selected === 9 && !current) {
    bar.hidden = false;
    trainingControls(bar, model, adjustLesson);
    return;
  }
  bar.hidden = !choice || !!current;
  if (bar.hidden) return;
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
function go(i, instant = false, position = null, offset = null) {
  finishRide();
  selected = i;
  if (!current) world.dock(null, instant);
  if (i !== 1 && (lane >= 0 || component !== 0)) {
    lane = -1;
    component = 0;
    world.selectChannel();
  }
  manualView = false;
  world.outline();
  $("#prediction").hidden = i !== 8 || !!current;
  const elevated = i === 4 && !current && (position?.z ?? 0) > -4;
  const layer = Math.max(
    0,
    Math.min(2, Math.floor(((position?.x ?? stages[i][1]) + 10) / 7)),
  );
  bank = elevated ? layer : -1;
  $("#headbar").hidden = bank < 0;
  selectHead(-1);
  world.expand(bank, instant);
  gateLayer = layer;
  const instrument = !current && [1, 2, 3, 5, 6, 7, 9, 10].includes(i);
  world.gates(instrument || elevated ? i : 0, layer, instant);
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
    position = V(-4.7 + layer * 7, 4.36, 0);
    offset = V(-3.25, 9.25, 14.05).multiplyScalar(
      Math.max(1, (0.94 * innerHeight) / innerWidth),
    );
  } else if (instrument) {
    const x = i === 2 ? -10.75 : -9.6 + layer * 7;
    const wide = innerWidth / innerHeight;
    position = V(x, i === 3 ? 4.78 : model.tokens.length > 6 ? 4.74 : 4.02, 0);
    offset =
      wide < 0.8
        ? V(-10, 1.5, 0.9).multiplyScalar(1.15 / wide)
        : V(-9.65, 2.27, 3.48).multiplyScalar(Math.max(1, 0.99 / wide));
  }
  switchesForStage();
  if (elevated) {
    const n = model.tokens.length,
      span = (n - 1) * Math.min(0.94, 6 / n);
    const extra = Math.max(0, span - 3.76);
    const zoom = Math.min(1, 0.802 + 0.072 * span) + extra * 0.068;
    position = V(
      -7.97 + 7 * layer,
      4.92 + 0.37 * extra - 0.18 * Math.max(0, 3.76 - span),
      1.12,
    );
    offset = V(-11.9, 3.75, 5.9).multiplyScalar(
      zoom *
        Math.max(
          1,
          ((1.016 + 0.046 * extra) * innerHeight) / (innerWidth - 56),
          Math.min(1.31, 742 / innerHeight),
        ),
    );
    if (innerWidth / innerHeight < 0.76) {
      position = V(
        -7.97 + 7 * layer,
        8.18 + 0.28 * extra - (n === 1 ? 1.42 : 0),
        0.06,
      );
      offset = V(-14.22, 3.84, 4.18).multiplyScalar(
        Math.max(
          1.48,
          1.612 * Math.pow(790 / innerHeight, 0.69),
          (0.717 * innerHeight) / innerWidth,
        ) *
          ((n === 1 ? 0.81 : 0.97) + extra * 0.069),
      );
    }
    if (start === null) $("#readout").hidden = true;
  }
  if (!i && model.encoder && !position) {
    position = V(-1, innerWidth < 700 ? 1.3 : -0.65, -5.2);
    offset =
      innerWidth < 700
        ? V(-69, 41, 4)
        : V(-21, 27, 39).multiplyScalar(
            Math.max(0.9, (1.5 * innerHeight) / innerWidth),
          );
  }
  if (!i && !position)
    position = V(...overview(innerWidth, innerHeight).target);
  $("#browse").textContent =
    districts[i] + " · " + entries.filter((e) => e.stage === i).length + " ↗";
  const [name, x] = stages[i];
  document.body.classList.toggle("detail-view", !!i);
  $("#crumb").textContent = i
    ? name
    : model.encoder
      ? "Encoder–decoder"
      : "Decoder stack";
  updateMeta();
  $("#map")
    .querySelectorAll("button")
    .forEach((b, j) => b.classList.toggle("active", i === j));
  world.fly(
    position ??
      V(
        x,
        i === 5 ? -2 : i >= 9 ? -3.6 : i === 4 ? 5.43 : i === 8 ? 1 : -0.25,
        i >= 9 ? 4 : i === 5 || i === 6 ? 3.55 : 0,
      ),
    offset ??
      (i ? V(...shots[i]).multiplyScalar(innerWidth < 700 ? 1.5 : 1) : null),
    instant,
  );
}
stages.forEach(([name, x, c], i) => {
  const b = document.createElement("button");
  b.style.setProperty("--c", c);
  b.innerHTML = "<span>" + name + "</span>";
  b.title = name;
  b.setAttribute("aria-label", name);
  b.onclick = () => navigate(i);
  $("#map").append(b);
});
function zoom(f) {
  manualView = true;
  finishRide();
  world.interrupt();
  const t = world.controls.target;
  world.camera.position.sub(t).multiplyScalar(f).add(t);
  world.controls.update();
}
function panel(title, html) {
  world.selectChannel();
  world.outline();
  world.selectEdge(bank, solo);
  finishRide();
  tour.end();
  $("aside").hidden = false;
  $("#heading").textContent = title;
  $("#content").innerHTML = html;
  $("aside").scrollTop = 0;
}
function close() {
  world.highlight(null);
  if (selected === 1 && !current) updateEmbedding(lane, component);
  else world.selectChannel();
  world.outline();
  world.selectEdge(bank, solo);
  tour.end();
  $("aside").hidden = true;
  if (current) {
    current = null;
    world.highlight(null);
    history.replaceState(null, "", "#flight/" + selected);
  }
}
$("#close").onclick = close;
$("#home").onclick = () => navigate(0);
$("#sourceNav").onclick = () =>
  showBank(location.hash === "#flight/encoder" ? "cross" : "encoder");
$("#plus").onclick = () => zoom(0.77);
$("#minus").onclick = () => zoom(1.3);
$("#help").onclick = () =>
  panel(
    "Flight controls",
    "Fly through follows a token lane for a full pass. R starts a ride. Pause or drag the timeline to inspect a stage. Drag the scene to take control and orbit. Right-drag or use two fingers to pan. Click a diamond for its full record, or the machinery to inspect tensors.<p>WASD flies. Q and E move down and up. Arrow keys orbit. Brackets switch stages. Home resets. Press / to search, T for a tour, I to inspect or Esc to close.</p><p>Gamepad sticks fly and orbit. Triggers change elevation. Bumpers change stages. A inspects, B closes, Y tours and Start resets.</p> Scroll or pinch to zoom. Select a stage to fly there. Run a prompt to sample a token. The loop button enables autoregression.<p>Seeded demo weights · 16 channels · 16-token context · word and punctuation tokens.</p>",
  );
$("#settings").onclick = () => {
  const choices = {
    architecture: ["Decoder", "Encoder–decoder"],
    attention: ["MHA", "GQA", "MQA", "MLA"],
    position: ["RoPE", "Sinusoidal", "None"],
    norm: ["RMSNorm", "LayerNorm"],
    mlp: ["SwiGLU", "MoE"],
    mask: ["Causal", "Window 4"],
    layout: ["Dense", "Paged"],
    precision: ["FP32", "FP8", "INT8", "INT4"],
  };
  panel(
    "Model settings",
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
      '<label>ATTENTION BEAMS<select id="beamScope"><option>Auto</option><option>All queries</option><option>Last query</option></select></label><label>RENDERING<select id="quality"><option>Auto</option><option>Performance</option><option>Cinematic</option></select></label><div id="sourceForm" hidden><label>Source<input id="sourceText" maxlength="180" aria-label="Source sequence"></label><button id="applySource">Encode source</button><button id="bridge">Cross-attention</button></div><p id="bytes"></p><button id="vault">View KV cache ↗</button><p>Seeded weights. Training updates only the output matrix until reset or reload. The last 16 tokens are used. MLA demonstrates low-rank KV projection. MoE uses top-1 routing. Auto shows the last query’s beams above eight tokens. The mask and inspector keep every query.</p>',
  );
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
    $("#phase").textContent = "Stopped";
  }
};
const tour = director({
  model: () => model,
  reset() {
    close();
    stop();
    build();
    $("#phase").textContent = "●  Ready for input";
  },
  fly(step) {
    const target = V(step.x, step.y, step.z);
    const dist = V(...step.offset).multiplyScalar(innerWidth < 700 ? 1.55 : 1);
    go(step.stage, false, target, dist);
    $("#meta").textContent =
      (step.z < -8 ? "Encoder / " : "Decoder / ") +
      (step.block ? "Block " + step.block + " / " : "") +
      stages[step.stage][0];
    history.replaceState(
      null,
      "",
      "#flight/" + step.stage + (step.block ? "/" + step.block : ""),
    );
  },
  complete() {
    emit();
  },
});
function stepStage(delta) {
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
function jump(x, z) {
  close();
  const block = Math.min(2, Math.max(0, Math.floor((x + 10) / 7)));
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
  close,
  tour: () => $("#tour").click(),
  step: stepStage,
  jump,
});
$("#phase").textContent = "●  Ready for input";

window.onresize = () => {
  world.resize();
  if (tour.active()) tour.refocus();
  else if (current) focusNode(current);
  else if (
    model.encoder &&
    ["#flight/encoder", "#flight/cross"].includes(location.hash)
  )
    showBank(location.hash.split("/")[1]);
  else if (bank >= 0) {
    const head = solo;
    go(4, false, V(-8 + bank * 7, 5.43, 0));
    selectHead(head);
  } else if ([3, 5, 6, 7, 10].includes(selected))
    go(selected, false, V(-9.6 + gateLayer * 7, 0, 0));
  else go(selected);
};
let presented = false,
  submitted = false;
let lastCheck = 0,
  last = performance.now(),
  count = 0;
// Keep the frequently updated HUD out of layout while a pass is moving.
const progressBar = $("#progress div"),
  scrubber = $("#scrub"),
  callouts = $("#labels");
// Three restores the GL state first. Redraw our cached passes before
// lifting the banner and leave manual pause and the current route intact.
let lostAt = null,
  restoring = false;
const screenCanvas = $("#world");
screenCanvas.addEventListener("webglcontextlost", (event) => {
  event.preventDefault();
  if (lostAt !== null) return;
  lostAt = performance.now();
  $("#boot").firstChild.textContent = "Restoring the 3D view… ";
  $("#boot").hidden = false;
  $("#fps").textContent = "";
});
screenCanvas.addEventListener("webglcontextrestored", () => {
  if (lostAt === null) return;
  const now = performance.now(),
    elapsed = now - lostAt;
  if (start !== null && pausedAt === null)
    start += Math.min(elapsed, now - start);
  tour.delay(elapsed);
  world.recover(elapsed);
  restoring = true;
  lostAt = null;
  presented = submitted = false;
});
let displayedFraction = -1;
function tick(time) {
  if (lostAt !== null) {
    requestAnimationFrame(tick);
    return;
  }
  if (move(time)) {
    manualView = true;
    finishRide();
  }
  let p = tour.tick(time),
    encoding = model.encoder && tour.active() && world.controls.target.z < -8;
  const prefill = model.encoder && !model.reuse ? 3200 : 0;
  const elapsed = Math.max(0, (pausedAt ?? time) - start);
  if (ride.active()) ride.update((elapsed - prefill) / duration);
  else if (document.body.classList.contains("riding")) finishRide();
  if (model.encoder && start !== null && elapsed < prefill) {
    encoding = true;
    p = Math.max(0, elapsed / prefill);
    const phase = "Encoder · block " + Math.min(3, 1 + Math.floor(p * 3));
    if ($("#phase").textContent !== phase) {
      $("#phase").textContent = phase;
      $("#readout").textContent = model.encoder.tokens.join(" · ");
    }
  } else if (start !== null) {
    p = Math.max(0, (elapsed - prefill) / duration);
    // Hold the input as the camera moves to the token lanes.
    if (duration > 8000) p = Math.max(0, (p - 0.17) / 0.83);
    const cursor = Math.min((timeline.length - 1) * p, timeline.length - 1);
    const i = Math.floor(cursor),
      [ax, stage] = timeline[i],
      bx = timeline[i + 1]?.[0] ?? ax;
    const sweep = ax + (bx - ax) * (cursor - i);
    p = (sweep + 14) / 28;
    if ($("#phase").textContent !== stage) {
      $("#phase").textContent = stage;
      const l = Math.min(2, Math.max(0, Math.floor((i - 2) / 6)));
      const row = model.layers[l].rows.at(-1);
      $("#readout").textContent =
        model.encoder && stage.includes("Residual") && (i - 2) % 6 === 3
          ? "Cross · " +
            row.cross.heads[0].weights
              .map((v) => (100 * v).toFixed(1) + "%")
              .join(" ")
          : stage === "Final norm"
            ? model.cfg.norm + " · RMS " + model.final.rms.toFixed(4)
            : stage.includes("Attention")
              ? "Head 1 · " +
                row.heads[0].weights
                  .map((v) => (v * 100).toFixed(1) + "%")
                  .join("  ")
              : stage.includes("KV")
                ? model.cfg.precision +
                  " · " +
                  model.layers[l].store.bytes +
                  " B · " +
                  model.reuse +
                  " reused tokens"
                : stage.includes("Feed")
                  ? model.cfg.mlp +
                    " · 16 → 32 → 16" +
                    (row.routing.length > 1
                      ? " · Expert " + (row.expert + 1)
                      : "")
                  : stage.includes("Residual")
                    ? "Channel 1 · " +
                      ((i - 2) % 6 === 3
                        ? row.residual
                        : row.output)[0].toFixed(4)
                    : stage.includes("Norm")
                      ? model.cfg.norm +
                        " · RMS " +
                        model.layers[l].cache.at(-1).pre.rms.toFixed(4)
                      : sweep >= 12
                        ? model.ranking
                            .slice(0, 3)
                            .map(
                              (r) =>
                                r.token + " " + (100 * r.p).toFixed(1) + "%",
                            )
                            .join(" · ")
                        : model.tokens.join("  ·  ");
    }
    if (cursor >= timeline.length - 1) {
      emit();
      if (ride.active()) {
        finishRide();
        navigate(8);
      }
      if (loop) run(model);
      else stop();
    }
  }
  const fraction =
    start !== null ? Math.max(0, elapsed / (duration + prefill)) : p;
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
  world.compose(!$("aside").hidden && !current, time);
  world.frame(time, p, encoding ? -11 : 0);
  const wantCallouts =
    !current &&
    !tour.active() &&
    start === null &&
    $("aside").hidden &&
    selected === 0 &&
    !model.encoder;
  if (callouts.hidden === wantCallouts) callouts.hidden = !wantCallouts;
  if (wantCallouts) updateLabels();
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
    restoring = false;
    presented = true;
    last = time;
    count = 0;
  } else if (!submitted) submitted = true;
  else count++;
  if (presented && time - last > 1200) {
    $("#fps").textContent = Math.round((count * 1000) / (time - last)) + " FPS";
    last = time;
    count = 0;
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
        history.pushState(null, "", componentLink(entry));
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
function showBank(which, instant = false) {
  close();
  const source = which === "encoder";
  go(
    source ? 0 : 4,
    instant,
    source ? V(-0.7, 3, -11) : V(-0.8, 3, -5.2),
    source ? V(-9, 12, 15) : V(-9, 6, 0.4),
  );
  $("#crumb").textContent = source ? "Encoder" : "Cross-attention";
  $("#meta").textContent =
    "Source / " + model.encoder.tokens.length + " tokens · 4 heads";
  history.replaceState(null, "", "#flight/" + which);
}
function route(instant = false) {
  tour.end();
  const [path, id, block] = location.hash.slice(1).split("/");
  current = null;
  world.highlight(null);
  $("aside").hidden = true;
  if (path === "flight" && ["encoder", "cross", "dual"].includes(id)) {
    if (!model.encoder) {
      cfg.architecture = "Encoder–decoder";
      build();
    }
    if (id === "dual") go(0, instant);
    else showBank(id, instant);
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
let down, tap;
let multitouch = false;
const pointers = new Set();
const canvas = $("#world");
canvas.addEventListener("pointerdown", (e) => {
  tap = null;
  pointers.add(e.pointerId);
  multitouch = pointers.size > 1;
  down = [e.clientX, e.clientY];
});
canvas.addEventListener("pointercancel", (e) => pointers.delete(e.pointerId));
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
  const hit = world.pick(x, y),
    entry = entries[hit?.entry];
  $("#tip").hidden = true;
  if (hit && !entry) {
    close();
    if (hit.section === "Training") adjustLesson({ target: hit.key });
    inspect(
      model,
      panel,
      hit.l,
      Math.min(model.tokens.length - 1, hit.token),
      hit.head,
      hit.caption === "KV cache" ? "KV cache" : hit.section,
      hit.section === "Output" ? hit.rank : hit.key,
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
  )
    down = null;
  const hit = !e.buttons && world.pick(e.clientX, e.clientY),
    entry = entries[hit?.entry];
  world.highlight(entry || current);
  if ($("aside").hidden) world.outline(hit?.rank);
  canvas.style.cursor = hit ? "pointer" : "";
  $("#tip").hidden = !hit;
  if (hit) {
    $("#tip").textContent = entry
      ? entry.raw.name
      : (hit.caption || hit.section) +
        " · Inspect " +
        (hit.section === "Input"
          ? "token " + (hit.token + 1)
          : "block " + (hit.l + 1));
    $("#tip").style.left =
      Math.max(4, Math.min(e.clientX + 12, innerWidth - 252)) + "px";
    $("#tip").style.top = Math.max(10, e.clientY - 60) + "px";
  }
});
canvas.onpointerleave = () => {
  if ($("aside").hidden) world.outline();
  $("#tip").hidden = true;
  world.highlight(current);
};
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (ride.active()) {
      finishRide();
      go(0);
    }
    close();
    return;
  }
  if (e.target.matches("input,select")) return;
  if (
    e.key.toLowerCase() === "r" &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    !e.repeat
  )
    beginRide();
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
  close();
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
    selected === 1 ? selectedToken() : model.tokens.length - 1,
    Math.max(0, solo),
    model.encoder && location.hash === "#flight/encoder"
      ? "Encoder"
      : model.encoder && location.hash === "#flight/cross"
        ? "Cross-attention"
        : selected === 1
          ? "Input"
          : selected === 5
            ? "KV cache"
            : !selected
              ? "Attention"
              : stages[selected][0],
    selected === 1 ? component : -1,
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
build();
route(true);
$("#boot").firstChild.textContent =
  "Rendering " + entries.length + " stations… ";
requestAnimationFrame(tick);

function hold() {
  const now = performance.now();
  if (pausedAt === null) {
    pausedAt = now;
    $("#hold").textContent = "▶";
  } else {
    start += now - pausedAt;
    pausedAt = null;
    $("#hold").textContent = "Ⅱ";
  }
}
$("#hold").onclick = hold;
$("#scrub").oninput = (e) => {
  if (start === null) return;
  if (pausedAt === null) hold();
  const prefill = model.encoder && !model.reuse ? 3200 : 0;
  start = pausedAt - ((duration + prefill) * Number(e.target.value)) / 1000;
};
