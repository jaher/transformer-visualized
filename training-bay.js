import * as T from "three";
const v = (...p) => new T.Vector3(...p);
const blue = "#6ec7ff",
  pink = "#ff86ae",
  gold = "#ffbb6a",
  green = "#49ffd0",
  dark = "#152343",
  iron = "#283a5f",
  ink = "#0a1328";

// Every tower refers to the same word before and after a parameter
// update. Both rows use a common, zero-based probability scale.
export function trainingBay(model, layer, { box, hit, beam, packet }, plaque) {
  const t = model.lesson;
  const { current, next, target, steps } = t;
  const maximum = Math.max(...current, ...next);
  const side = 4.31;
  const spec = {
    section: "Training",
    l: 2,
    token: model.tokens.length - 1,
    head: 0,
  };
  const p = (x) => (x * 100).toFixed(2) + "%";
  box(0, -0.028, 0.225, 9, 0.11, 4.75, dark);
  for (const sign of [-1, 1]) {
    box(0, 0.205, sign * 2.046, 8.98, 0.019, 0.024, pink, true);
    box(sign * side, 0.18, -0.12, 0.37, 0.28, 4.29, iron);
    box(sign * side, 2.31, -1.908, 0.224, 4.47, 0.41, dark);
    box(sign * side, 2.31, -1.678, 0.062, 4.38, 0.037, pink, true);
    beam(
      v(sign * side, 4.53, -1.89),
      v(sign * side, 0.29, 1.71),
      0.106,
      iron,
      false,
    );
    beam(v(sign * side, 4.58, -1.795), v(sign * side, 0.28, 1.81), 0.03, blue);
  }
  // Suspended loss counter and cross-entropy readout.
  box(0, 4.56, -1.89, 8.94, 1.1, 0.43, dark);
  box(0, 4.09, -1.642, 8.86, 0.03, 0.021, iron);
  box(0, 4.97, -1.648, 8.86, 0.024, 0.028, pink, true);
  plaque(
    "STEP " + steps + " / " + t.method,
    pink,
    -2.74,
    4.661,
    -1.654,
    2.78,
    0.33,
  );
  plaque("η " + t.rate + "   T 1", gold, -2.74, 4.282, -1.654, 2.32, 0.243);
  plaque(
    "LOSS  " + t.before.toFixed(4) + " → " + t.after.toFixed(4),
    "#fdf0fe",
    1.48,
    4.68,
    -1.645,
    5.65,
    0.37,
  );
  const word = model.vocab[target];
  plaque(
    word + "   " + p(current[target]) + " → " + p(next[target]),
    green,
    1.48,
    4.315,
    -1.644,
    5.14,
    0.294,
  );
  // Upright before/after columns sit on the same output contact.
  for (let j = 0; j < 19; j++) {
    const chosen = j === target;
    const x = (j - 9) * 0.426;
    box(x, 0.421, -0.355, 0.396, 0.886, 2.65, chosen ? "#364973" : iron);
    box(
      x,
      0.379,
      1.66,
      0.398,
      0.092,
      1.78,
      chosen ? gold : iron,
      chosen,
      new T.Quaternion().setFromAxisAngle(v(1, 0, 0), Math.PI / 6),
    );
    plaque(
      model.vocab[j],
      chosen ? gold : "#c6dcf1",
      x,
      0.434,
      1.69,
      1.718,
      0.338,
      "ramp",
    );
    hit(
      x,
      0.433,
      0.405,
      0.9,
      {
        ...spec,
        key: j,
        caption: model.vocab[j] + " · " + p(current[j]) + " → " + p(next[j]),
      },
      1.682,
      1.45,
    );
    const endpoints = [];
    for (const [bank, a] of [current[j], next[j]].entries()) {
      const z = bank ? -1.24 : 0.628;
      const h = (2.788 * a) / maximum;
      const c = new T.Color(bank ? green : blue).multiplyScalar(
        chosen ? 1.2 : 0.615,
      );
      const width = chosen ? 0.361 : 0.311;
      box(x, 0.904 + h / 2, z, width, 0.105 + h, 0.41, dark);
      box(x, 0.904 + h / 2, z + 0.215, width * 0.48, h + 0.021, 0.018, c, true);
      box(
        x - width * 0.5 - 0.01,
        0.904 + h / 2,
        z,
        0.018,
        h + 0.028,
        0.09,
        c,
        true,
      );
      box(
        x,
        0.958 + h,
        z,
        width + 0.046,
        0.054,
        0.461,
        chosen ? "#ffffff" : c,
        true,
      );
      if (chosen || a > 0.6 * maximum)
        packet(
          v(x, 0.887, z + 0.23),
          v(x, 0.992 + h, z + 0.23),
          c,
          0.69,
          j * 0.75,
          0.337,
        );
      endpoints.push(v(x, 1.007 + h, z));
      hit(
        x,
        0.904 + h / 2,
        0.389,
        h + 0.323,
        {
          ...spec,
          key: j,
          caption: model.vocab[j] + " · " + p(current[j]) + " → " + p(next[j]),
        },
        z,
        0.61,
      );
    }
    const [a, b] = endpoints,
      color = chosen ? gold : next[j] >= current[j] ? green : blue;
    const hue = new T.Color(color).multiplyScalar(chosen ? 0.86 : 0.16);
    beam(a, b, chosen ? 0.043 : 0.016, hue);
    if (chosen || j % 2 === 0)
      packet(a, b, color, 0.423, j * 0.231, chosen ? 0.638 : 0.259);
    box(x, 0.035, 2.436, 0.38, 0.065, 0.125, chosen ? gold : iron, chosen);

    hit(
      x,
      0.44,
      0.407,
      0.622,
      {
        ...spec,
        key: j,
        caption: model.vocab[j] + " · " + p(current[j]) + " → " + p(next[j]),
      },
      1.982,
      0.35,
    );
  }
  box(0, -0.089, 2.513, 6.72, 0.323, 0.187, iron);
  plaque("NOW", blue, -2.611, -0.087, 2.619, 1.08, 0.29);
  plaque("TARGET   " + word, gold, -0.121, -0.087, 2.619, 3.69, 0.296);
  plaque("STEP +1", green, 2.453, -0.087, 2.619, 1.648, 0.282);
}
