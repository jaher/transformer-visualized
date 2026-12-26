// Match the objects on the deck in the same order as the district list.
const symbols = [
  "M2 7 12 2 22 7 12 12ZM2 12 12 17 22 12M2 17 12 22 22 17",
  "M3 5h5v14H3zM11 5h4v14h-4zM18 5h3v14h-3zM5.5 9v4",
  "M2 12C5 12 5 4 8 4S12 20 16 20S19 12 22 12M5 12h1m2 0h1m6 0h1m2 0h1",
  "M3 8h18M3 16h18M6 4v16M12 6v12M18 3v18",
  "M3 19C3 0 12 0 12 19C12 2 21 2 21 19M3 19C4 6 20 6 21 19M2 20h2m7 0h2m7 0h2",
  "M4 6a8 3.4 0 1 0 16 0a8 3.4 0 1 0-16 0v12c0 4.4 16 4.4 16 0V6M4 12c0 4.4 16 4.4 16 0",
  "M2 15h4c4 0 3-9 7-9h7m-4-4 4 4-4 4M6 15h6m5-4v8m-4-4h8",
  "M3 10 9 5M3 14l6 5m6 0 6-5M15 5l6 5M3 10v4M21 10v4M10 3v18m4-18v18",
  "M3 20h18M5 16V9m5 7V4m5 12v-6m5 6v-3",
  "M3 4v16h18M6 6l5 7 4-3 5 6",
  "M2 20h6v-6h6V8h6V3M3 11V5h6",
];

export function districtRail(rail, hud, stages, entries, navigate) {
  const compact = matchMedia("(max-width: 900px), (max-height: 680px)");
  rail.setAttribute("aria-label", "Districts");
  const cue = document.createElement("div");
  cue.id = "districtCue";
  cue.setAttribute("role", "status");
  cue.hidden = true;
  hud.append(cue);
  const counts = stages.map(
    (_, i) => entries.filter((e) => e.stage === i).length,
  );
  const buttons = stages.map(([name, , color], i) => {
    const button = document.createElement("button");
    button.style.setProperty("--c", color);
    button.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
      symbols[i] +
      '"/></svg><span>' +
      name +
      "</span>";
    button.title = name;
    button.setAttribute("aria-label", name);
    button.onclick = () => navigate(i);
    rail.append(button);
    return button;
  });
  let hot = -1,
    held = null,
    suppress = false;
  function show(i) {
    if (i === hot) return;
    buttons[hot]?.classList.remove("proposed");
    hot = i;
    cue.hidden = i < 0;
    if (i < 0) return;
    const [name, , tone] = stages[i];
    buttons[i].classList.add("proposed");
    cue.style.setProperty("--c", tone);
    const count = document.createElement("small");
    count.textContent = counts[i];
    count.setAttribute("aria-label", counts[i] + " entries");
    cue.replaceChildren(name, count);
  }
  function index(e) {
    return buttons.indexOf(e.target.closest("button"));
  }
  function cancel() {
    if (held) suppress = true;
    held = null;
    show(-1);
  }
  function select(i) {
    cancel();
    buttons.forEach((b, k) => {
      b.classList.toggle("active", k === i);
      if (k === i) b.setAttribute("aria-current", "location");
      else b.removeAttribute("aria-current");
    });
  }
  // The cue temporarily occupies the title area, leaving both the scene
  // and the finger's path clear. A slot follows the nearest button centre.
  function drag(e) {
    if (!held || e.pointerId !== held.id) return;
    const { centres, across, rect } = held;
    const x = e.clientX,
      y = e.clientY;
    if (
      x < rect.left - 14 ||
      x > rect.right + 14 ||
      y < rect.top - 14 ||
      y > rect.bottom + 14
    )
      return show(-1);
    const t = across ? x : y;
    let i = 0;
    for (let k = 1; k < centres.length; k++)
      if (Math.abs(centres[k] - t) < Math.abs(centres[i] - t)) i = k;
    show(i);
  }
  rail.addEventListener("pointerdown", (e) => {
    suppress = false;
    if (!compact.matches || !e.isPrimary || e.button !== 0) return;
    const start = index(e);
    if (start < 0) return;
    const rect = rail.getBoundingClientRect();
    const across = rect.width > rect.height;
    const centres = buttons.map((button) => {
      const { x, y, width, height } = button.getBoundingClientRect();
      return across ? x + 0.5 * width : y + 0.5 * height;
    });
    held = { id: e.pointerId, rect, across, centres };
    buttons[start].setPointerCapture(e.pointerId);
    show(start);
  });
  rail.addEventListener("pointermove", drag);
  rail.addEventListener("pointerup", (e) => {
    if (!held || e.pointerId !== held.id) return;
    drag(e);
    const end = hot;
    held = null;
    show(-1);
    // Commit on release even if a browser drops the click after dragging.
    // Keep keyboard and assistive-technology activation on native buttons.
    suppress = true;
    if (end >= 0) navigate(end);
  });
  rail.addEventListener(
    "click",
    (e) => {
      if (suppress && e.detail > 0) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
      suppress = false;
    },
    true,
  );
  for (const kind of ["pointercancel", "lostpointercapture"])
    rail.addEventListener(kind, (e) => {
      if (e.pointerId === held?.id) cancel();
    });
  rail.addEventListener("pointerover", (e) => {
    if (compact.matches && !held && e.pointerType === "mouse") show(index(e));
  });
  rail.addEventListener("pointerleave", () => {
    if (!held) show(-1);
  });
  rail.addEventListener("focusin", (e) => {
    if (compact.matches && !held && e.target.matches(":focus-visible"))
      show(index(e));
  });
  rail.addEventListener("focusout", () => {
    if (!held) show(-1);
  });
  window.addEventListener(
    "pointerdown",
    (e) => {
      if (held && e.pointerId !== held.id) cancel();
    },
    true,
  );
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cancel();
  });
  for (const event of ["resize", "blur"])
    window.addEventListener(event, cancel);
  return { select };
}
