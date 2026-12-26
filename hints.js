import { placeHint } from "./hint-layout.mjs";

// Keep picking synchronous, including a fast pen crossing many rows.
// Schedule at most one DOM measurement for the last hit in a frame.
// Protect the projected silhouette of a bounded part as well as the
// pointer. At extreme close range the part may fill the entire screen.
function project(box, camera) {
  if (!box) return null;
  const m = camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse);
  const { min, max } = box.clone().applyMatrix4(m);
  if (min.z < -1 || max.z > 1) return null;
  return {
    left: innerWidth * (1 + min.x) * 0.5,
    right: innerWidth * (1 + max.x) * 0.5,
    top: innerHeight * (1 - max.y) * 0.5,
    bottom: innerHeight * (1 - min.y) * 0.5,
  };
}
export function hints(tip, camera) {
  let queued = false,
    x,
    y,
    subject,
    strict;
  function position() {
    queued = false;
    if (tip.hidden) return;
    const blockers = [];
    for (const element of document.querySelectorAll(
      "header,#map,#hud,#camera,#mini,#narrator,#prediction,aside,footer,#gatebar,#headbar,#scorebar,#scoreRead,#scoreStep,#readout,#labels button,#twins button",
    )) {
      const r = element.getBoundingClientRect();
      if (
        r.width &&
        r.height &&
        getComputedStyle(element).visibility !== "hidden"
      )
        blockers.push(r);
    }
    const rect = tip.getBoundingClientRect();
    const fit = (spots) =>
      placeHint(x, y, rect.width, rect.height, innerWidth, innerHeight, spots);
    const box = project(subject, camera);
    const candidate = box
      ? fit([...blockers, box]) || (!strict && fit(blockers))
      : fit(blockers);
    tip.style.visibility = candidate ? "visible" : "hidden";
    if (candidate)
      tip.style.transform =
        "translate3d(" + candidate.left + "px," + candidate.top + "px,0)";
  }
  return function show(e, caption, tower, box, protect = false) {
    if (!caption) {
      tip.hidden = true;
      return;
    }
    if (tip.textContent !== caption) tip.textContent = caption;
    tip.hidden = false;
    tip.toggleAttribute("data-tower", tower);
    subject = box;
    strict = protect;
    tip.toggleAttribute("data-dial", strict);
    x = e.clientX;
    y = e.clientY;
    if (!queued) {
      queued = true;
      requestAnimationFrame(position);
    }
  };
}
