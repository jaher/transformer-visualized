import { itinerary, snapshot } from "./story.mjs";
export function director({ model, fly, reset, release, complete }) {
  const el = (id) => document.getElementById(id);
  const talk = window.speechSynthesis;
  let plan = [],
    index = 0,
    origin = 0,
    duration = 0,
    held = null,
    voice = false,
    previous;
  function speak() {
    if (!voice || !talk) return;
    talk.cancel();
    const msg = new SpeechSynthesisUtterance(
      plan[index].title + ". " + plan[index].caption,
    );
    msg.lang = "en-US";
    talk.speak(msg);
  }
  function pause() {
    if (!plan.length) return;
    const now = performance.now();
    if (held === null) {
      held = now;
      if (voice) talk.cancel();
    } else {
      origin += now - held;
      held = null;
      speak();
    }
    el("pause").textContent = held === null ? "Pause" : "Play";
  }
  function visit(i) {
    if (i >= plan.length) {
      const sample = plan.at(-1).stage === 8;
      end();
      if (sample) complete();
      return;
    }
    if (voice) talk.cancel();
    index = Math.max(0, i);
    const stop = plan[index];
    el("story").textContent = stop.caption;
    el("storytitle").textContent = stop.title;
    el("counter").textContent =
      index +
      1 +
      " / " +
      plan.length +
      (stop.block ? " · Block " + stop.block : "");
    el("back").disabled = !index;
    el("next").textContent = index === plan.length - 1 ? "Finish" : "Next →";
    duration = Math.max(6800, stop.caption.split(" ").length * 375);
    origin = performance.now();
    if (held !== null) held = origin;
    show(snapshot(stop, 0).step);
    fly(stop);
    if (held === null) speak();
  }
  function end() {
    if (!plan.length) return;
    if (voice) talk?.cancel();
    plan = [];
    previous = null;
    el("narrator").hidden = true;
    el("tour").textContent = "Start tour";
    release();
  }
  function start() {
    reset();
    plan = itinerary(model(), el("route").value);
    held = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? performance.now()
      : null;
    el("pause").textContent = held === null ? "Pause" : "Play";
    el("narrator").hidden = false;
    el("tour").textContent = "End tour";
    visit(0);
  }
  function show(step) {
    if (previous === step) return;
    previous = step;
    const last = step.values.at(-1);
    const row =
      last ||
      (step.label === "Logits" ? model().logits : model().probabilities);
    el("operation").textContent = step.label
      .split(" · ")
      .slice(step.source ? 1 : 0)
      .join(" · ")
      .replace(/^Block \d · /, "");
    el("operation").title = step.label;
    const cells = el("traceValues");
    cells.replaceChildren();
    for (const value of row) {
      const cell = document.createElement("i");
      cell.style.backgroundColor = value < 0 ? "#ff558e" : "#50f9d7";
      cell.style.opacity = 0.26 + 0.74 * Math.abs(Math.tanh(value));
      cell.style.height =
        (0.38 + 0.62 * Math.abs(Math.tanh(value))) * 100 + "%";
      cells.append(cell);
    }
  }
  el("route").onchange = start;
  el("tour").hidden = false;
  el("tour").onclick = () => (plan.length ? end() : start());
  el("back").onclick = () => visit(index - 1);
  el("next").onclick = () => visit(index + 1);
  el("pause").onclick = pause;
  el("voice").hidden = !talk;
  el("voice").onclick = () => {
    voice = !voice;
    el("voice").setAttribute("aria-pressed", voice);
    if (voice) speak();
    else talk.cancel();
  };
  return {
    end,
    pause,
    active: () => plan.length > 0,
    step: (delta) => visit(index + delta),
    refocus: () => fly(plan[index]),
    delay(ms) {
      if (plan.length && held === null) origin += ms;
    },
    tick(time) {
      if (!plan.length) return null;
      if (
        time - origin >= duration &&
        held === null &&
        (!voice || !talk?.speaking)
      )
        visit(index + 1);
      if (!plan.length) return null;
      const phase = Math.max(
        0,
        Math.min(1, ((held ?? time) - origin) / duration),
      );
      const frame = snapshot(plan[index], phase);
      show(frame.step);
      el("stopProgress").style.transform = "scaleX(" + phase + ")";
      return frame;
    },
  };
}
