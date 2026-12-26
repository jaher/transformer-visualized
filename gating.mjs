import { Color, Vector3 } from "three";
import { rail } from "./reactor.mjs";
import { stride, stepsPerPulse } from "./exchange.mjs";

const vec = (...v) => new Vector3(...v);
export function arc(a, b, lift = 0, depth = 0) {
  return (t, to = vec()) => {
    to.copy(a).lerp(b, t);
    to.y += lift * 4 * t * (1 - t);
    if (depth) to.z += depth * Math.sin(t * Math.PI);
    return to;
  };
}
const silu = (x) => x / (1 + Math.exp(-x));
export function signal(c, value, point, start, end, kind = 0, caption) {
  return {
    b: c.b,
    d: c.d,
    value,
    tint: new Color(c.tint),
    point,
    start,
    end,
    kind,
    active: c.active,
    key: c.key,
    caption: caption ?? c.caption,
    // A saturating scale keeps both faint and large activations visible.
    energy: Math.sqrt(Math.tanh(Math.abs(value))),
  };
}
// The product's output lead carries a single routed term. Its destination
// is computed from the sum of all 32 terms, including the unlit ones.
export function feeds(row, l, cells) {
  const moe = row.routing.length > 1;
  const pipes = [];
  if (moe) {
    const j = row.expert,
      p = row.routing[j];
    for (const b of [0, 1]) {
      const inlet = arc(
        vec(rail(l, j), 3.59, 3.322),
        vec(rail(l, b), 0.984, 3.322),
        0,
        0.19,
      );
      pipes.push(
        signal(
          { b, d: j, tint: "#ffc15f", active: true, key: -1 },
          p,
          inlet,
          0,
          0.167,
          3,
          "Expert " + (j + 1) + " · " + (100 * p).toFixed(2) + "%",
        ),
      );
    }
  }
  for (const c of cells) {
    const { x, base, tip, z, w, b } = c;
    // Follow the luminous edge, then sweep across the cap to the pin.
    const track = (q, to = vec()) => {
      const u = (b < 2 ? q : 1 - q) * 1.1;
      return to.set(
        x - 0.96 * w * Math.min(1, Math.max(0, 11 - 10 * u)),
        base + (tip - base) * Math.min(u, 1),
        z,
      );
    };
    const [a, t] =
      b < 2 ? [moe ? 0.167 : 0, 0.332] : b === 2 ? [0.519, 0.7] : [0.822, 1];
    pipes.push(signal(c, c.value, track, a, t));
  }
  for (const side of [1, -1]) {
    const group = cells.filter((c) => c.active && c.side === side);
    const level = side > 0 ? 3.285 : -2.787;
    const pads = group.map((c) => vec(c.x, level, c.z));
    group.forEach((c, i) => {
      const v = vec(c.x, c.tip, c.z);
      pipes.push(
        signal(
          c,
          c.value,
          i < 2 ? arc(v, pads[i]) : arc(pads[i], v),
          i < 2 ? 0.332 : i === 2 ? 0.493 : 0.786,
          i < 2 ? 0.389 : i === 2 ? 0.519 : 0.822,
          1,
        ),
      );
    });
    const [g, u, p, d] = group;
    const term = p.value * row.downWeights[d.d][p.d] * row.routing[row.expert];
    const label = "N" + (p.d + 1) + " → C" + (d.d + 1) + " · ";
    pipes.push(
      signal(
        g,
        silu(g.value),
        arc(pads[0], pads[2], side > 0 ? 0.423 : -0.104),
        0.389,
        0.493,
        2,
        "SiLU · " + silu(g.value).toFixed(4),
      ),
    );
    pipes.push(
      signal(
        u,
        u.value,
        arc(pads[1], pads[2], side > 0 ? 0.161 : -0.045),
        0.389,
        0.493,
        2,
      ),
    );
    pipes.push(
      signal(
        p,
        term,
        arc(pads[2], pads[3], side > 0 ? 0.35 : -0.11),
        0.57,
        0.786,
        2,
        label + term.toFixed(4),
      ),
    );
  }
  return pipes;
}

const cursor = vec();
// Keep signed values in the GPU buffer. Color identifies the operation,
// light intensity carries magnitude, and a red base marks each negative.
export function charge(frame, pipes, output, sourcePipes) {
  const { step, phase } = frame;
  if (
    (step.source && !sourcePipes) ||
    step.section !== "Feed-forward" ||
    step.skip >= step.tokens.length
  )
    return 0;
  let k = 0;
  const bank = step.source ? sourcePipes : pipes;
  for (const {
    start,
    end,
    b,
    d,
    kind,
    value,
    point,
    tint,
    energy,
    active,
  } of bank[step.layer]) {
    const t = (phase - start) / (end - start);
    if (t < 0 || t >= 1 || energy === 0) continue;
    const bright = kind !== 0 || active;
    const trail = bright ? 0.196 : 0.145;
    for (let i = 0; i < stepsPerPulse; i++) {
      const a = i / (stepsPerPulse - 1);
      const u = t - a * trail;
      if (u < 0) break;
      point(u, cursor);
      const fade = Math.min(1, t * 10, (1 - t) * 10);
      const power =
        (bright ? 1.37 : 0.638) * energy * fade * (1 - 0.81 * a) ** 2;
      output[k++] = cursor.x;
      output[k++] = cursor.y;
      output[k++] = cursor.z;
      output[k++] = -8;
      output[k++] =
        (bright ? 0.78 : 0.425) * (1 - 0.345 * a) * (0.63 + 0.37 * energy);
      output[k++] = u;
      output[k++] = value;
      output[k++] = tint.r * power;
      output[k++] = tint.g * power;
      output[k++] = tint.b * power;
      output[k++] = b;
      output[k++] = d;
      output[k++] = kind;
    }
  }
  if (k > output.length)
    throw new Error("Feed-forward pulse capacity exceeded");
  return k / stride;
}
