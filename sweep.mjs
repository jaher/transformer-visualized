import { Color } from "three";
import { stride, stepsPerPulse } from "./exchange.mjs";
import { hubX, hubY, ringFront } from "./rotor.mjs";
const rose = new Color("#ff6889"),
  green = new Color("#62ffdb"),
  white = new Color("#e7faff"),
  gold = new Color("#ffcd75");
const mix = (a, b, t) => a + (b - a) * t;
const sign = (value) => (value < 0 ? rose : green);
const shorter = (from, to) =>
  from + Math.atan2(Math.sin(to - from), Math.cos(to - from));
export const contact = (d) => -(0.5 + (1.5 - d) * 0.128) * Math.PI;
export function phaseName(phase) {
  if (phase < 0.27) return "Four Q × K products";
  if (phase < 0.35) return "Divide by √4 · apply mask";
  if (phase < 0.56) return "exp(score − max)";
  if (phase < 0.69) return "Sum over keys";
  if (phase < 0.87) return "Divide by the sum";
  return "Weight × V";
}
// One pass through the selected query of one head. The visual trail
// stops at a blocked key, and the shared step clock freezes all phases.
export function sweep({ step, phase }, wheel, out, lift = 1) {
  if (
    !wheel ||
    step.transfer !== "self" ||
    wheel.row.layer !== step.layer ||
    wheel.row.q < step.skip ||
    phase <= 0 ||
    phase >= 1 ||
    lift <= 0
  )
    return 0;
  const { row, selected } = wheel;
  const x = hubX(row.layer);
  let j = 0;
  const fade = Math.min(1, phase * 23, (1 - phase) * 23);
  for (const b of wheel.blades) {
    const focused = b.k === selected,
      scale = lift * fade * (focused ? 1.64 : 0.923);
    function emit(r, a, z, time, tail, v, c, kind) {
      out[j++] = x - z * lift;
      out[j++] = hubY + r * Math.sin(a) * lift;
      out[j++] = r * Math.cos(a) * lift;
      out[j++] = -8;
      const weight = Math.sqrt(Math.tanh(Math.abs(v)));
      out[j++] =
        (0.264 + 0.259 * weight) * (focused ? 1.23 : 1) * (1 - 0.4 * tail);
      out[j++] = time;
      out[j++] = v;
      const gain = scale * (0.19 + 0.91 * weight) * (1 - 0.83 * tail) ** 2;
      out[j++] = gain * c.r;
      out[j++] = gain * c.g;
      out[j++] = gain * c.b;
      out[j++] = b.k;
      out[j++] = row.h;
      out[j++] = kind;
    }
    for (let i = 0; i < stepsPerPulse; i++) {
      const tail = i / (stepsPerPulse - 1),
        t = phase - 0.047 * tail;
      if (t < 0) break;
      if (t < 0.27) {
        const u = Math.min(1, t / 0.155),
          m = Math.max(0, (t - 0.155) / 0.115);
        for (let d = 0; d < 4; d++) {
          const p = b.products[d];
          const z =
            mix(0.325 + p.depth, 0.341, m) + 0.132 * Math.sin(Math.PI * m);
          emit(
            2.836 - 0.307 * u - 0.185 * m,
            mix(p.a, b.u, m),
            z,
            t,
            tail,
            p.v,
            sign(p.v),
            20 + d,
          );
        }
      } else if (t < 0.35) {
        const u = (t - 0.27) / 0.08;
        emit(
          mix(2.344, 2.17, u),
          mix(b.u, b.mask ? b.u : b.expStart, u),
          0.341,
          t,
          tail,
          b.raw,
          b.mask ? rose : white,
          24,
        );
      } else if (!b.mask) {
        if (t < 0.56) {
          emit(
            2.17,
            mix(b.expStart, b.expEnd, (t - 0.35) / 0.21),
            0.341,
            t,
            tail,
            b.exp,
            gold,
            25,
          );
        } else if (t < 0.69) {
          const u = (t - 0.56) / 0.13;
          const angle = mix(b.expEnd, shorter(b.expEnd, b.start), u);
          const z =
            mix(0.341, ringFront + 0.038, u) + 0.429 * Math.sin(Math.PI * u);
          emit(mix(2.17, 1.54, u), angle, z, t, tail, b.exp, gold, 25);
        } else if (t < 0.87) {
          emit(
            1.54,
            mix(b.start, b.stop, (t - 0.69) / 0.18),
            ringFront + 0.038,
            t,
            tail,
            b.weight,
            focused ? gold : white,
            26,
          );
        } else {
          const u = (t - 0.87) / 0.13;
          for (let d = 0; d < 4; d++) {
            const contribution = b.contribution[d];
            const theta = mix(b.stop, shorter(b.stop, contact(d)), u);
            emit(
              1.54 - 0.265 * u,
              theta,
              mix(ringFront + 0.038, 0.633, u) + 0.318 * Math.sin(Math.PI * u),
              t,
              tail,
              contribution,
              sign(contribution),
              27 + d,
            );
          }
        }
      }
    }
  }
  if (j > out.length) throw new Error("Score trace capacity exceeded");
  return j / stride;
}
