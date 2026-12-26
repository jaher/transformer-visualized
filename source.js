import { intersectCell } from "./reactor.mjs";
import { furnaceX, canopy, sourceCells } from "./furnace.mjs";
import { encoderArc, bridgeArc } from "./exchange.mjs";
import { Color } from "three";

const plate = "#223958",
  frame = "#294966",
  ink = "#0a172c";
const teal = "#46f7dd",
  ice = "#8ccaff",
  amber = "#ffc066";
const bright = (tone, f) => new Color(tone).multiplyScalar(f);
const pulse = (value, tone) =>
  bright(tone, 0.12 + 0.78 * Math.abs(Math.tanh(value)));
const best = (w) => w.indexOf(Math.max(...w));

// The encoder has its own raised foundation. Its residual channels leave
// space for decoder stations and its inner gates share the portal batch.
export function sourceBank(
  model,
  {
    V,
    chambers,
    frames,
    orb,
    glass,
    box,
    led,
    glow,
    line,
    path,
    plaque,
    zone,
    seed,
    register,
    colors,
  },
) {
  const { encoder } = model,
    n = encoder.tokens.length;
  const lane = (i) => -11 + (i - (n - 1) / 2) * Math.min(0.86, 5 / n);
  const depth = Math.min(0.713, 4.05 / n),
    target = model.tokens.length - 1;
  const beam = (a, b, width, c) => line(V(...a), V(...b), width, c);
  function base(x, w, tint) {
    box(x, 0.58, -11, w, 0.51, 6.85, ink);
    box(x, 0.91, -11, w - 0.24, 0.175, 6.656, plate);
    box(x, 0.254, -11, w - 0.48, 0.168, 6.285, frame);
    for (const s of [-1, 1]) {
      const z = -11 + 3.44 * s;
      led(x, 0.423, z, w - 0.054, 0.044, 0.048, bright(tint, 0.54));
      led(x, 0.844, z - 0.107 * s, w - 0.26, 0.028, 0.048, tint);
      for (const sign of [-1, 1]) {
        const u = x + w * 0.351 * sign,
          v = -11 + 2.663 * s;
        box(u, -2.04, v, w * 0.19, 4.5, 0.963, ink);
        box(u, -0.352, v, w * 0.233, 0.854, 1.3, plate);
        box(u, -4.089, v, w * 0.25, 0.634, 1.4, frame);
        led(u, -0.716, v, w * 0.241, 0.052, 1.32, bright(tint, 0.4));
        led(u, -3.899, v, w * 0.253, 0.062, 1.41, bright(tint, 0.4));
        for (const h of [-1, 1])
          led(
            u + h * w * 0.062,
            -2.372,
            v + s * 0.49,
            0.033,
            2.28,
            0.025,
            bright(tint, 0.26),
          );
      }
      for (let j = 0; j < 4; j++)
        led(
          x + (j - 1.5) * w * 0.2,
          1.009,
          z - s * 0.35,
          w * 0.165,
          0.019,
          0.063,
          bright(tint, 0.42),
        );
    }
  }
  function arch(x, tint) {
    frames.add(x, tint, 3.602, -11, 0.891);
    box(x, 3.602, -11, 0.032, 4.96, 5.9, tint, glass);
    for (const s of [-1, 1]) glow(x, 5.93, -11 + s * 2.78, 1.63, tint);
  }
  base(-12.847, 3.64, teal);
  base(11.31, 2.405, amber);
  arch(-10.696, teal);
  arch(10.18, amber);
  for (let i = 0; i < n; i++) {
    const z = lane(i),
      word = encoder.tokens[i],
      row = encoder.input[i];
    const text = Array.from(word).slice(0, 14).join("");
    box(-12.845, 2.383, z, 2.89, 1.294, depth, ink);
    led(-12.845, 3.046, z, 2.84, 0.042, 0.88 * depth, teal);
    box(-12.845, 3.093, z, 2.653, 0.038, 0.948 * depth, frame);
    plaque(text, teal, -12.845, 3.124, z, 2.55, 0.876 * depth, "up");
    // Four by four input components and the corresponding final source
    // memory record. Each output channel is the real normalized state.
    const memory = encoder.context[i];
    for (let d = 0; d < 16; d++) {
      const k = d % 4,
        r = Math.floor(d / 4);
      const dz = (k - 1.5) * depth * 0.22;
      led(
        -14.299,
        2.746 - r * 0.241,
        z + dz,
        0.051,
        0.186,
        0.166 * depth,
        pulse(row[d], row[d] < 0 ? colors[3] : teal),
      );
      led(
        10.75 + r * 0.365,
        6.982,
        z + dz,
        0.297,
        0.059,
        0.176 * depth,
        pulse(memory[d], memory[d] < 0 ? colors[3] : amber),
      );
    }
    box(-12.842, 1.467, z, 2.904, 0.27, depth, plate);
    led(-12.84, 1.63, z, 2.822, 0.035, 0.65 * depth, bright(teal, 0.62));
    box(11.3, 3.976, z, 1.746, 5.898, depth, plate);
    box(11.3, 6.907, z, 1.74, 0.087, depth, ink);
    for (const side of [-1, 1]) {
      led(11.3 + side * 0.886, 5.388, z, 0.061, 2.651, 0.193 * depth, amber);
      led(11.3 + side * 0.908, 6.894, z, 0.089, 0.11, depth, amber);
    }
    for (let r = 0; r < 5; r++)
      led(11.3, 4.183 + 0.559 * r, z, 1.776, 0.061, depth, bright(amber, 0.52));
    glow(11.3, 7.022, z, 1.091, amber);
    led(10.411, 2.864, z, 0.052, 3.143, 0.193 * depth, amber);
    led(11.3, 1.734, z, 1.78, 0.058, depth * 1.018, amber);
    // Carry each source lane below the product bank. The upper run
    // enters the next attention bank after clearing the output cylinders.
    const route = [V(-12.579, 3.068, z)];
    for (let l = 0; l < 3; l++) {
      const x = -9.6 + 7 * l;
      route.push(
        V(x + 3.3, 3.068, z),
        V(x + 3.397, 1.278, z),
        V(x + 5.609, 1.278, z),
        V(x + 5.73, 3.068, z),
      );
    }
    route.push(V(10.421, 3.068, z));
    for (let k = 1; k < route.length; k++)
      line(route[k - 1], route[k], 0.034, teal);
    for (let j = 0; j < 9; j++)
      seed(0, 3.098, z, -4, 0, 0.119 + 0.006 * j, j % 2 ? teal : ice);
    zone(
      "Encoder",
      0,
      -12.845,
      2.437,
      z,
      2.92,
      1.437,
      depth,
      0,
      target,
      "Source " + (i + 1) + " · " + word,
      -1,
      { query: i, key: best(encoder.layers[0].rows[i].heads[0].weights) },
    );
    zone(
      "Cross-attention",
      0,
      11.3,
      4.024,
      z,
      1.778,
      6.042,
      depth,
      0,
      target,
      "Memory " + (i + 1) + " · " + word,
      -1,
      { query: target, key: i },
    );
  }
  plaque("SOURCE", teal, -12.844, 0.631, -7.56, 2.92, 0.348);
  plaque("MEMORY", amber, 11.31, 0.631, -7.56, 2.116, 0.339);
  for (const side of [-1, 1])
    for (let i = 0; i < 3; i++) {
      const y = 3.266 + i * 0.126;
      const color = i === 1 ? "#d1fff4" : teal;
      path(
        (t) =>
          V(
            -10.2 + 21 * t,
            y + 0.11 * Math.sin(12 * Math.PI * t),
            -11 + side * (2.67 + 0.81 * Math.sin(6 * Math.PI * t) ** 2),
          ),
        144,
        i === 1 ? 0.052 : 0.031,
        color,
      );
      for (let j = 0; j < 11; j++)
        seed(0, y, side, -3, 0, 0.123 + i * 0.011, color);
    }
  encoder.layers.forEach(({ rows }, l) => {
    const x = -9.6 + 7 * l;
    base(x + 2.91, 6.7, teal);
    arch(x, teal);
    arch(x + 3.25, ice);
    plaque("ENCODER 0" + (l + 1), teal, x + 2.91, 0.63, -7.56, 3.8, 0.358);
    const last = rows.at(-1);
    box(x + 1.58, 2.495, -11, 2.666, 0.639, 5.92, ink);
    box(x + 1.58, 2.164, -11, 2.79, 0.136, 6.026, plate);
    led(x + 1.58, 2.064, -11, 2.74, 0.052, 5.92, teal);
    for (let h = 0; h < 4; h++) {
      const px = x + 0.626 + h * 0.645,
        tone = colors[h];
      box(px, 2.935, -11, 0.61, 0.267, 6, frame);
      led(px, 3.074, -11, 0.526, 0.044, 5.94, bright(tone, 0.48));
      for (let i = 0; i < n; i++) {
        const z = lane(i);
        led(px, 3.156, z, 0.286, 0.118, depth * 0.485, tone);
        led(px, 3.201, z, 0.126, 0.103, depth * 0.314, "#ceffff");
      }
      for (let k = 0; k < 4; k++)
        led(
          px,
          2.739 - k * 0.136,
          -8.015,
          0.542,
          0.087,
          0.053,
          pulse(last.heads[h].value[k], tone),
        );
      // The first query reads forward. The final query reads backward.
      // Each path starts at its supplying key and ends on its query.
      for (const q of n === 1 ? [0] : [0, n - 1]) {
        const weights = rows[q].heads[h].weights;
        weights.forEach((w, i) => {
          const keyZ = lane(i),
            qZ = lane(q);
          const gain = 0.38 + Math.sqrt(w) * 0.7;
          const c = bright(tone, gain);
          const curve = encoderArc(px, keyZ, qZ);
          register("encoder", l, h, q, i, w, tone, curve);
          path(curve, 20, 0.019 + 0.115 * w, c);
          seed(px, 3.226, keyZ, -1, qZ, 0.42 + 0.35 * w, c);
        });
      }
      glow(px, 3.55, -11, 3.42, tone);
      const q = h % 2 ? n - 1 : 0;
      zone(
        "Encoder",
        l,
        px,
        4.411,
        -11,
        0.639,
        4.41,
        6.14,
        h,
        target,
        "Encoder " + (l + 1) + " · H" + (h + 1),
        -1,
        { query: q, key: best(rows[q].heads[h].weights) },
      );
    }
    // The deck always displays the final source row. Route picks to
    // the source inspector even when the decoder sequence is shorter.
    const set = sourceCells(last, l, n - 1);
    chambers.push(...set);
    const anchor = furnaceX(l, 2);
    box(anchor, 1.213, -11, 2.117, 0.426, 5.57, plate);
    led(anchor, 1.203, -8.206, 2.03, 0.052, 0.039, teal);
    for (let i = 0; i < 5; i++) {
      const px = furnaceX(l, i);
      box(px, 1.475, -11, 0.399, 0.098, 5.25, ink);
      led(px, 1.449, -11, 0.405, 0.024, 5.28, i === 4 ? amber : teal);
    }
    for (const c of set) {
      const {
        x,
        y,
        z,
        h,
        w,
        depth,
        base,
        active,
        strength,
        key,
        caption,
        tint,
      } = c;
      zone(
        "Encoder MLP",
        l,
        x,
        y,
        z,
        2 * w,
        h,
        2 * depth,
        0,
        target,
        caption,
        -1,
        key,
        (ray) => intersectCell(c, ray),
      );
      if (active || strength > 0.28)
        seed(x - w, base, z, -9, h, 0.29 + strength * 0.16, tint);
    }
    const [a, b] = set.filter((c) => c.active);
    const term =
      last.product[a.d] *
      last.downWeights[b.d][a.d] *
      last.routing[last.expert];
    const hit = {
      section: "Encoder MLP",
      l,
      head: 0,
      token: target,
      key: a.key,
      caption: "N" + (a.d + 1) + " → C" + (b.d + 1) + " · " + term.toFixed(4),
    };
    for (const c of [a, b]) {
      const gap = canopy - c.tip;
      led(c.x, c.tip + 0.5 * gap, c.z, 0.048, gap, 0.048, c.tint);
      led(c.x, canopy, c.z, 0.149, 0.125, 0.135, c.tint);
      glow(c.x, c.tip, c.z, 1.74, c.tint);
    }
    path(
      (t) =>
        V(
          a.x + (b.x - a.x) * t,
          canopy + 0.78 * t * (1 - t),
          a.z + (b.z - a.z) * t,
        ),
      18,
      0.036,
      amber,
      null,
      hit,
    );
    for (let i = 0; i < 4; i++) {
      const px = furnaceX(l, i);
      const p = last.routing[i];
      if (last.routing.length === 1) {
        if (i === 1)
          plaque(
            "SiLU × Up",
            teal,
            anchor - 0.212,
            1.332,
            -8.192,
            1.535,
            0.183,
          );
        continue;
      }
      const h = 0.15 + 1.29 * p,
        y = 1.433 + h * 0.5;
      const tint = last.expert === i ? amber : "#688aa4";
      box(px, y, -8.24, 0.36, h, 0.173, ink);
      led(px, y, -8.143, 0.274, h, 0.027, tint);
      led(px, y + h * 0.5, -8.24, 0.365, 0.059, 0.176, tint);
      plaque("E" + (i + 1), tint, px, 1.333, -8.192, 0.394, 0.167);
      zone(
        "Encoder MLP",
        l,
        px,
        y,
        -8.222,
        0.365,
        h + 0.061,
        0.213,
        0,
        target,
        "Expert " +
          (i + 1) +
          (last.expert === i ? " · routed" : "") +
          " · " +
          (100 * p).toFixed(2) +
          "%",
        -1,
        a.key,
      );
    }
    plaque("↓", amber, furnaceX(l, 4), 1.334, -8.192, 0.32, 0.17);
    const query = model.layers[l].rows.at(-1).cross;
    query.heads.forEach(({ weights }, h) => {
      const xx = x + 0.52 + h * 0.77,
        color = colors[h];
      box(xx, 2.731, -7.1, 0.668, 2.51, 0.62, ink);
      box(xx, 2.92, -7.1, 0.611, 1.684, 0.67, frame);
      led(xx, 3, -6.749, 0.316, 1.58, 0.05, color);
      led(xx, 4.011, -7.1, 0.639, 0.064, 0.599, amber);
      seed(11.29, 4.069, -7.1, -2, xx, 0.229 + 0.018 * h, amber);
      const k = best(weights);
      const caption = (j) =>
        "Cross " + (l + 1) + " · H" + (h + 1) + " → K" + (j + 1);
      zone(
        "Cross-attention",
        l,
        xx,
        2.77,
        -7.1,
        0.69,
        2.63,
        0.67,
        h,
        target,
        caption(k),
        -1,
        { query: target, key: k },
      );
      weights.forEach((w, j) => {
        const shift = ((j - (n - 1) / 2) * 0.61) / n;
        seed(xx, 4.09, -7.1, 5, w, 0.28 + 0.47 * w, color, 0, shift);
        const arc = bridgeArc(xx, shift, w);
        register("cross", l, h, target, j, w, color, arc);
        const peak = j === k ? arc(15 / 24) : null;
        if (peak) {
          orb(peak.x, peak.y, peak.z, 0.159, bright(color, 1.64));
          glow(peak.x, peak.y, peak.z, 1.64, color);
        }
        path(
          arc,
          24,
          0.021 + 0.094 * w,
          bright(color, 0.48 + 0.69 * Math.sqrt(w)),
          null,
          {
            section: "Cross-attention",
            peak,
            l,
            head: h,
            token: target,
            caption: caption(j) + " · " + (w * 100).toFixed(2) + "%",
            key: { query: target, key: j },
          },
        );
      });
    });
    plaque("CROSS", amber, x + 1.638, 1.78, -6.706, 2.582, 0.337);
  });
  beam([11.3, 4.069, -7.93], [11.3, 4.069, -7.1], 0.086, amber);
  beam([11.3, 4.069, -7.1], [-9.15, 4.069, -7.1], 0.067, amber);
}
