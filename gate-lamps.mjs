import { stripTrack } from "./norm-motion.mjs";
import { Vector3, Box3, Color } from "three";
import { gateNames, gateX, gateResult } from "./normalization.mjs";

const paint = new Color("#72e3ff");
// Encoder gates stand on a separate deck and have a smaller clear span.
export const sourceFrame = { y: 3.602, z: -11, scale: 0.891, mlp: 3.25 };
// Center the bridge gate below its four retrieval arcs.
export const crossFrame = (l) => ({
  x: gateX(l) + 1.675,
  y: 0.112,
  z: -5.56,
  scale: 0.595,
});
const P = (...v) => new Vector3(...v);

// Use the same scale as the raised gate. A pair of lamps reads down
// from the centre for negative components and up for positive ones.
export function gateLamps(model, layer, site, source = false) {
  const net = source ? model.encoder : model;
  const token = net.tokens.length - 1;
  const { input, stat } = gateResult(net, layer, token, site);
  const across = site === 2 && !source;
  const frame = across
    ? crossFrame(layer)
    : source
      ? sourceFrame
      : { y: 0, z: 0, scale: 1 };
  const { y, z, scale } = frame;
  const span = across ? "x" : "z";
  const step = 0.202 * scale;
  const peak = Math.max(
    1,
    ...input.map(Math.abs),
    ...stat.output.map(Math.abs),
  );
  const x = across
    ? frame.x
    : source && site === 1
      ? gateX(layer) + sourceFrame.mlp
      : gateX(layer, site);
  // Local X is normal to the glass. Channels increase along the
  // horizontal tangent, including on the rotated cross-attention gate.
  const local = (a, b, c) => (across ? P(c, b, -a) : P(a, b, c));
  const surfaces = [];
  for (const side of [-1, 1, 0]) {
    const roof = side === 0;
    const up = roof ? local(1, 0, 0) : P(0, 1, 0);
    const normal = roof ? P(0, 1, 0) : local(side, 0, 0);
    const direction = roof ? "y" : across ? "z" : "x";
    const right = up.clone().cross(normal);
    const point = local(
      side * 0.194 * scale,
      (roof ? 3.116 : 2.92) * scale,
      0,
    ).add(P(x, y, z));
    for (const sign of [-1, 1]) {
      const origin = point.clone();
      origin[span] += sign * 1.955 * scale;
      const half = (roof ? 0.126 : 0.129) * scale;
      const width = 8 * step;
      const box = new Box3().setFromCenterAndSize(
        origin,
        across
          ? roof
            ? P(width, 0, 2 * half)
            : P(width, 2 * half, 0)
          : roof
            ? P(2 * half, 0, width)
            : P(0, 2 * half, width),
      );
      const lamps = Array.from({ length: 8 }, (_, i) => {
        const d = sign < 0 ? i : i + 8;
        const center = origin.clone();
        center[span] += step * (i - 3.5);
        const before = input[d],
          after = stat.output[d];
        const vertices = [],
          values = [];
        for (const [a, b] of [
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ]) {
          vertices.push(
            center
              .clone()
              .addScaledVector(right, a * 0.5 * step)
              .addScaledVector(up, b * half),
          );
          values.push([a, b, before / peak, 12 + after / peak]);
        }
        return {
          center,
          vertices,
          values,
          before,
          after,
          caption:
            (source ? "Encoder · " : "") +
            gateNames[site] +
            " · C" +
            (d + 1) +
            " · " +
            before.toFixed(4) +
            " → " +
            after.toFixed(4),
          section: source ? "Encoder norm" : "Normalization",
          token: source ? model.tokens.length - 1 : token,
          l: layer,
          head: 0,
          key: source
            ? { site, channel: d, query: token }
            : { site, channel: d },
        };
      });
      surfaces.push({
        lamps,
        box,
        normal,
        caption: "",
        contact(ray) {
          if (ray.direction.dot(normal) >= 0) return Infinity;
          return (
            (origin[direction] - ray.origin[direction]) /
            ray.direction[direction]
          );
        },
        resolve(p) {
          return lamps[
            Math.min(
              7,
              Math.max(0, Math.floor((p[span] - box.min[span]) / step)),
            )
          ];
        },
      });
    }
  }
  return surfaces;
}
export function mountGates(model, layer, facet, boxes, source = false) {
  const paths = [[], []];
  if (model.encoder && !source) paths.push([]);
  for (const site of paths.keys())
    for (const surface of gateLamps(model, layer, site, source)) {
      for (const lamp of surface.lamps) {
        facet(lamp.vertices, lamp.values, paint);
        paths[site].push(stripTrack(lamp, surface.normal));
      }
      boxes.push(surface);
    }
  return paths;
}
