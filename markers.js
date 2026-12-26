import { Vector3 } from "three";
import { twinView } from "./duplex.mjs";

// Only mark the composed two-stack pose. Leave the optical path clear
// during manual navigation and when a different instrument is raised.
export function twinMarkers(camera, visit) {
  const host = document.getElementById("twins");
  const buttons = Array.from(host.querySelectorAll("button"));
  for (const b of buttons) b.onclick = () => visit(b.dataset.route);
  let size, eye, cage, stripY, dirty;
  function place() {
    const w = innerWidth,
      h = innerHeight;
    const envelope = cage;
    const project = (p) => {
      const q = p.project(camera);
      return { x: (0.5 + q.x * 0.5) * w, y: (0.5 - q.y * 0.5) * h };
    };
    function add(b, x, y, dir) {
      const width = b.offsetWidth,
        height = b.offsetHeight;
      x = Math.round(x - width * 0.5);
      y = Math.round(y - height * 0.5);
      if (
        x < 3 ||
        x + width > w - 3 ||
        y < 3 ||
        y + height > h - 3 ||
        blocks.some(
          (r) =>
            x + width + 4 > r.left &&
            x - 4 < r.right &&
            y + height + 4 > r.top &&
            y - 4 < r.bottom,
        )
      ) {
        b.hidden = true;
        return;
      }
      b.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      b.dataset.dir = dir;
      blocks.push({ left: x, right: x + width, top: y, bottom: y + height });
    }
    const blocks = ["header", "#hud", "#map", "#camera", "#mini", "footer"].map(
      (q) => document.querySelector(q).getBoundingClientRect(),
    );
    const staticCount = blocks.length;
    const [encoder, decoder, cross] = buttons;
    for (const b of buttons) b.hidden = false;
    const points = envelope.map((p) => project(p.clone()));
    const top = Math.min(...points.map((p) => p.y));
    const bottom = Math.max(...points.map((p) => p.y));
    function above(center) {
      // Intersect vertical lines at both ends of the label with the
      // projected convex hull. Any extreme lies on a segment or a corner.
      let high = Infinity;
      const dx = cross.offsetWidth * 0.5 + 7;
      for (const a of points) {
        if (Math.abs(a.x - center) <= dx) high = Math.min(high, a.y);
        for (const b of points) {
          if (a.x >= b.x) continue;
          for (const edge of [center - dx, center + dx]) {
            if (edge > a.x && edge < b.x)
              high = Math.min(
                high,
                a.y + ((b.y - a.y) * (edge - a.x)) / (b.x - a.x),
              );
          }
        }
      }
      return high;
    }
    if (stripY) {
      const y = stripY,
        gap = Math.min(126, w / 2 - 45);
      add(encoder, w * 0.5 - gap, y, "none");
      add(cross, w * 0.5, y, "none");
      add(decoder, w * 0.5 + gap, y, "none");
    } else if (w / h < 0.94) {
      const encoderX = project(new Vector3(-1, 3.2, -11)).x;
      const decoderX = project(new Vector3(-1, 0, 0)).x;
      add(encoder, encoderX, top - 25, "down");
      add(decoder, decoderX, top - 25, "down");
      add(cross, (encoderX + decoderX) * 0.5, bottom + 28, "up");
    } else {
      const input = project(new Vector3(-14.3, 2.67, -11));
      const target = project(new Vector3(-14.4, 0.2, 0));
      const left = Math.min(...points.map((p) => p.x));
      const crown = project(new Vector3(-1, 7, -5));
      add(encoder, left - 62, input.y, "right");
      add(decoder, left - 62, target.y, "right");
      const x = crown.x - 0.072 * w;
      add(cross, x, above(x) - 25, "down");
      if (encoder.hidden && decoder.hidden && h >= 650) {
        encoder.hidden = decoder.hidden = false;
        const right = Math.max(...points.map((p) => p.x));
        add(encoder, right + 62, input.y, "left");
        add(decoder, right + 62, target.y, "left");
      }
    }
    if (cross.hidden && h < 465) {
      cross.hidden = false;
      const right = Math.max(...points.map((p) => p.x));
      add(cross, right + 73, 0.331 * h, "left");
    }
    if (buttons.some((b) => b.hidden) && h > 620) {
      // Only avoid controls that intersect the height of this row.
      const y = top - 24;
      const [, hud, map, cameraBar, mini] = blocks;
      const crosses = (r) => r.bottom > y - 22 && r.top < y + 22;
      const left = Math.max(
        12,
        crosses(hud) ? hud.right + 8 : 0,
        crosses(map) ? map.right + 8 : 0,
      );
      const right = Math.min(
        w - 12,
        crosses(cameraBar) ? cameraBar.left - 8 : w,
        crosses(mini) ? mini.left - 8 : w,
      );
      const mid = (left + right) / 2;
      if (right - left >= 320) {
        // On mid-sized screens use one direct route strip in the
        // gap between the title and the minimap.
        blocks.length = staticCount;
        for (const b of buttons) b.hidden = false;
        add(encoder, mid - 115, y, "none");
        add(cross, mid, y, "none");
        add(decoder, mid + 115, y, "none");
      }
    }
  }
  return (enabled) => {
    if (!enabled) {
      if (!host.hidden) host.hidden = true;
      return;
    }
    const now = innerWidth + "x" + innerHeight;
    if (now !== size) {
      size = now;
      dirty = true;
      const {
        position,
        offset,
        envelope,
        stripY: y,
      } = twinView(innerWidth, innerHeight);
      eye = position.add(offset);
      cage = envelope;
      stripY = y;
    }
    const visible = camera.position.distanceToSquared(eye) < 0.00001;
    if (host.hidden === visible) host.hidden = !visible;
    if (visible && dirty) {
      dirty = false;
      place();
    }
  };
}
