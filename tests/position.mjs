import { decode, rotate } from "../decoder.mjs";
import {
  positionBank,
  phasePoint,
  phaseRadius,
  axle,
  pairs,
} from "../position.mjs";
import { phaseReadout } from "../azimuth.js";
import assert from "node:assert/strict";
import { Vector3, Ray } from "three";
const close = (x, y) => assert(Math.abs(x - y) < 1e-10, [x, y]);
let radii = 0,
  spots = 0,
  disabled = 0,
  picks = 0,
  angles = 0,
  rotations = 0;
for (let n = 1; n <= 16; n++)
  for (const position of ["RoPE", "None", "Sinusoidal"]) {
    const prompt = Array.from({ length: n }, (_, i) => "word" + i).join(" ");
    const model = decode(prompt, { position });
    const m = pairs(position);
    const paths = [],
      spheres = [],
      zones = [];
    positionBank(model, {
      path: (f, k, w) => paths.push({ f, k, w }),
      box: () => {},
      orb: (...a) => spheres.push(a),
      led: () => {},
      glow: () => {},
      zone: (...z) => zones.push(z),
    });
    assert.equal(zones.length, n * (m || 1));
    assert.equal(spheres.length, n * (m + 1));
    for (let i = 0; i < n; i++) {
      const z = (i - (n - 1) / 2) * Math.min(0.94, 6 / n);
      const a = spheres[i * (m + 1)];
      close(a[0], axle.x);
      close(a[1], axle.y);
      close(a[2], z);
      if (!m) {
        disabled++;
        continue;
      }
      for (let j = 0; j < m; j++) {
        const [x, y, q, r] = spheres[i * (m + 1) + j + 1];
        const rad = phaseRadius(j, m),
          p = new Vector3(x, y, q),
          marker = zones[i * m + j];
        close(z, q);
        const theta = i / 10000 ** (j / m);
        const sin =
          position === "RoPE" ? Math.sin(theta) : model.offsets[i][2 * j];
        const cos =
          position === "RoPE" ? Math.cos(theta) : model.offsets[i][2 * j + 1];
        close((x - axle.x) / rad, cos);
        close((y - axle.y) / rad, sin);
        assert(y - r > 0.984 && y + r < 2.65);
        assert.equal(marker[0], "Position");
        assert.equal(marker[9], i);
        assert.equal(marker[12].rotor, j);
        for (const v of [
          new Vector3(1, 0, 0),
          new Vector3(-1, 0, 0),
          new Vector3(0, 1, 0),
          new Vector3(0, 0, -1),
        ]) {
          const origin = p.clone().addScaledVector(v, -2);
          close(marker[13](new Ray(origin, v)), 2 - marker[5] / 2);
          picks++;
        }
        spots++;
        if (n < 2) continue;
        const { f, k } = paths.at(-m + j);
        close(f(i / (n - 1)).distanceTo(p), 0);
        assert(Number.isInteger(k / (n - 1)));
        for (let t = 0; t <= k; t++) {
          const sample = f(t / k);
          const w = ((t / k) * (n - 1)) / 10000 ** (j / m);
          close((sample.x - axle.x) / rad, Math.cos(w));
          close((sample.y - axle.y) / rad, Math.sin(w));
          radii++;
        }
      }
    }
  }
for (const position of ["RoPE", "Sinusoidal"])
  for (const attention of ["GQA", "MHA", "MQA", "MLA"])
    for (const precision of ["FP32", "FP8", "INT8", "INT4"]) {
      const model = decode("The future of intelligence is", {
        position,
        attention,
        precision,
      });
      for (let t = 0; t < 5; t++)
        for (let l = 0; l < 3; l++)
          for (let h = 0; h < 4; h++)
            for (let pair = 0; pair < pairs(position); pair++) {
              const html = phaseReadout(model, l, t, h, pair);
              const raw = [...html.matchAll(/title="([^"]+)"/g)].map((m) =>
                m[1].split(" ").map(Number),
              );
              const theta = t / 10000 ** (pair / pairs(position));
              close(raw[0][0], theta);
              close(raw[1][0], Math.cos(theta));
              close(raw[1][1], Math.sin(theta));
              const sl = (a) => a.slice(pair * 2, pair * 2 + 2);
              angles++;
              if (position === "RoPE") {
                const c = model.layers[l].cache[t],
                  g = model.layers[l].rows[t].heads[h].group;
                assert.deepEqual(raw[2], [...sl(c.q0[h]), ...sl(c.Q[h])]);
                const k = sl(rotate(c.k0[g], t));
                assert.deepEqual(raw[3], [...sl(c.k0[g]), ...k]);
                if (!c.latent)
                  assert.deepEqual(
                    raw[4],
                    sl(c.K[g]).map((x, i) => x - k[i]),
                  );
                else assert.equal(raw.length, 4);
                rotations += 2;
              } else {
                assert.deepEqual(raw.slice(2), [
                  sl(model.embeddings[t]),
                  sl(model.offsets[t]),
                  sl(model.input[t]),
                ]);
              }
            }
    }
console.log(
  spots,
  "position markers,",
  radii,
  "curve samples,",
  picks,
  "ray intersections,",
  disabled,
  "disabled sockets,",
  angles,
  "pair angles and",
  rotations,
  "rotary projections matched",
);
