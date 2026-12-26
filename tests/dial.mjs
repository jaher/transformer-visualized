import assert from "node:assert/strict";
import { Vector3, PerspectiveCamera } from "three";
import { dialView } from "../dial.mjs";
import { dialX, dialY, positionDial } from "../rotation.mjs";
import { region } from "../inlet.mjs";
let corners = 0,
  smallest = Infinity;
for (const w of [
  320, 344, 380, 540, 568, 640, 704, 760, 768, 820, 850, 851, 980, 1200, 1360,
  2160,
])
  for (const h of [
    344, 400, 471, 472, 520, 540, 560, 624, 625, 720, 790, 850, 1080,
  ]) {
    const { left, right, top, bottom } = region(w, h);
    for (let n = 1; n <= 16; n++)
      for (let i = 0; i < n; i++) {
        const { position, offset } = dialView(w, h, n, i);
        const { x, y, r, pitch } = positionDial(n, i);
        const camera = new PerspectiveCamera(42, w / h, 0.09, 180);
        camera.position.copy(position).add(offset);
        camera.lookAt(position);
        camera.updateMatrixWorld();
        for (const X of [-0.26, 0.098])
          for (const Y of [-r - 0.228, r + 0.019])
            for (const Z of [-pitch * 0.47, pitch * 0.47]) {
              const p = new Vector3(dialX + X, dialY + y + Y, x + Z).project(
                camera,
              );
              const u = (1 + p.x) * w * 0.5,
                v = (1 - p.y) * h * 0.5;
              assert(
                u >= left - 1 &&
                  u <= right + 1 &&
                  v >= top - 1 &&
                  v <= bottom + 1 &&
                  Math.abs(p.z) < 1,
                [w, h, n, i, X, Y, Z, u, v, left, right, top, bottom].join(","),
              );
              corners++;
            }
        const l =
          (2 * r * h * 0.5) /
          Math.tan((Math.PI * 21) / 180) /
          (offset.length() - 0.12);
        smallest = Math.min(smallest, l);
      }
  }
console.log(
  corners,
  "dial and plaque corners, minimum diameter",
  smallest.toFixed(1),
);
