import { decode } from "../decoder.mjs";
import { ridePose } from "../voyage.mjs";
import { playback } from "../trace.mjs";
import { twinView } from "../duplex.mjs";
import { carrierHeight } from "../carrier.mjs";
import { PerspectiveCamera, Vector3 } from "three";
import assert from "node:assert/strict";
const tests = Array.from({ length: 16 }, (_, i) => i + 1);
let cases = 0,
  poses = 0;
const max = { deg: 0, acc: 0, x: 0, bottom: 0 };
for (const n of tests) {
  const model = decode("The future of intelligence is", {
    architecture: "Encoder–decoder",
    source: Array.from({ length: n }, (_, i) => "w" + i).join(" "),
  });
  const movie = playback(model, 16500);
  assert.equal(model.encoder.tokens.length, n);
  const { duration, prefill } = movie;
  for (const [w, h] of [
    [1360, 850],
    [344, 790],
    [320, 900],
    [820, 630],
    [812, 375],
    [540, 540],
    [1280, 720],
    [980, 600],
    [680, 400],
  ]) {
    const { position: center, offset } = twinView(w, h);
    const initial = { eye: offset.add(center), center };
    const camera = new PerspectiveCamera(42, w / h, 0.09, 180);
    const pitch = Math.min(0.86, 5 / n),
      half = (pitch * (n - 1) + Math.min(0.641, 0.825 * pitch)) / 2;
    let lastRotation, lastPoint, lastVelocity;
    const peaks = {};
    let ms;
    function peak(name, mag) {
      if (!peaks[name] || peaks[name][0] < mag)
        peaks[name] = [mag, Math.round(ms)];
    }
    for (ms = 0; ms <= duration + prefill; ms += 1000 / 120) {
      poses++;
      const span = (ms * 30) / prefill;
      const { eye, to } = ridePose(initial, ms, duration, prefill, n, w / h, h);
      camera.position.copy(eye);
      camera.lookAt(to);
      camera.updateMatrixWorld();
      if (lastRotation) {
        const d =
          ((camera.quaternion.angleTo(lastRotation) * 180) / Math.PI) * 120;
        peak("deg", d);
        const v = eye.clone().sub(lastPoint).multiplyScalar(120);
        peak("vel", v.length());
        if (lastVelocity) peak("acc", v.distanceTo(lastVelocity) * 120);
        lastVelocity = v;
      }
      lastRotation = camera.quaternion.clone();
      lastPoint = eye;
      if (span <= 22) {
        const { x } = movie.trace(ms);
        const y = carrierHeight(x, true);
        for (const i of [-1, 1])
          for (const k of [-1, 1])
            for (const j of [-1, 1]) {
              const p = new Vector3(
                x + i * 0.83,
                y + j * 0.23,
                -11 + k * half,
              ).project(camera);
              if (span > 3.8) {
                peak("x", Math.abs(p.x));
                peak("top", p.y);
                peak("bottom", -p.y);
              }
            }
      }
    }
    for (const k in max) max[k] = Math.max(max[k], peaks[k][0]);
    assert(
      peaks.x[0] < 0.94 &&
        peaks.top[0] < 0.6 &&
        peaks.bottom[0] < 1 - (2 * (h < 465 ? 118 : 170)) / h,
      JSON.stringify({ n, w, h, peaks }),
    );
    assert(peaks.deg[0] < 58 && peaks.acc[0] < 78);
    cases++;
  }
}

console.log(cases, "compositions and", poses, "poses covered", max);

// Crossing the antipode of the first shot must not flip the turn. Use
// elevated and underside views, including starts at the yaw wraparound.
let openings = 0,
  maxTurn = 0;
for (const prefill of [0, (16500 * 30) / 27]) {
  for (let bearing = -180; bearing <= 180; bearing += 3) {
    for (const pitch of [0.23, 1.37, 2.2, 2.92]) {
      const eye = new Vector3().setFromSphericalCoords(
        26,
        pitch,
        (Math.PI * bearing) / 180,
      );
      const initial = { eye, center: new Vector3() };
      const camera = new PerspectiveCamera();
      let last;
      for (let i = 0; i <= 180; i++) {
        const p = ridePose(
          initial,
          (i * 1000) / 60,
          16500,
          prefill,
          3,
          344 / 790,
          790,
        );
        camera.position.copy(p.eye);
        camera.lookAt(p.to);
        if (i === 0) assert(p.eye.distanceTo(eye) < 1e-10);
        if (last)
          maxTurn = Math.max(
            maxTurn,
            (last.angleTo(camera.quaternion) * 180) / Math.PI,
          );
        last = camera.quaternion.clone();
      }
      openings++;
    }
  }
}
console.log(
  openings,
  "opening angles, maximum change per 60 Hz frame",
  maxTurn,
);
assert(maxTurn < 2.9);
