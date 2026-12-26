import assert from "node:assert/strict";
import { Ray, Vector3 } from "three";
import { decode } from "../decoder.mjs";
import { portZ } from "../inlet.mjs";
import {
  lumens,
  terminal,
  ringSpacing,
  terminalRadius as r,
} from "../terminals.mjs";

let globes = 0,
  channels = 0,
  rays = 0,
  negative = 0;
for (const [attention, position] of [
  ["MHA", "RoPE"],
  ["MQA", "Sinusoidal"],
  ["GQA", "None"],
  ["MLA", "RoPE"],
]) {
  for (const n of [1, 5, 16]) {
    const text = Array.from({ length: n }, (_, i) => "t" + i).join(" ");
    const m = decode(text, { attention, position, precision: "INT4" });
    for (const [l, { cache }] of m.layers.entries()) {
      for (const [t, { Q }] of cache.entries()) {
        for (const [h, q] of Q.entries()) {
          const x = -9.05 + 7 * l + 0.72 * h,
            z = portZ(t, n);
          const sphere = terminal(x, z, l, h, t, q);
          const center = new Vector3(x, 0.62, z);
          const ray = new Ray(center.clone(), new Vector3(0, 0, 1));
          assert.equal(sphere.contact(ray), Infinity);
          ray.origin.y += r * 1.01;
          assert.equal(sphere.contact(ray), Infinity);
          globes++;
          for (const [d, v] of q.entries()) {
            const f = lumens(v);
            assert(f < 0 === v < 0);
            const magnitude = Math.abs(f);
            assert(magnitude >= 0.09 && magnitude <= 1);
            assert(
              Math.abs(magnitude - 0.09 - 0.91 * Math.tanh(Math.abs(v))) <
                1e-10,
            );
            if (v < 0) negative++;
            channels++;
            for (let i = 0; i < 32; i++) {
              const angle = (i * Math.PI) / 16,
                lat = (1.5 - d + ((i % 3) - 1) * 0.21) * ringSpacing;
              const k = Math.sqrt(1 - lat * lat);
              const unit = new Vector3(
                Math.sin(angle) * k,
                lat,
                Math.cos(angle) * k,
              );
              const target = center.clone().addScaledVector(unit, r);
              ray.origin.copy(center).addScaledVector(unit, 0.77);
              ray.direction.copy(unit).negate();
              const distance = sphere.contact(ray);
              assert(Math.abs(distance + r - 0.77) < 1e-10);
              assert(
                ray.at(distance, new Vector3()).distanceTo(target) < 1e-10,
              );
              const a = sphere.resolve();
              assert.deepEqual(
                [a.l, a.head, a.token, a.key.band],
                [l, h, t, d],
              );
              assert(a.caption.endsWith(v.toFixed(5)));
              rays++;
            }
          }
        }
      }
    }
  }
}
assert(negative > 0);
console.log(
  globes +
    " query globes, " +
    channels +
    " channels, " +
    negative +
    " negative and " +
    rays +
    " surface contacts passed",
);
