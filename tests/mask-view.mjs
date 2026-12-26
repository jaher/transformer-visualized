import assert from "node:assert/strict";
import { PerspectiveCamera, Vector3 } from "three";
import { railLift, deck } from "../head-view.mjs";
import { maskView, percentText } from "../mask-view.mjs";
let corners = 0,
  minimum = Infinity;
for (const w of [
  280, 320, 344, 390, 480, 558, 568, 760, 761, 820, 850, 851, 930, 980, 1130,
  1360, 2160,
])
  for (const h of [
    280, 308, 320, 375, 460, 461, 568, 600, 601, 680, 710, 790, 850, 1080, 1340,
  ])
    for (const n of [1, 2, 3, 4, 5, 7, 8, 9, 12, 15, 16])
      for (const l of [0, 1, 2]) {
        const cam = new PerspectiveCamera(42, w / h, 0.02, 200);
        const { position, offset } = maskView(n, l, w, h);
        cam.position.copy(position).add(offset);
        cam.lookAt(position);
        cam.updateMatrixWorld();
        const narrow = w / h < 0.76;
        const { size, panelX, mid, center } = deck(n, narrow);
        const origin = new Vector3(
          -7.97 + 7 * l + panelX,
          0.62 + railLift(narrow, true) + mid,
          center,
        );
        const left = w > 850 && h > 680 ? 174 : 42,
          right = w - (w > 760 ? 77 : 47);
        if (narrow) assert(origin.y - size * 0.5 - 0.44 > 6.45);
        const isWide = w > 760;
        const top =
          h <= 460
            ? 60
            : h <= 600
              ? w <= 560
                ? 140
                : 88
              : w < 930
                ? 0.12 * h + 102
                : 90;
        const bottom =
          h -
          (h <= 460
            ? 124
            : h <= 600
              ? 153
              : !isWide
                ? 0.02 * h + 168
                : 0.04 * h + 172);
        for (const x of [-0.283, 0.26])
          for (const y of [-size * 0.5 - 0.423, size * 0.5 + 0.395])
            for (const z of [-size * 0.5 - 0.386, size * 0.5 + 0.104]) {
              const p = new Vector3(x, y, z).add(origin).project(cam);
              const screenX = (1 + p.x) * w * 0.5,
                screenY = (1 - p.y) * h * 0.5;
              minimum = Math.min(
                minimum,
                screenX - left,
                right - screenX,
                screenY - top,
                bottom - screenY,
              );
              assert(
                minimum >= -0.0001 && Math.abs(p.z) < 1,
                JSON.stringify({ w, h, n, l, screenX, screenY }),
              );
              corners++;
            }
      }
let labels = 0;
for (let i = 0; i <= 10000; i++)
  for (const compact of [true, false]) {
    const w = i / 10000;
    const label = percentText(w, compact);
    if (!i) assert.equal(label, "");
    else if (label[0] === "<") assert(w * 100 < Number(label.slice(1)));
    else if (label[0] === ">") assert(w * 100 > Number(label.slice(1)));
    else
      assert(Math.abs(Number(label) - 100 * w) < (compact ? 0.5001 : 0.0501));
    labels++;
  }
console.log(
  corners,
  "matrix corners,",
  labels,
  "rounding and threshold cases. Min margin",
  minimum,
);
