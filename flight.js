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
];
const cfg = { ...defaults },
  world = engine($("#world")),
  prompt = $("#prompt");
let model,
  start = null,
  selected = 0,
  loop = false;
function build(previous) {
  model = decode(prompt.value, cfg, previous);
  world.build(model);
  $("#meta").textContent =
    "3 layers · 4 heads · " + model.tokens.length + " tokens";
}
function go(i, instant = false) {
  selected = i;
  const [name, x] = stages[i];
  $("#crumb").textContent = i ? name : "Decoder stack";
  $("#map")
    .querySelectorAll("button")
    .forEach((b, j) => b.classList.toggle("active", i === j));
  world.fly(
    V(x, i === 5 ? -2 : -0.25, 0),
    i
      ? V(-4, i === 5 ? -1 : 4, 8).multiplyScalar(innerWidth < 700 ? 1.5 : 1)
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
  b.onclick = () => go(i);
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
$("#close").onclick = () => ($("aside").hidden = true);
$("#home").onclick = () => go(0);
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
go(0, true);
window.onresize = () => {
  world.resize();
  go(selected);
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
