import { encodeView } from "./view-link.mjs";

export function createSharing(read) {
  const el = (id) => document.getElementById(id);
  const dialog = el("snapshot");
  const url = el("snapshotUrl");
  const copy = el("copyView");
  const text = el("withText"),
    camera = el("withPose");
  const status = el("linkStatus");
  let view;
  function update() {
    const base = new URL(location.href);
    base.search = "";
    base.hash = encodeView(view, text.checked, camera.checked);
    url.value = base.href;
    copy.textContent = "Copy link";
    status.textContent = text.checked
      ? "Anyone with this link can read the included text."
      : "No prompt or source text in this link.";
  }
  text.onchange = update;
  camera.onchange = update;
  function close() {
    dialog.close();
  }
  function open() {
    view = read();
    camera.checked = false;
    camera.disabled = !view.angle;
    text.checked = false;
    text.disabled = view.text.length > 1024;
    el("sourceNotice").textContent = text.disabled
      ? "Prompt exceeds 1,024 characters"
      : view.cfg.architecture === "Encoder–decoder"
        ? "Include prompt and source"
        : "Include prompt";
    el("shareWhat").textContent = view.title;
    el("shareLimit").textContent =
      "Includes the location and model settings. Playback and edits to the weights stay in this tab.";
    update();
    dialog.showModal();
  }
  el("share").onclick = open;
  el("exitShare").onclick = close;
  dialog.addEventListener("close", () => {
    view = null;
    url.value = "";
    text.checked = camera.checked = false;
  });
  dialog.addEventListener("click", (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      close();
  });
  copy.onclick = async () => {
    const value = url.value;
    try {
      await navigator.clipboard.writeText(value);
      if (value === url.value) copy.textContent = "Copied";
    } catch {
      url.focus();
      url.select();
      status.textContent =
        "Link selected. Copy it with the keyboard or the selection menu.";
    }
  };
  url.onclick = () => url.select();
  return { open, close };
}
