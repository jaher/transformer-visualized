import { Vector3, Color } from "three";
import { tower, fan, podium } from "./tower.mjs";
import { cellY, wallX, columnZ, signedTiles } from "./projection.mjs";
import { elevation, logitScale, baseline } from "./output-deck.mjs";
import { stride, stepsPerPulse } from "./exchange.mjs";

const mint = new Color("#76ffd8"),
  violet = new Color("#ae7aff"),
  honey = new Color("#ffac44"),
  gold = new Color("#ffd171");

export function readoutPaths(model) {
  const state = model.final.output;
  const maxState = Math.max(1e-10, ...state.map(Math.abs));
  const scale = logitScale(model);
  return {
    state: state.map((value, d) => ({
      d,
      y: cellY(d),
      value,
      energy: Math.abs(value) / maxState,
    })),
    tiles: signedTiles(model),
    ports: model.ranking.map(({ logit, p }, i) => ({
      xz: tower(i, model.ranking, model.heightScale),
      port: columnZ(i, model.ranking.length),
      top: baseline + scale * logit,
      logit,
      weight: (Math.abs(logit) * scale) / 0.322,
      p,
      fraction: p / model.ranking[0].p,
    })),
  };
}

const probe = new Vector3();

// Follow each of the 304 signed terms into its own column sum, then
// carry that score along its feeder. Probabilities climb the glass only
// after softmax. The random draw is a separate event at the end of the pass.
export function arrive({ step, phase }, paths, out, lift = 0) {
  if (step.source || step.section !== "Output") return 0;
  const raised = lift > 0;
  const face = wallX - (raised ? 0.148 * lift : 0);
  let k = 0;
  function emit(x, y, z, a, u, dest, d, kind, value, energy, tint, fade, size) {
    if (!energy) return;
    const strength = Math.sqrt(energy);
    const power = fade * strength * (1 - 0.79 * a) ** 2;
    out[k++] = x;
    out[k++] = y;
    out[k++] = z;
    out[k++] = -8;
    out[k++] = size * (1 - 0.39 * a) * (0.57 + 0.43 * strength);
    out[k++] = u;
    out[k++] = value;
    out[k++] = tint.r * power;
    out[k++] = tint.g * power;
    out[k++] = tint.b * power;
    out[k++] = dest;
    out[k++] = d;
    out[k++] = kind;
  }
  const { state, tiles, ports } = paths;
  const norm = step.label === "Final norm";
  const logit = step.label === "Logits";
  const product = logit && phase < 0.66;
  const t = product ? phase / 0.66 : logit ? (phase - 0.66) / 0.34 : phase;
  const fade = Math.max(0, Math.min(1, 12 * t, 12 * (1 - t)));
  const base = raised ? elevation : 0;
  const scale = raised ? lift : 1;
  for (let i = 0; i < stepsPerPulse; i++) {
    const a = i / (stepsPerPulse - 1),
      u = t - a * (product ? 0.076 : 0.146);
    if (u < 0) break;
    if (norm) {
      for (const { d, y, value, energy } of state)
        emit(
          face,
          base + y * scale,
          (3.17 + 0.282 * energy) * (1 - 2 * u) * scale,
          a,
          u,
          -1,
          d,
          4,
          value,
          energy,
          value < 0 ? violet : mint,
          1.28 * fade,
          0.589,
        );
    } else if (product) {
      for (const { rank, d, y, z, fraction, value } of tiles) {
        const end = raised ? baseline : -2.47;
        // As many as sixteen trails per column converge at the inlet.
        const gain = 0.73 * fade * (1 - 0.91 * u * u);
        emit(
          face,
          base + (y + (end - y) * u) * scale,
          z * scale,
          a,
          u,
          rank,
          d,
          5,
          value,
          fraction,
          value < 0 ? violet : honey,
          gain,
          0.344,
        );
      }
    } else if (logit || step.label === "Sampling") {
      for (let j = 0; j < ports.length; j++) {
        const { xz, port, top, logit: score, weight, p, fraction } = ports[j];
        if (logit) {
          if (raised)
            probe.set(
              face,
              base + scale * (baseline + (top - baseline) * u),
              port * scale,
            );
          else fan(xz, port, u, probe);
          emit(
            probe.x,
            probe.y,
            probe.z,
            a,
            u,
            j,
            -1,
            6,
            score,
            weight,
            score < 0 ? violet : honey,
            1.61 * fade,
            0.643,
          );
        } else {
          // In the elevated view, illuminate the rank plate. The
          // signed bar above it still encodes the unscaled logit.
          if (raised)
            probe.set(
              face,
              base - 2.52 * scale,
              (port + 0.136 * (2 * u - 1)) * scale,
            );
          else probe.set(xz.x + 0.375, podium + xz.height * u, xz.z);
          emit(
            probe.x,
            probe.y,
            probe.z,
            a,
            u,
            j,
            -1,
            7,
            p,
            fraction,
            gold,
            1.57 * fade,
            0.777,
          );
        }
      }
    }
  }
  if (k > out.length) throw new Error("Output pulse capacity exceeded");
  return k / stride;
}
