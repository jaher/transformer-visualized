// The replay has its own time base. Reading a single cached row must
// never advance the model, sample a token, or touch the prompt.
import { phaseName } from "./sweep.mjs";
const el = (id) => document.getElementById(id);
const f = (x) =>
  x !== 0 && Math.abs(x) < 0.0001 ? x.toExponential(1) : x.toFixed(4);
function math(row, item, t) {
  if (t < 0.27) return "Σ Q × K = " + f(item.dot);
  if (t < 0.35) return f(item.dot) + " ÷ √4 = " + f(item.raw);
  if (item.mask) return item.mask + " · −∞ → 0%";
  if (t < 0.56) return "exp(" + f(item.shift) + ") = " + f(item.exp);
  if (t < 0.69) return "Sum of exp = " + f(row.sum);
  if (t < 0.87)
    return (
      f(item.exp) +
      " ÷ " +
      f(row.sum) +
      " = " +
      (100 * item.weight).toFixed(2) +
      "%"
    );
  return "Weight × V₁ = " + f(item.contribution[0]);
}
export function rowReview(preview) {
  const button = el("scorePlay"),
    slider = el("scoreStep"),
    caption = el("scoreRead");
  const duration = 9000;
  let row,
    item,
    still,
    origin = null,
    pos = null,
    source,
    line = -1;
  const active = () => pos !== null;
  const paused = () => origin === null;
  function label() {
    const title = !active()
      ? "Play score calculation"
      : paused()
        ? "Resume score calculation"
        : "Pause score calculation";
    button.title = title + " · P";
    button.setAttribute("aria-label", title);
    button.classList.toggle("running", !paused());
    slider.hidden = !active();
  }
  function clear() {
    if (!active()) return;
    origin = pos = null;
    caption.textContent = still;
    caption.title = "exp(score − maximum) ÷ sum = probability";
    slider.value = 0;
    preview(null);
    label();
  }
  function set(model, next, value) {
    if (
      source !== model ||
      row?.layer !== next.layer ||
      row.q !== next.q ||
      row.h !== next.h ||
      item.k !== value.k
    )
      clear();
    row = next;
    item = value;
    source = model;
    still = math(row, item, 0.76);
    caption.textContent = still;
    caption.classList.toggle("blocked", !!item.mask);
    caption.title = "exp(score − maximum) ÷ sum = probability";
    line = -1;
    if (active()) render();
  }
  function render() {
    const phase = pos / duration;
    preview(phase);
    const label = phaseName(phase);
    if (line !== label) {
      line = label;
      caption.title = label;
      caption.textContent = math(row, item, phase);
      slider.setAttribute(
        "aria-valuetext",
        label + " · " + caption.textContent,
      );
    }
    slider.value = Math.round(pos);
  }
  function freeze() {
    if (!paused()) {
      origin = null;
      label();
    }
  }
  function toggle() {
    if (!row) return;
    if (!paused()) return freeze();
    if (!active() || pos >= duration) {
      pos = 0;
      line = -1;
    }
    origin = performance.now() - pos;
    render();
    label();
  }
  button.onclick = () => {
    toggle();
    button.blur();
  };
  slider.oninput = () => {
    origin = null;
    pos = slider.valueAsNumber;
    render();
    label();
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) freeze();
  });
  label();
  return {
    set,
    freeze,
    clear,
    toggle,
    active,
    paused,
    tick(time, allowed) {
      if (!active()) return;
      if (!allowed) return clear();
      if (!paused()) {
        pos = Math.max(0, time - origin);
        if (pos >= duration) return clear();
      }
      render();
    },
  };
}
