// A single native text control keeps selection, IME and form semantics.
// Grow it only while editing. Return playback space to the scene on blur.
export function composer(input) {
  const form = input.form;
  const small = matchMedia(
    "(max-width: 490px), (max-height: 460px) and (max-width: 720px)",
  );
  const loop = document.getElementById("loop");
  const footer = input.closest("footer");
  const meter = document.getElementById("fps");
  const submit = document.getElementById("run");
  const extra = () => document.activeElement === input;
  function fit() {
    if (!extra()) return;
    input.style.height = "";
    const need = input.scrollHeight;
    if (need > input.clientHeight)
      input.style.height =
        Math.min(Math.max(66, innerHeight * 0.21), need) + "px";
  }
  function adapt() {
    if (small.matches) meter.before(loop);
    else submit.before(loop);
    fit();
  }
  function settle() {
    input.style.height = "";
    input.scrollTop = input.scrollHeight;
    input.scrollLeft = input.scrollWidth;
    input.classList.toggle("tail", input.scrollLeft > 0 || input.scrollTop > 0);
  }
  small.addEventListener("change", adapt);
  adapt();
  // Keep a button under the pointer until click. Blurring on pointerdown
  // would collapse the editor and move the button before pointerup.
  footer.addEventListener("pointerdown", (e) => {
    if (extra() && e.button === 0 && e.target.closest("button"))
      e.preventDefault();
  });
  footer.addEventListener(
    "click",
    (e) => {
      if (extra() && e.target.closest("button")) input.blur();
    },
    true,
  );
  input.addEventListener("focus", fit);
  input.addEventListener("input", fit);
  input.addEventListener("blur", settle);
  input.addEventListener("keydown", (e) => {
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      input.blur();
    }
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      input.blur();
      form.requestSubmit();
    }
  });
  // Some mobile browsers scroll the visual viewport to the old
  // caret position when the keyboard opens. Keep the prompt reachable.
  function keyboard() {
    const view = window.visualViewport;
    const covered =
      view && extra()
        ? Math.max(0, innerHeight - view.height - view.offsetTop)
        : 0;
    if (covered > 1) footer.style.bottom = covered + 7 + "px";
    else footer.style.removeProperty("bottom");
  }
  input.addEventListener("focus", keyboard);
  input.addEventListener("blur", keyboard);
  window.visualViewport?.addEventListener("resize", keyboard);
  window.visualViewport?.addEventListener("scroll", keyboard);
  let lastWidth = 0;
  new ResizeObserver(([entry]) => {
    if (lastWidth === entry.contentRect.width) return;
    lastWidth = entry.contentRect.width;
    if (extra()) fit();
    else settle();
  }).observe(form);
  return { settle };
}
