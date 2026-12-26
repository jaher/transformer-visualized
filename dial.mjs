import { Vector3 } from "three";
import { dialX, dialY, positionDial } from "./rotation.mjs";
import { region } from "./inlet.mjs";

// Frame the opaque face and the plaque below it in the region left by the
// controls. A frontal camera holds the angular scale constant around the rim.
export function dialView(width, height, n, i) {
  const { x, y, r, pitch } = positionDial(n, i);
  const { top, bottom, left, right } = region(width, height);
  const f = (height * 0.5) / Math.tan((21 * Math.PI) / 180);
  const distance = Math.max(
    0.53,
    f *
      Math.max(
        (pitch * 0.99) / Math.max(32, right - left),
        (2 * r + 0.29) / Math.max(32, bottom - top),
      ) *
      1.055,
  );
  const midX = ((right + left - width) * distance) / (2 * f);
  const midY = ((bottom + top - height) * distance) / (2 * f);
  return {
    position: new Vector3(dialX, dialY + y - 0.112 + midY, x - midX),
    offset: new Vector3(-distance - 0.26, 0, 0),
  };
}
