import * as T from "three";
const v = (...p) => new T.Vector3(...p);
const green = "#5cf5ce",
  blue = "#6bd8ff",
  gold = "#ffbb67",
  rose = "#ff7eaf",
  violet = "#bc8aff",
  ink = "#0f213c",
  metal = "#344c70";

// Heights at the junctions use a common linear scale for all 16 channels.
// Interpolation is only for showing flow between consecutive additions.
export function residual(
  model,
  l,
  { box, beam, packet, strand, hit },
  plaque,
  token,
  index,
) {
  const row = model.layers[l].rows[token];
  const x = l ? model.layers[l - 1].rows[token].output : model.input[token];
  const selected = Math.max(0, index);
  const joins = [
    [-3.95, "INPUT", x, blue],
    [row.cross ? -1.73 : -0.93, "SELF", row.selfResidual, gold, row.attention],
    ...(row.cross
      ? [[0.69, "CROSS", row.residual, rose, row.cross.update]]
      : []),
    [3.21, "MLP", row.output, violet, row.down],
  ];
  const scale =
    1.33 / Math.max(...joins.flatMap((j) => j[2].map(Math.abs)), 0.01);
  const center = 2.39,
    y = (v) => center + scale * v;
  box(0, 0.25, 0, 9.09, 0.39, 4.51, ink);
  box(0, 0.457, -0.032, 9.01, 0.036, 4.36, metal);
  for (const sign of [-1, 1]) {
    box(0, 0.54, sign * 2.163, 9.12, 0.181, 0.115, ink);
    box(0, 0.632, sign * 2.163, 9.12, 0.019, 0.044, blue, true);
    beam(
      v(sign * 4, 0.23, -1.9),
      v(sign * 2, 1.15, -2.97),
      0.157,
      metal,
      false,
    );
  }
  // Sixteen luminous leads at the front select the exact channel.
  for (let d = 0; d < 16; d++) {
    const chosen = d === selected,
      px = (d - 7.5) * 0.546,
      z = 1.97 - d * 0.262;
    const tone = chosen ? green : blue;
    const label =
      "Channel " +
      (d + 1) +
      " · " +
      x[d].toFixed(3) +
      " → " +
      row.output[d].toFixed(3);
    const spec = {
      l,
      token,
      head: 0,
      section: "Residual",
      key: d,
      caption: label,
    };
    box(px, 0.421, 2.394, 0.504, 0.562, 0.42, chosen ? green : metal, chosen);
    plaque(String(d + 1).padStart(2, "0"), tone, px, 0.42, 2.612, 0.475, 0.32);
    hit(px, 0.421, 0.537, 0.69, spec, 2.39, 0.54);
    box(0, 0.487, z, 8.77, 0.021, 0.024, ink);
    for (const s of [-1, 1]) {
      const end = s === 1 ? row.output[d] : x[d],
        sx = s * 4.48,
        py = y(end);
      box(sx, (py + 0.49) / 2, z, 0.134, py - 0.45, 0.219, ink);
      box(sx, py, z, 0.196, 0.099, 0.211, tone, true);
      box(
        sx - 0.08,
        (py + 0.58) / 2,
        z,
        0.022,
        py - 0.58,
        0.035,
        chosen ? green : metal,
        true,
      );
      hit(sx, py - 0.062, 0.239, 0.351, spec, z, 0.237);
    }
    for (const sign of [-1, 1]) {
      const borderX = sign * 4.472;
      box(borderX, center, z, 0.138, 0.022, 0.19, metal, true);
    }
    const path = [v(-4.47, y(x[d]), z)];
    joins.forEach(([jx, name, output, color, delta], j) => {
      const py = y(output[d]);
      const end = v(jx, py, z);
      const start = path.at(-1);
      const gap = jx - start.x;
      const curve = new T.CubicBezierCurve3(
        start,
        start.clone().add(v(gap * 0.43, 0, 0)),
        end.clone().sub(v(gap * 0.43, 0, 0)),
        end,
      );
      path.push(
        ...curve.getPoints(Math.max(2, Math.round(gap * 3.5))).slice(1),
      );
      box(
        jx,
        py,
        z,
        chosen ? 0.159 : 0.094,
        chosen ? 0.159 : 0.094,
        chosen ? 0.166 : 0.101,
        chosen ? "#ffffff" : new T.Color(color).multiplyScalar(0.44),
        true,
      );
      hit(jx, py, 0.216, 0.205, spec, z, 0.19);
      if (chosen && delta) {
        const origin = v(jx - 1.47, y(joins[j - 1][2][d]), z - 0.84);
        beam(origin, v(origin.x, 0.54, origin.z), 0.057, metal, false);
        box(origin.x, 0.62, origin.z, 0.18, 0.083, 0.19, color, true);
        const add = new T.CubicBezierCurve3(
          origin,
          origin.clone().add(v(0.55, 0, 0.11)),
          end.clone().sub(v(0.45, 0, 0.14)),
          end,
        );
        strand(add.getPoints(15), 0.062, color, 0.81, d * 0.371);
        box(origin.x, origin.y, origin.z, 0.167, 0.219, 0.148, color, true);
      }
    });
    for (let j = 1; j <= 4; j++)
      path.push(v(3.21 + (j * 1.25) / 4, y(row.output[d]), z));
    // The selected values are bright even when the other strands converge.
    const tint = new T.Color(green).lerp(new T.Color(blue), d / 15);
    strand(
      path,
      chosen ? 0.072 : 0.029,
      chosen ? green : tint.multiplyScalar(0.39),
      0.19 + (d % 4) * 0.017,
      d * 0.439,
    );
    if (chosen) {
      path.forEach((a, j) => {
        if (j % 2 === 0) hit(a.x, a.y, 0.24, 0.188, spec, a.z, 0.19);
      });
    }
  }
  // Junction readouts share the same selection as the tensor inspector.
  joins.forEach(([jx, name, out, c, delta], j) => {
    const px = joins.length === 4 ? (j - 1.5) * 2.24 : (j - 1) * 2.94;
    const marker = y(out[selected]),
      depth = 1.97 - selected * 0.262;
    const pad = v(px, 4.12, -1.98);
    box(px, 4.461, -2.034, 2.149, 1.044, 0.203, ink);
    box(px, 4.968, -1.911, 2.1, 0.035, 0.088, c, true);
    box(px, 2.22, -2.227, 0.091, 3.99, 0.125, metal);
    const amount = delta
      ? (delta[selected] >= 0 ? "+" : "") + delta[selected].toFixed(4)
      : "CH " + (selected + 1);
    plaque(name + " " + amount, c, px, 4.672, -1.922, 2.014, 0.272);
    plaque(out[selected].toFixed(4), "#effdff", px, 4.262, -1.922, 1.86, 0.382);
    const terminal = v(jx, marker, depth);
    beam(pad, terminal, 0.013, c);
    packet(pad, terminal, c, 0.42, j * 0.21, 0.387);
  });
}
