import { Box3, Vector3, Color } from "three";
// Decoder embeddings are read before any sinusoidal offset is added.
// A single scale lets the visitor compare two different tokens directly.
const rail = new Color("#3effdd"),
  negative = new Color("#ff547f");
export const nose = -14.37,
  slotHeight = 0.136;
export const laneWidth = (n) => Math.min(0.65, 4.8 / n);
export function sockets(
  model,
  z,
  y0 = 0,
  span = laneWidth(model.tokens.length),
) {
  const pitch = span * 0.384;
  const peak = Math.max(1e-10, ...model.embeddings.flat().map(Math.abs));
  return model.embeddings.map((e, token) => {
    const center = z(token);
    const at = (y, w) => new Vector3(nose - 0.003, y + y0, center + w);
    const cells = e.map((v, d) => {
      const y = (3.5 - (d % 8)) * slotHeight,
        sign = d < 8 ? -1 : 1;
      const p = at(y, sign * 0.5 * pitch);
      return {
        value: v,
        d,
        token,
        p,
        energy: Math.abs(v) / peak,
        paint: v < 0 ? negative : rail,
        box: new Box3().setFromCenterAndSize(
          p,
          new Vector3(0.006, 0.13, pitch * 0.96),
        ),
        caption: model.tokens[token] + " · E" + (d + 1) + " · " + v.toFixed(5),
        section: "Input",
        l: 0,
        head: 0,
        key: d,
      };
    });
    const box = new Box3().setFromCenterAndSize(
      at(0, 0),
      new Vector3(0.006, 8 * slotHeight, 2 * pitch),
    );
    function resolve(p) {
      const r = Math.floor((4 * slotHeight - (p.y - y0)) / slotHeight);
      const b = p.z < center ? 0 : 8;
      if (r < 0 || r >= 8) return null;
      return cells[r + b];
    }
    return { center, span, pitch, cells, box, caption: "", resolve, y0 };
  });
}

// One closed, faceted metal case with recessed shoulders. Its end plate
// is perpendicular to the token lanes. Coordinates keep their world scale.
export function stamp(socket, facet) {
  const { center, span, pitch, cells, y0 = 0 } = socket;
  const half = span * 0.5,
    bevel = Math.min(half * 0.38, 0.094);
  const dark = new Color("#56e8d7");
  const from = (x, y, z) => new Vector3(x, y + y0, z + center);
  function ring(x, inset) {
    const y = 0.722 - inset,
      z = half - inset,
      b = bevel - inset * (2 - Math.SQRT2);
    return [
      [y, z - b],
      [y - b, z],
      [-y + b, z],
      [-y, z - b],
      [-y, -z + b],
      [-y + b, -z],
      [y - b, -z],
      [y, -z + b],
    ].map(([y, z]) => from(x, y, z));
  }
  const cut = Math.min(0.045, half * 0.16);
  const x = [nose, nose + 0.073, -11.704, -11.63];
  const rings = x.map((u, i) => ring(u, i === 0 || i === 3 ? cut : 0));
  const local = (p) => [p.z - center, p.y - y0];
  for (let r = 0; r < 3; r++) {
    let a = rings[r],
      b = rings[r + 1];
    for (let j = 0; j < 8; j++) {
      const next = (j + 1) % 8,
        k = j % 2 === 0 || r !== 1 ? 8 : j === 1 || j === 5 ? 5 : 4;
      const points = [a[j], a[next], b[next], b[j]];
      const data = points.map((p) => [
        p.x + 13,
        k === 4 ? p.z - center : p.y - y0,
        half,
        k,
      ]);
      facet(points, data, dark);
    }
  }
  for (const r of [0, 3]) {
    const pts = r === 0 ? rings[r].slice().reverse() : rings[r];
    facet(
      pts,
      pts.map((p) => [...local(p), half, 6]),
      dark,
    );
  }
  for (const { p, energy, paint } of cells) {
    const c = [
      [-1, -1],
      [-1, 1],
      [1, 1],
      [1, -1],
    ];
    facet(
      c.map(
        ([s, t]) => new Vector3(p.x, p.y + s * 0.061, p.z + t * pitch * 0.49),
      ),
      c.map(([s, t]) => [t, s, energy, 7]),
      paint,
    );
  }
}
