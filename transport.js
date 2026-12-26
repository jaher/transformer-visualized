// Every band is an interval on the same clock as the moving packets.
// A long approach belongs to the first operation on its deck.
const hue = {
  Input: "#27ecd3",
  Position: "#66caff",
  Normalization: "#689eff",
  Attention: "#24ecdb",
  Encoder: "#589dff",
  "KV cache": "#589dff",
  "Cross-attention": "#fb83ad",
  Residual: "#f3af5f",
  "Feed-forward": "#c895ff",
  Output: "#ffd775",
};
export function transport(rate, step) {
  const el = (id) => document.getElementById(id);
  const previous = el("stepBack"),
    next = el("stepAhead"),
    pace = el("speed"),
    bar = el("scrub");
  for (const control of [pace, bar])
    control.addEventListener("keydown", (e) => {
      if (e.altKey || e.metaKey || e.ctrlKey || !["[", "]"].includes(e.key))
        return;
      e.preventDefault();
      step(e.key === "[" ? -1 : 1);
    });
  const track = el("steps");
  const ns = "http://www.w3.org/2000/svg";
  previous.onclick = () => step(-1);
  next.onclick = () => step(1);
  pace.onchange = () => rate(Number(pace.value));
  let plan, last;
  function draw(timeline) {
    plan = timeline;
    last = null;
    const { steps, startAt, duration, prefill } = plan;
    const scale = 1000 / (duration + prefill);
    track.replaceChildren();
    for (const [i, op] of steps.entries()) {
      const x = startAt(i) * scale;
      const w = startAt(i + 1) * scale - x;
      const block = document.createElementNS(ns, "rect");
      block.setAttribute("x", x);
      block.setAttribute("width", Math.max(1, w - Math.min(3, 0.14 * w)));
      block.setAttribute("height", 7);
      block.setAttribute("rx", 1.8);
      block.setAttribute("fill", hue[op.section] || "#9bfafa");
      track.append(block);
    }
  }
  return function (timeline, operation) {
    if (timeline !== plan) draw(timeline);
    if (last === operation) return;
    const i = plan.steps.indexOf(operation);
    if (i < 0) return;
    if (last)
      track.children[plan.steps.indexOf(last)].classList.remove("selected");
    track.children[i].classList.add("selected");
    last = operation;
    const label = i + 1 + " of " + plan.steps.length + " · " + operation.label;
    bar.title = label;
    bar.setAttribute("aria-valuetext", label);
    previous.disabled = i === 0;
    previous.title = previous.disabled
      ? "Start of pass"
      : plan.steps[i - 1].label + " · [";
    next.disabled = i === plan.steps.length - 1;
    next.title = next.disabled
      ? "End of pass"
      : plan.steps[i + 1].label + " · ]";
  };
}
