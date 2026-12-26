import assert from "node:assert/strict";
import { PerspectiveCamera, Raycaster, Vector2 } from "three";
import { decode } from "../decoder.mjs";
import { encodeView, decodeView } from "../view-link.mjs";
import {
  rotor,
  rotorView,
  local,
  hubX,
  hubY,
  top,
  twoPi,
  polar,
  bladeAt,
  ringFront,
} from "../rotor.mjs";
const near = (a, b) => assert(Math.abs(a - b) < 2e-11, a + " vs " + b);
const sizes = [
  [1360, 850],
  [344, 790],
  [390, 844],
  [320, 568],
  [412, 915],
  [568, 320],
  [640, 360],
  [590, 550],
  [800, 660],
  [820, 720],
  [1440, 700],
  [1152, 900],
  [1280, 620],
  [1920, 1080],
  [960, 490],
];
let bins = 0,
  blocked = 0,
  keys = 0,
  taps = 0,
  products = 0;
let diameter = Infinity;
for (let n = 1; n <= 16; n++) {
  const text = Array.from({ length: n }, (_, i) => "t" + i).join(" ");
  for (const mask of ["Causal", "Window 4"]) {
    const model = decode(text, { mask, precision: "FP8", attention: "GQA" });
    for (let l = 0; l < 3; l++)
      for (let h = 0; h < 4; h++)
        for (const q of new Set([0, Math.floor(n / 2), n - 1])) {
          const wheel = rotor(model, l, h, q);
          const { blades, step, selected } = wheel;
          const row = model.layers[l].rows[q].heads[h];
          assert.equal(selected, row.weights.indexOf(Math.max(...row.weights)));
          const max = Math.max(
            ...blades.flatMap((b) => b.products.map((p) => Math.abs(p.v))),
          );
          near(top - blades.at(-1).stop, twoPi);
          for (const b of blades) {
            bins++;
            near((b.start - b.stop) / twoPi, row.weights[b.k]);
            if (b.weight > 0) {
              for (const f of [0.01, 0.5, 0.99]) {
                assert.equal(
                  bladeAt(wheel, polar(1.51, b.start * (1 - f) + b.stop * f)),
                  b.k,
                );
                keys++;
              }
            } else {
              near(b.start, b.stop);
              assert(b.mask);
              blocked++;
            }
            for (const a of [-0.49, 0, 0.49])
              assert.equal(bladeAt(wheel, polar(2.177, b.u + a * step)), b.k);
            for (const p of b.products) {
              const tip = polar(2.682, p.a);
              assert.equal(bladeAt(wheel, tip), b.k);
              near((p.depth - 0.032) / 0.315, Math.abs(p.v) / max);
              products++;
            }
          }
          if (q !== n - 1 || mask !== "Window 4") continue;
          const url = encodeView(
            {
              cfg: model.cfg,
              stage: 4,
              scoring: true,
              layer: l,
              query: q,
              key: selected,
              head: h,
              scope: "Auto",
              text,
            },
            true,
          );
          assert(url.includes("#flight/scores/" + (l + 1) + "?"));
          const view = decodeView(url);
          assert.equal(view.query, q);
          assert.equal(view.key, selected);
          assert.equal(view.head, h);
          if (h !== 1) continue;
          for (const [w, height] of sizes) {
            const pose = rotorView(l, w, height),
              cam = new PerspectiveCamera(42, w / height, 0.09, 180);
            cam.position.copy(pose.position).add(pose.offset);
            cam.lookAt(pose.position);
            cam.updateMatrixWorld();
            const ray = new Raycaster();
            const lower = local(l, 0, -3.64, 0).project(cam),
              upper = local(l, 0, 3.64, 0).project(cam);
            diameter = Math.min(diameter, (upper.y - lower.y) * 0.5 * height);
            for (const b of blades) {
              const pt = polar(3.205, b.u, 0.271);
              const pick = local(l, pt.x, pt.y, pt.z).project(cam);
              assert(Math.abs(pick.x) < 1 && Math.abs(pick.y) < 1);
              const goal = new Vector2(
                (Math.round((pick.x + 1) * 0.5 * w) * 2) / w - 1,
                (Math.round((pick.y + 1) * 0.5 * height) * 2) / height - 1,
              );
              ray.setFromCamera(goal, cam);
              const rx = ray.ray;
              const p = rx.at(
                (hubX(l) - 0.301 - rx.origin.x) / rx.direction.x,
                pt,
              );
              assert.equal(bladeAt(wheel, { x: p.z, y: p.y - hubY }), b.k);
              taps++;
            }
          }
        }
  }
}
console.log(
  bins,
  "key sectors,",
  blocked,
  "masked,",
  keys,
  "weighted picks,",
  products,
  "signed lamps,",
  taps,
  "pixel-rounded contacts, smallest diameter",
  diameter.toFixed(1),
);
