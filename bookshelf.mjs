import { Box3, Vector3, Color } from "three";
import { sourceLane, sourceWidth } from "./source-rack.mjs";

const amber = new Color("#ffc066"),
  rose = new Color("#ff507d");
export const centerX = 11.3,
  roof = 7.011,
  span = 0.857,
  floor = 1.056;
const pitch = 0.308;
export const shelf = (d) => 6.425 - pitch * d;
const vec = (...v) => new Vector3(...v);
const box = (p, ...size) => new Box3().setFromCenterAndSize(p, vec(...size));
const corners = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
];

// Each output component has one roof contact and a strip on either wall.
// The same peak, sign and numerical value drive all three surfaces.
export function records({ encoder, tokens }) {
  const n = encoder.tokens.length,
    depth = sourceWidth(n);
  const max = Math.max(...encoder.context.flat().map(Math.abs), 1e-10);
  return encoder.context.map((values, i) => {
    const z = sourceLane(i, n);
    const word = encoder.tokens[i];
    const token = tokens.length - 1;
    const caption = "Memory " + (i + 1) + " · " + word;
    const base = {
      section: "Cross-attention",
      head: 0,
      l: 0,
      token,
      caption,
      key: { query: token, key: i },
    };
    const cells = values.map((value, d) => {
      const x = centerX + (Math.floor(d / 4) - 1.5) * 0.381;
      const dz = ((d % 4) - 1.5) * 0.213 * depth;
      const p = vec(x, roof, z + dz);
      return {
        ...base,
        p,
        value,
        d,
        energy: Math.abs(value) / max,
        tint: value < 0 ? rose : amber,
        box: box(p, 0.377, 0.01, 0.211 * depth),
        caption: caption + " · C" + (d + 1) + " · " + value.toFixed(5),
        key: { ...base.key, channel: d },
      };
    });
    const walls = [-1, 1].map((sign) =>
      cells.map((c) => ({
        ...c,
        box: box(
          vec(centerX, shelf(c.d), z + sign * 0.5 * depth),
          1.42,
          pitch,
          0.008,
        ),
      })),
    );
    const bounds = box(
      vec(centerX, 0.5 * (floor + roof), z),
      2 * span,
      roof - floor,
      depth,
    );
    function resolve(p) {
      const x = p.x - centerX,
        w = (p.z - z) / depth;
      if (p.y >= roof - 1e-5) {
        const a = Math.floor(x / 0.381 + 2),
          b = Math.floor(w / 0.213 + 2);
        if (a >= 0 && a < 4 && b >= 0 && b < 4) return cells[4 * a + b];
      }
      if (Math.abs(w) > 0.4999 && Math.abs(x) < 0.71) {
        const d = Math.round((shelf(0) - p.y) / pitch);
        if (d >= 0 && d < 16) return walls[w > 0 ? 1 : 0][d];
      }
      return base;
    }
    // In a wide overview the gap between two roofs can occupy less
    // than a pixel. Split it at the midpoint without enlarging the walls.
    const rim = {
      box: box(vec(centerX, roof, z), 2 * span, 0.00001, Math.min(0.86, 5 / n)),
      resolve,
      caption,
    };
    return { z, depth, cells, box: bounds, rim, resolve, caption };
  });
}

export function shelve({ cells, z, depth }, facet) {
  const x = centerX;
  // The face shader uses distance, so increasing the source length
  // never stretches the edge strips or changes their line width.
  const h = depth * 0.5 - 0.008,
    bevel = Math.min(0.094, h * 0.48);
  const ring = [
    [span, h - bevel],
    [span - bevel, h],
    [-span + bevel, h],
    [-span, h - bevel],
    [-span, -h + bevel],
    [-span + bevel, -h],
    [span - bevel, -h],
    [span, -h + bevel],
  ];
  for (let i = 0; i < 8; i++) {
    const a = ring[i],
      b = ring[(i + 1) % 8];
    const points = [
      [a, floor],
      [a, roof - 0.008],
      [b, roof - 0.008],
      [b, floor],
    ];
    const len = Math.hypot(a[0] - b[0], a[1] - b[1]);
    facet(
      points.map(([[u, v], y]) => vec(x + u, y, z + v)),
      points.map(([e, y]) => [e === a ? 0 : len, y, len, 9]),
      amber,
    );
  }
  for (const y of [floor, roof - 0.008]) {
    const order = y === floor ? ring : ring.slice().reverse();
    facet(
      order.map(([u, v]) => vec(x + u, y, z + v)),
      order.map(([u, v]) => [v, u, h, 6]),
      amber,
    );
  }
  for (const c of cells) {
    const params = corners.map(([u, v]) => [u, v, c.energy, 7]);
    facet(
      corners.map(([u, v]) =>
        vec(c.p.x + 0.18 * u, roof, c.p.z - 0.1 * depth * v),
      ),
      params,
      c.tint,
    );
    for (const sign of [-1, 1]) {
      facet(
        corners.map(([u, v]) =>
          vec(
            x + sign * 0.71 * u,
            shelf(c.d) + 0.154 * v,
            z + sign * depth * 0.5,
          ),
        ),
        params,
        c.tint,
      );
    }
  }
}
