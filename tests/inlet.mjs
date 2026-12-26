import { inlet, portZ, region } from "../inlet.mjs";
import { PerspectiveCamera, Vector3 } from "three";
import { nose, laneWidth } from "../cartridge.mjs";
import assert from "node:assert/strict";
let count = 0;
for (const [w, h] of [
  [320, 568],
  [344, 790],
  [288, 653],
  [812, 375],
  [740, 365],
  [460, 414],
  [640, 420],
  [701, 665],
  [1440, 1080],
  [1360, 850],
  [1080, 738],
  [768, 940],
  [1728, 1028],
  [568, 320],
  [396, 360],
  [344, 323],
]) {
  const { top, bottom, left, right } = region(w, h);
  for (const n of [1, 2, 3, 5, 6, 10, 15, 16])
    for (const zoom of [false, true]) {
      for (const token of new Set([0, Math.floor(n / 2), n - 1])) {
        const camera = new PerspectiveCamera(42, w / h, 0.09, 180);
        const { position, offset } = inlet(w, h, n, token, zoom);
        camera.position.copy(position).add(offset);
        camera.lookAt(position);
        camera.updateMatrixWorld();
        for (let i = 0; i < n; i++) {
          if (zoom && i !== token) continue;
          for (const x of [nose - 0.009, zoom ? nose + 0.09 : -11.63])
            for (const y of [-0.724, 0.724])
              for (const z of [-0.5, 0.5]) {
                const p = new Vector3(
                  x,
                  y,
                  portZ(i, n) + z * laneWidth(n),
                ).project(camera);
                const px = ((1 + p.x) * w) / 2,
                  py = ((1 - p.y) * h) / 2;
                assert(
                  px > left && px < right && py > top && py < bottom,
                  JSON.stringify({
                    px,
                    py,
                    top,
                    bottom,
                    left,
                    right,
                    w,
                    h,
                    n,
                    token,
                    zoom,
                  }),
                );
                count++;
              }
        }
      }
    }
}
console.log(count, "projected token corners cleared the control margins.");
