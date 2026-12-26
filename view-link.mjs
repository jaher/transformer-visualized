import { masks } from "./masks.mjs";
// Text is optional and stays in the fragment. Never serialize the complete
// model, which also contains the prompt, source and local training records.
export const choices = {
  checkpoint: ["Trained", "Initial"],
  architecture: ["Decoder", "Encoder–decoder"],
  attention: ["MHA", "GQA", "MQA", "MLA"],
  position: ["RoPE", "Sinusoidal", "None"],
  norm: ["RMSNorm", "LayerNorm"],
  mlp: ["SwiGLU", "MoE"],
  mask: masks,
  layout: ["Dense", "Paged"],
  precision: ["FP32", "FP8", "INT8", "INT4"],
};
const normSites = ["self", "mlp", "cross"];
const layers = [3, 4, 5, 6, 7, 10];
const beams = ["Auto", "All queries", "Last query"];
function locationFor({
  record,
  stage,
  layer,
  bridge,
  cfg,
  projected,
  scoring,
  matrix,
  entrance,
  query,
}) {
  if (record) return "node/" + record;
  if (stage === 1 && ["tokens", "zoom"].includes(entrance))
    return "flight/1/" + entrance;
  if (stage === 2 && query >= 0) return "flight/2/dial";
  if (matrix && stage === 4) return "flight/matrix/" + (layer + 1);
  if (scoring && stage === 4) return "flight/scores/" + (layer + 1);
  if (projected && stage === 8) return "flight/8/logits";
  if (bridge) return "flight/" + bridge + "/" + (layer + 1);
  if (stage === 0 && cfg.architecture === choices.architecture[1])
    return "flight/dual";
  return "flight/" + stage + (layers.includes(stage) ? "/" + (layer + 1) : "");
}
export function encodeView(state, withText = false, withAngle = false) {
  const {
    stage,
    bridge,
    cfg,
    record,
    head,
    query,
    key,
    component,
    scope,
    scale,
  } = state;
  const params = new URLSearchParams([["view", "1"]]);
  for (const [k, values] of Object.entries(choices))
    if (cfg[k] !== values[0] && values.includes(cfg[k])) params.set(k, cfg[k]);
  if (cfg.temperature !== 1) params.set("temperature", cfg.temperature);
  if (scale === "Linear") params.set("height", "Linear");
  if (scope !== "Auto" && beams.includes(scope)) params.set("beams", scope);
  if (!record) {
    if (state.projected && state.wall) {
      params.set("rank", state.wall.rank + 1);
      params.set("c", state.wall.channel + 1);
      if (state.zoom) params.set("zoom", "1");
    }
    if ((bridge || stage === 4) && head >= 0) params.set("h", head + 1);
    if ((bridge || state.scoring || stage === 1 || stage === 2) && query >= 0)
      params.set("q", query + 1);
    if ((bridge || state.scoring) && key >= 0) params.set("k", key + 1);
    if (stage === 3) {
      if (
        state.site === 1 ||
        (state.site === 2 && cfg.architecture === choices.architecture[1])
      )
        params.set("site", normSites[state.site]);
      if (query >= 0) params.set("q", query + 1);
    }
    if ((stage === 1 || stage === 3) && component >= 0)
      params.set("c", component + 1);
  }
  if (withText) {
    params.set("prompt", state.text);
    if (cfg.architecture === choices.architecture[1])
      params.set("source", cfg.source);
  }
  if (withAngle && state.angle)
    params.set("pose", state.angle.map((v) => Number(v.toFixed(5))).join(","));
  return "#" + locationFor(state) + "?" + params.toString();
}

function camera(value) {
  if (!value || value.length > 115) return null;
  const parts = value.split(",");
  if (parts.length !== 6 || parts.some((v) => !/^[-+]?\d+(\.\d+)?$/.test(v)))
    return null;
  const numbers = parts.map(Number);
  const radius = Math.hypot(...numbers.slice(3));
  if (
    numbers.some((v) => !Number.isFinite(v) || Math.abs(v) > 300) ||
    radius < 0.64998 ||
    radius > 139.001
  )
    return null;
  return numbers;
}
export function decodeView(hash) {
  const limit = hash.indexOf("?");
  if (limit < 0 || hash.length > 16384) return null;
  const params = new URLSearchParams(hash.slice(limit + 1));
  if (params.get("view") !== "1") return null;
  const cfg = {};
  for (const [k, values] of Object.entries(choices)) {
    const v = params.get(k);
    cfg[k] = values.includes(v) ? v : values[0];
  }
  const temp = Number(params.get("temperature"));
  cfg.temperature =
    Number.isFinite(temp) && temp >= 0.25 && temp <= 2.5
      ? Math.round(temp * 20) / 20
      : 1;
  function index(k, max) {
    const id = Number(params.get(k));
    return Number.isInteger(id) && id > 0 && id <= max ? id - 1 : -1;
  }
  const prompt = params.get("prompt");
  const source = params.get("source");
  if (
    source !== null &&
    source.length <= 180 &&
    cfg.architecture === choices.architecture[1]
  )
    cfg.source = source;
  return {
    cfg,
    site:
      params.get("site") === "cross" &&
      cfg.architecture === choices.architecture[0]
        ? 0
        : Math.max(0, normSites.indexOf(params.get("site"))),
    head: index("h", 4),
    query: index("q", 16),
    key: index("k", 16),
    component: Math.max(0, index("c", 16)),
    rank: index("rank", 19),
    zoom: params.get("zoom") === "1",
    scope: beams.includes(params.get("beams")) ? params.get("beams") : "Auto",
    scale: params.get("height") === "Linear" ? "Linear" : "Root",
    angle: camera(params.get("pose")),
    text: prompt !== null && prompt.length <= 1024 ? prompt : null,
  };
}
