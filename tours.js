import { itinerary, snapshot } from "./story.mjs";
export function director({
  model,
  fly,
  reset,
  release,
  complete,
  openTensor,
  closeTensor,
}) {
  const el = (id) => document.getElementById(id);
  const talk =
    typeof SpeechSynthesisUtterance === "function" && window.speechSynthesis;
  let plan = [],
    index = 0,
    origin = 0,
    duration = 0,
    paused = false,
    voice = false,
    previous,
    reader,
    steps,
    elapsed = 0;
  function clearVoice() {
    if (!voice || !talk) return;
    talk.cancel();
    if (talk.paused) talk.resume();
  }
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
    if (reader) return back(true);
    if (!paused) {
      // Freeze the last frame that actually made it to the screen.
      paused = true;
      if (voice && talk.speaking) talk.pause();
    } else {
      origin = now - elapsed;
      paused = false;
      if (voice && talk.paused) talk.resume();
      else speak();
    }
    el("pause").textContent = !paused ? "Pause" : "Play";
  }
  function visit(i) {
    if (i >= plan.length) {
      const sample = plan.at(-1).stage === 8;
      end();
      if (sample) complete();
      return;
    }
    clearVoice();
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
    elapsed = 0;
    show(snapshot(stop, 0).step);
    fly(stop);
    if (!paused) speak();
  }
  function end() {
    if (!plan.length) return;
    clearVoice();
    if (reader) dismiss();
    plan = [];
    steps = null;
    previous = null;
    el("narrator").hidden = true;
    el("tour").textContent = "Start tour";
    release();
  }
  function start() {
    reset();
    plan = itinerary(model(), el("route").value);
    steps = plan.flatMap((stop) => stop.operations);
    paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el("pause").textContent = !paused ? "Pause" : "Play";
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
  function inspect() {
    if (!plan.length) return;
    if (reader) return back(true);
    if (!paused) pause();
    el("narrator").inert = true;
    reader = openTensor(move, () => back(true));
    fly(plan[index]);
    reader(snapshot(plan[index], elapsed / duration), steps, model());
  }
  function move(delta) {
    const op = snapshot(plan[index], elapsed / duration).step;
    const next = steps[steps.indexOf(op) + delta];
    if (!next) return;
    const i = plan.findIndex((s) => s.operations.includes(next));
    if (i !== index) visit(i);
    const rows = plan[index].operations;
    elapsed = ((rows.indexOf(next) + 0.35) * duration) / rows.length;
    const frame = snapshot(plan[index], elapsed / duration);
    show(frame.step);
    reader(frame, steps, model());
  }
  function dismiss() {
    reader = null;
    closeTensor();
    el("narrator").inert = false;
  }
  function back(play = false) {
    if (!reader) return;
    dismiss();
    fly(plan[index]);
    if (play) pause();
    el("pause").focus({ preventScroll: true });
  }
  el("tourActivity").onclick = inspect;
  el("route").onchange = start;
  el("tour").hidden = false;
  el("tour").onclick = () => (plan.length ? end() : start());
  el("back").onclick = () => visit(index - 1);
  el("next").onclick = () => visit(index + 1);
  el("pause").onclick = pause;
  el("voice").hidden = !talk;
  el("voice").onclick = () => {
    if (voice) clearVoice();
    voice = !voice;
    el("voice").setAttribute("aria-pressed", voice);
    if (voice) speak();
  };
  return {
    end,
    pause,
    paused: () => paused,
    active: () => plan.length > 0,
    reading: () => !!reader,
    inspect,
    back,
    step: (delta) => (reader ? move(delta) : visit(index + delta)),
    refocus() {
      fly(plan[index]);
      reader?.highlight?.();
    },
    delay(ms) {
      if (plan.length && !paused) origin += ms;
    },
    tick(time) {
      if (!plan.length) return null;
      if (time - origin >= duration && !paused && (!voice || !talk?.speaking))
        visit(index + 1);
      if (!plan.length) return null;
      if (!paused) elapsed = Math.max(0, Math.min(duration, time - origin));
      const phase = elapsed / duration;
      const frame = snapshot(plan[index], phase);
      show(frame.step);
      const transform = "scaleX(" + phase + ")";
      if (el("stopProgress").style.transform !== transform)
        el("stopProgress").style.transform = transform;
      return frame;
    },
  };
}
