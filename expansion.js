import { feeds } from "./gating.mjs";
import { banks, cylinders, rail, intersectCell } from "./reactor.mjs";
import { cellMesh } from "./alloy.mjs";

export function expansion(
  model,
  finish,
  clippers,
  { pipes, box, led, plaque, zone, glow, path, seed },
) {
  const all = [];
  for (const [l, { rows }] of model.layers.entries()) {
    const token = rows.length - 1;
    const row = rows[token];
    const cells = cylinders(row, l, token);
    all.push(...cells);
    const navy = "#14243e",
      steel = "#2e4063";
    banks.forEach(([, label, tint], b) => {
      const x = rail(l, b);
      for (const sign of [-1, 1]) {
        box(
          x,
          sign > 0 ? 0.764 : -0.488,
          0,
          0.563,
          sign > 0 ? 0.342 : 0.136,
          6.45,
          steel,
        );
        led(x, sign > 0 ? 0.637 : -0.456, 0, 0.584, 0.032, 6.51, tint);
      }
      const text = b === 2 ? "SiLU×U" : label.toUpperCase();
      box(x, 0.832, 3.28, 0.634, 0.303, 0.145, navy);
      plaque(text, tint, x, 0.832, 3.354, 0.619, 0.202);
      glow(x, 1.36, 1.69, 2.77, tint);
      glow(x, -1.26, -1.63, 2.31, tint);
      zone("Feed-forward", l, x, 0.832, 3.3, 0.634, 0.3, 0.16, 0, token, label);
    });
    for (const c of cells) {
      const {
        x,
        y,
        z,
        h,
        side,
        depth,
        w,
        base,
        strength,
        tint,
        key,
        caption,
        active,
      } = c;
      zone(
        "Feed-forward",
        l,
        x,
        y,
        z,
        2 * w,
        h,
        2 * depth,
        0,
        token,
        caption,
        -1,
        key,
        (ray) => intersectCell(c, ray),
      );
      if (active || strength > 0.34)
        seed(x - w, base, z, -9, h * side, 0.29 + 0.17 * strength, tint);
    }
    pipes[l] = feeds(row, l, cells);
    for (const { kind, point, tint, key, caption, b } of pipes[l]) {
      if (!kind) continue;
      const hit = { section: "Feed-forward", l, head: 0, token, key, caption };
      const segments = [0, 1, 16, 18][kind];
      path(point, segments, [0, 0.032, 0.027, 0.024][kind], tint, null, hit);
      if (kind === 1) {
        const port = point(b < 2 ? 1 : 0);
        led(port.x, port.y, port.z, 0.145, 0.113, 0.144, tint);
      }
    }
    if (row.routing.length > 1) {
      row.routing.forEach((p, index) => {
        const x = rail(l, index),
          z = 3.39;
        const selected = index === row.expert;
        const tint = selected ? "#ffc15f" : "#667196";
        const h = 0.21 + 1.55 * p;
        const y = 3.62 + h * 0.5;
        box(x, y, z, 0.57, h, 0.47, steel);
        led(x, y, z + 0.245, 0.43, h, 0.016, tint);
        led(x, y + h * 0.5, z, 0.5, 0.068, 0.43, tint);
        plaque("E" + (index + 1), tint, x, 3.492, 3.63, 0.51, 0.23);
        box(x, 3.49, z, 0.57, 0.245, 0.469, navy);
        zone(
          "Feed-forward",
          l,
          x,
          y,
          z,
          0.587,
          h + 0.078,
          0.49,
          0,
          token,
          "Expert " +
            (index + 1) +
            (selected ? " · routed" : "") +
            " · " +
            (p * 100).toFixed(2) +
            "%",
        );
      });
    }
    zone(
      "Feed-forward",
      l,
      rail(l, 1.5),
      0,
      0,
      2.672,
      1.1,
      6.51,
      0,
      token,
      row.routing.length === 1 ? "SwiGLU" : "Expert " + (row.expert + 1),
    );
  }
  return cellMesh(all, finish, clippers);
}
