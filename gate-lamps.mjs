import { stripTrack } from "./norm-motion.mjs";
import { Vector3, Box3, Color } from "three";
import { gateNames, gateX, gateResult } from "./normalization.mjs";

const paint = new Color("#72e3ff");
// Encoder gates stand on a separate deck and have a smaller clear span.
export const sourceFrame = { y: 3.602, z: -11, scale: 0.891, mlp: 3.25 };
const P = (...v) => new Vector3(...v);

// Use the same scale as the raised gate. A pair of lamps reads down
// from the centre for negative components and up for positive ones.
export function gateLamps(model, layer, site, source = false) {
  const net = source ? model.encoder : model;
  const token = net.tokens.length - 1;
  const { input, stat } = gateResult(net, layer, token, site);
  const { y, z, scale } = source ? sourceFrame : { y: 0, z: 0, scale: 1 };
  const step = 0.202 * scale;
  const peak = Math.max(
    1,
    ...input.map(Math.abs),
    ...stat.output.map(Math.abs),
  );
  const x =
    source && site === 1 ? gateX(layer) + sourceFrame.mlp : gateX(layer, site);
  const surfaces = [];
  for (const side of [-1, 1, 0]) {
    const roof = side === 0;
    const up = roof ? P(1, 0, 0) : P(0, 1, 0);
    const normal = roof ? P(0, 1, 0) : P(side, 0, 0);
    const right = up.clone().cross(normal);
    const point = P(
      x + side * 0.194 * scale,
      y + (roof ? 3.116 : 2.92) * scale,
      z,
    );
    for (const sign of [-1, 1]) {
      const base = z + sign * 1.955 * scale;
      const origin = point.clone();
      origin.z = base;
      const half = (roof ? 0.126 : 0.129) * scale;
      const width = 8 * step;
      const box = new Box3().setFromCenterAndSize(
        origin,
        roof ? P(2 * half, 0, width) : P(0, 2 * half, width),
      );
      const lamps = Array.from({ length: 8 }, (_, i) => {
        const d = sign < 0 ? i : i + 8;
        const center = origin.clone();
        center.z += step * (i - 3.5);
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
            (origin[roof ? "y" : "x"] - ray.origin[roof ? "y" : "x"]) /
            ray.direction[roof ? "y" : "x"]
          );
        },
        resolve(p) {
          return lamps[
            Math.min(7, Math.max(0, Math.floor((p.z - box.min.z) / step)))
          ];
        },
      });
    }
  }
  return surfaces;
}
export function mountGates(model, layer, facet, boxes, source = false) {
  const paths = [[], []];
  for (const site of [0, 1])
    for (const surface of gateLamps(model, layer, site, source)) {
      for (const lamp of surface.lamps) {
        facet(lamp.vertices, lamp.values, paint);
        paths[site].push(stripTrack(lamp, surface.normal));
      }
      boxes.push(surface);
    }
  return paths;
}
