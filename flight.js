import { inspect } from "./inspector.js";
import { load, districts } from "./stations.mjs";
import { engine, V } from "./engine.js";
import { decode, defaults, sample } from "./decoder.mjs";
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
  ["Overview", -1, "#64f7dc"],
  ["Embedding", -13, "#62efd6"],
  ["Position", -10.8, "#54d6f7"],
  ["Normalization", -9.6, "#66bcff"],
  ["Attention", -8, "#82a0ff"],
  ["KV cache", -8, "#6699ee"],
  ["Residual", -0.9, "#a89bff"],
  ["Feed-forward", 2.2, "#ce91ff"],
  ["Output", 13.5, "#ffc778"],
  ["Training", 7, "#ff94ab"],
  ["Quantization", 10.5, "#ffb986"],
];
const entries = await load();
let current;
const cfg = { ...defaults },
  world = engine($("#world")),
  prompt = $("#prompt");
let model,
  start = null,
  selected = 0,
  loop = false;
world.install(entries, stages);
function build(previous) {
  model = decode(prompt.value, cfg, previous);
  world.build(model);
  if (!$("aside").hidden && $("#layer"))
    inspect(
      model,
      panel,
      $("#layer").selectedIndex,
      Math.min(model.tokens.length - 1, $("#token").selectedIndex),
      $("#head").selectedIndex,
      $("#section").value,
    );
  $("#meta").textContent =
    "3 layers · 4 heads · " +
    model.tokens.length +
    " tokens · " +
    entries.length +
    " entries";
}
function go(i, instant = false) {
  selected = i;
  $("#browse").textContent =
    districts[i] + " · " + entries.filter((e) => e.stage === i).length + " ↗";
  const [name, x] = stages[i];
  $("#crumb").textContent = i ? name : "Decoder stack";
  $("#map")
    .querySelectorAll("button")
    .forEach((b, j) => b.classList.toggle("active", i === j));
  world.fly(
    V(x, i === 5 ? -2 : i >= 9 ? -3.6 : i === 4 ? 1.65 : -0.25, i >= 9 ? 4 : 0),
    i
      ? V(i === 4 ? -2 : -4, i === 5 ? 0.4 : 5, 12).multiplyScalar(
          innerWidth < 700 ? 1.5 : 1,
        )
      : null,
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
  const t = world.controls.target;
  world.camera.position.sub(t).multiplyScalar(f).add(t);
  world.controls.update();
}
function panel(title, html) {
  $("aside").hidden = false;
  $("#heading").textContent = title;
  $("#content").innerHTML = html;
  $("aside").scrollTop = 0;
}
function close() {
  $("aside").hidden = true;
  if (current) {
    current = null;
    world.highlight(null);
    history.replaceState(null, "", "#flight/" + selected);
  }
}
$("#close").onclick = close;
$("#home").onclick = () => navigate(0);
$("#plus").onclick = () => zoom(0.77);
$("#minus").onclick = () => zoom(1.3);
$("#help").onclick = () =>
  panel(
    "Flight controls",
    "Drag to orbit. Right-drag or use two fingers to pan. Scroll or pinch to zoom. Select a stage to fly there. Run a prompt to sample a token. The loop button enables autoregression.<p>Fixed untrained demo weights · 16 channels · 16-token context · word and punctuation tokens.</p>",
  );
$("#settings").onclick = () => {
  const choices = {
    attention: ["MHA", "GQA", "MQA", "MLA"],
    position: ["RoPE", "Sinusoidal", "None"],
    norm: ["RMSNorm", "LayerNorm"],
    mlp: ["SwiGLU", "MoE"],
    mask: ["Causal", "Window 4"],
  };
  panel(
    "Model settings",
    Object.entries(choices)
      .map(
        ([key, values]) =>
          "<label>" +
          key.toUpperCase() +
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
      "Fixed untrained weights. The last 16 tokens are used. MLA demonstrates low-rank KV projection. MoE uses top-1 routing.",
  );
  document.querySelectorAll("select").forEach(
    (s) =>
      (s.onchange = () => {
        cfg[s.id] = s.value;
        build();
      }),
  );
};
$("#loop").onclick = () => {
  $("#loop").setAttribute("aria-pressed", String((loop = !loop)));
};
function run(previous) {
  build(previous);
  start = performance.now();
  $("#run").textContent = "Stop";
}
function stop() {
  start = null;
  $("#run").innerHTML = '<i data-icon="play"></i>Run';
  icons();
}
$("form").onsubmit = (e) => {
  e.preventDefault();
  if (start === null) run();
  else {
    stop();
    $("#phase").textContent = "Paused";
  }
};
$("#phase").textContent = "●  Ready for input";
build();
route(true);
window.onresize = () => {
  world.resize();
  if (current) focusNode(current);
  else go(selected);
};
let last = performance.now(),
  count = 0;
function tick(time) {
  let p = null;
  if (start !== null) {
    p = Math.max(0, (time - start) / 8000);
    $("#phase").textContent =
      p < 0.13
        ? "Embedding"
        : p > 0.91
          ? "Unembedding"
          : "Block " +
            Math.min(3, 1 + Math.floor((p - 0.13) / 0.26)) +
            " · " +
            ((p - 0.13) % 0.26 < 0.14 ? "Attention" : "Feed-forward");
    if (p >= 1) {
      const next = sample(model);
      prompt.value = model.tokens.join(" ") + " " + next;
      $("#phase").textContent = "Sampled “" + next + "”";
      if (loop) run(model);
      else stop();
    }
  }
  $("#progress div").style.width = Math.min(100, p * 100) + "%";
  world.frame(time, p);
  count++;
  if (time - last > 1200) {
    $("#fps").textContent = Math.round((count * 1000) / (time - last)) + " FPS";
    last = time;
    count = 0;
  }
  requestAnimationFrame(tick);
}
$("#boot").hidden = true;
requestAnimationFrame(tick);

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
}
function link(entry) {
  return (
    '<a class="result" style="--c:' +
    stages[entry.stage][2] +
    '" href="#node/' +
    entry.id +
    '">' +
    esc(entry.raw.name) +
    "<small>" +
    districts[entry.stage] +
    " / " +
    entry.raw.family +
    " · " +
    entry.raw.year +
    "</small></a>"
  );
}
function search(stage = -1) {
  panel(
    "Search atlas",
    '<input type="search" id="query" placeholder="Name, formula, family…" aria-label="Search entries"><select id="district" aria-label="District"><option value="-1">All districts</option>' +
      districts
        .map((d, i) => '<option value="' + i + '">' + d + "</option>")
        .join("") +
      '</select><p id="total"></p><div id="matches"></div>',
  );
  const input = $("#query"),
    filter = $("#district");
  filter.value = stage;
  function refresh() {
    const words = input.value.toLowerCase().trim().split(/\s+/);
    const results = entries.filter(
      (x) =>
        (filter.value === "-1" || x.stage === +filter.value) &&
        words.every((w) => x.search.includes(w)),
    );
    $("#matches").innerHTML = results.map(link).join("");
    $("#total").textContent =
      results.length + " of " + entries.length + " entries";
  }
  input.oninput = filter.onchange = refresh;
  refresh();
  input.focus();
  input.onkeydown = (e) => {
    if (e.key === "Enter") $("#matches a")?.click();
  };
}
function focusNode(entry, instant = false) {
  const center = V(...entry.point);
  if (innerWidth > 760) center.x += 0.85;
  else center.y -= 0.77;
  world.fly(center, V(-0.7, 0.68, 4.1), instant);
  world.highlight(entry);
}
function openNode(entry, instant = false) {
  current = entry;
  go(entry.stage, instant);
  focusNode(entry, instant);
  const { raw, stage } = entry;
  const fields = Object.entries(raw).filter(
    ([k, v]) =>
      !["name", "sourceUrl", "sourceLabel", "mechanism", "tagline"].includes(
        k,
      ) &&
      v != null &&
      String(v) !== "",
  );
  panel(
    districts[stage] + " / " + raw.family,
    "<h2>" +
      esc(raw.name) +
      "</h2><p>" +
      esc(raw.mechanism || raw.tagline) +
      '</p><button id="nearby">Browse ' +
      districts[stage] +
      "</button><dl>" +
      fields
        .map(
          ([key, value]) =>
            "<dt>" +
            key.replace(/[A-Z]/g, (m) => " " + m) +
            "</dt><dd>" +
            esc(typeof value === "object" ? JSON.stringify(value) : value) +
            "</dd>",
        )
        .join("") +
      '</dl><a target="_blank" rel="noopener" href="' +
      esc(raw.sourceUrl) +
      '">' +
      esc(raw.sourceLabel) +
      " ↗</a>",
  );
  $("#nearby").onclick = () => search(stage);
}
function navigate(i) {
  close();
  go(i);
  if (location.hash !== "#flight/" + i)
    history.pushState(null, "", "#flight/" + i);
}
function route(instant = false) {
  const [path, id] = location.hash.slice(1).split("/");
  current = null;
  world.highlight(null);
  $("aside").hidden = true;
  const entry = path === "node" && entries.find((x) => x.id === id);
  if (entry) openNode(entry, instant);
  else go(path === "flight" && stages[+id] ? +id : 0, instant);
}
window.onhashchange = () => route();
$("#search").hidden = false;
$("#search").onclick = () => search();
$("#browse").onclick = () => search(selected);
let down;
const canvas = $("#world");
canvas.addEventListener("pointerdown", (e) => (down = [e.clientX, e.clientY]));
canvas.addEventListener("pointerup", (e) => {
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
  const hit = world.pick(e.clientX, e.clientY),
    entry = entries[hit?.entry];
  if (hit && !entry) {
    close();
    inspect(model, panel, hit.l, hit.token, hit.head, hit.section);
    return;
  }
  if (entry) {
    if (location.hash === "#node/" + entry.id) openNode(entry);
    else location.hash = "node/" + entry.id;
  }
});
canvas.addEventListener("pointermove", (e) => {
  const hit = !e.buttons && world.pick(e.clientX, e.clientY),
    entry = entries[hit?.entry];
  world.highlight(entry || current);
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
  $("#tip").hidden = true;
  world.highlight(current);
};
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    close();
    return;
  }
  if (e.target.matches("input,select")) return;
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
    selected === 7 || selected === 6 ? 1 : 0,
    model.tokens.length - 1,
    0,
    selected === 5 || !selected ? "Attention" : stages[selected][0],
  );
};
