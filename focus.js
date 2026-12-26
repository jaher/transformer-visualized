// Hide the surrounding controls without changing the graph or scene state.
// Only exit fullscreen if it was requested from this exact view.
export function focusView({ flight, pause }) {
  const get = (id) => document.getElementById(id);
  const open = get("clearView"),
    tray = get("focusTray"),
    exit = get("showControls"),
    size = get("fillScreen");
  const play = get("playView");
  const available =
    document.fullscreenEnabled && document.documentElement.requestFullscreen;
  let own = false;
  size.hidden = !available;
  const active = () => !tray.hidden;
  function label(b, text) {
    b.title = text;
    b.setAttribute("aria-label", text);
  }
  function toggle(value = !active(), keyboard = false) {
    if (value === active()) return;
    if (
      value &&
      (!document.querySelector("aside").hidden || get("snapshot").open)
    )
      return;
    document.body.classList.toggle("clear", value);
    tray.hidden = !value;
    get("tip").hidden = true;
    if (keyboard) get("world").focus({ preventScroll: true });
    else document.activeElement?.blur();
    if (!value) {
      if (own && document.fullscreenElement === document.documentElement)
        document.exitFullscreen().catch(() => {});
      own = false;
    }
  }
  function screen() {
    if (!available || !active()) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      document.documentElement
        .requestFullscreen()
        .then(() => (own = true))
        .catch(() => {
          size.hidden = true;
        });
    }
  }
  document.addEventListener("fullscreenchange", () => {
    const full = !!document.fullscreenElement;
    if (!full) own = false;
    size.setAttribute("aria-pressed", String(full));
    label(size, full ? "Leave fullscreen" : "Fullscreen");
  });
  size.onclick = screen;
  open.onclick = (e) => toggle(true, !e.detail);
  exit.onclick = (e) => toggle(false, !e.detail);
  play.onclick = () => {
    pause();
    play.blur();
  };
  get("flyView").onclick = () => {
    flight();
    get("flyView").blur();
  };
  function status(playing, paused, riding) {
    if (!active()) return;
    if (play.hidden !== !playing) play.hidden = !playing;
    if (playing && play.classList.contains("resume") !== paused) {
      play.classList.toggle("resume", paused);
      label(play, paused ? "Resume playback" : "Pause playback");
    }
    const fly = get("flyView");
    if (fly.classList.contains("on") !== riding) {
      fly.classList.toggle("on", riding);
      label(fly, riding ? "Leave flight" : "Fly through");
    }
  }
  return {
    active,
    toggle,
    status,
    key(e) {
      if (
        e.target.matches("input,select,textarea") ||
        e.metaKey ||
        e.altKey ||
        e.ctrlKey
      )
        return false;
      const k = e.key.toLowerCase();
      if (k === "h" || (active() && k === "escape")) {
        if (!e.repeat) toggle(!active(), true);
        e.preventDefault();
        return true;
      }
      if (k === "f" && active() && available) {
        if (!e.repeat) screen();
        e.preventDefault();
        return true;
      }
      return false;
    },
  };
}
