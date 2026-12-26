import { Vector3 } from "three";
import { banks } from "./reactor.mjs";
import { arc, signal } from "./gating.mjs";
import { furnaceX, canopy } from "./furnace.mjs";

const vec = (...v) => new Vector3(...v);
const cap = (c) => vec(c.x, c.tip, c.z);
const tap = (c) => vec(c.x, canopy, c.z);
export function sourceWire(a, b) {
  return arc(tap(a), tap(b), 0.195);
}
export const expertHeight = (p) => 0.15 + 1.29 * p;

// At the front of each product, gate and up converge at the foot
// of its column. The selected term carries the same routed weight
// as the inspector. Only the down column carries the completed sum.
export function ignite(row, l, cells) {
  const feeds = [];
  const [a, b] = cells.filter((c) => c.active);
  const routed = row.routing.length > 1;
  if (routed) {
    const d = row.expert;
    const x = furnaceX(l, d),
      p = row.routing[d];
    feeds.push(
      signal(
        { b: 4, d, active: true, tint: "#ffc066" },
        p,
        arc(vec(x, 1.433 + expertHeight(p), -8.12), vec(x, 1.433, -8.12)),
        0,
        0.12,
        3,
      ),
    );
  }
  for (const c of cells) {
    const { x, z, base, tip, d } = c;
    const product = c.b === 2;
    const face = z + 0.974 * c.depth;
    const rise = vec(x, base + 0.28, face);
    if (product) {
      for (const j of [0, 1]) {
        const faceX = x + (j ? 1 : -1) * 0.159;
        const sensor = vec(faceX, base + 0.025, z + 0.245);
        const knot = vec(faceX, base + 0.188, z + 0.245);
        const [key, , tint] = banks[j],
          v = row[key][d];
        const relay = { b: j, tint, d, active: c.active };
        feeds.push(
          signal(relay, v, arc(sensor, knot), routed ? 0.12 : 0, 0.225),
        );
        feeds.push(
          signal(
            relay,
            j ? v : v / (1 + Math.exp(-v)),
            arc(knot, rise, 0, 0.039),
            0.225,
            0.367,
            4,
          ),
        );
      }
    }
    const track = (q, to = vec()) => {
      const t = (product ? q : 1 - q) * 1.25;
      return to.set(
        x,
        rise.y + (tip - rise.y) * Math.min(1, t),
        z + (face - z) * Math.min(1, 5 - 4 * t),
      );
    };
    feeds.push(
      signal(c, c.value, track, product ? 0.367 : 0.836, product ? 0.555 : 1),
    );
  }
  const term = a.value * row.downWeights[b.d][a.d] * row.routing[row.expert];
  feeds.push(signal(a, a.value, arc(cap(a), tap(a)), 0.555, 0.613, 1));
  feeds.push(signal(a, term, sourceWire(a, b), 0.613, 0.78, 2));
  feeds.push(signal(b, b.value, arc(tap(b), cap(b)), 0.78, 0.836, 1));
  return feeds;
}
