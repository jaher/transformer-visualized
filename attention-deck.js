import { percentText } from "./mask-view.mjs";
import { policy, sinkKey } from "./masks.mjs";
import { deck } from "./head-view.mjs";
import { sharing } from "./sharing.js";
import * as T from "three";
const v = (...p) => new T.Vector3(...p);
const dark = "#0c1932",
  steel = "#233b61",
  edge = "#4d628b",
  gold = "#ffd18b";
const tones = ["#50f6e3", "#66bcff", "#c894ff", "#ff84bd"];
const xy = (d) => -1.08 + 0.72 * d;

// The rails sit at the actual arc endpoints. Their token pitch is the
// pitch of the input lanes, and their scalar lights read the chosen head.
export function attentionDeck(
  model,
  l,
  tools,
  plaque,
  selection,
  matrix = false,
) {
  const { box, hit, beam, packet } = tools;
  const { rows, cache } = model.layers[l];
  const filter = policy(model.cfg.mask);
  const n = rows.length;
  const narrow = innerWidth / innerHeight < 0.76;
  const { pitch, len, span, size, center, panelX, mid } = deck(n, narrow);
  const solo = Math.floor((selection.x - 1) / 4) === l;
  const head = solo ? (selection.x - 1) % 4 : 0;
  const query =
    solo && selection.y >= 0 && selection.y < n ? selection.y : n - 1;
  const key = solo && selection.z >= 0 ? selection.z : -1;
  const tone = tones[head];
  const group = rows[query].heads[head].group;

  for (let h = 0; h < 4; h++) {
    const ax = xy(h),
      on = !solo || h === head;
    const c = on ? tones[h] : edge;
    box(ax, -0.29, 0, 0.645, 0.31, len, steel);
    box(ax, -0.135, 0, 0.612, 0.063, len, dark);
    box(ax - 0.302, -0.118, 0, 0.024, 0.019, len, c, true);
    if (on)
      packet(
        v(ax - 0.302, -0.089, -len / 2),
        v(ax - 0.302, -0.089, len / 2),
        c,
        0.43,
        0.21 * h,
        0.42,
      );
    box(ax, -0.309, len * 0.5 + 0.017, 0.691, 0.44, 0.115, dark);
    box(ax, -0.31, len * 0.5 + 0.08, 0.432, 0.092, 0.027, c, true);
    hit(
      ax,
      -0.31,
      0.66,
      0.51,
      {
        section: "Attention",
        l,
        token: query,
        head: h,
        caption: "Inspect H" + (h + 1),
      },
      len * 0.5,
      0.28,
    );
    for (let i = 0; i < n; i++) {
      const z = (i - (n - 1) / 2) * pitch;
      const selected = h === head && (query === i || key === i);
      const depth = Math.min(0.355, pitch * 0.779);
      box(ax, -0.079, z, 0.426, 0.079, depth, steel);
      box(ax, -0.027, z, 0.312, 0.036, 0.67 * depth, selected ? gold : c, true);
      box(ax, 0, z, 0.193, 0.093, 0.19, selected ? "#e4ffff" : c, true);
      hit(
        ax,
        -0.041,
        0.43,
        0.31,
        {
          section: "Attention",
          l,
          token: i,
          head: h,
          caption: "H" + (h + 1) + " · " + model.tokens[i],
        },
        z,
        depth,
      );
    }
  }
  const front = -1.536;
  box(front + 0.049, -0.432, 0, 0.168, 0.862, len + 0.12, dark);
  for (let i = 0; i < n; i++) {
    const z = (i - (n - 1) / 2) * pitch;
    const width = n === 1 ? 1.76 : pitch * 0.969;
    const current = query === i || key === i;
    const label = Array.from(model.tokens[i]);
    const text =
      n > 10
        ? String(i + 1)
        : label.length > 12
          ? label.slice(0, 11).join("") + "…"
          : model.tokens[i];
    plaque(
      text,
      current ? gold : "#d9eaff",
      front - 0.044,
      -0.116,
      z,
      width,
      Math.min(0.245, width * 0.55),
      "left",
    );
    const caption =
      "Q" +
      (i + 1) +
      " · " +
      model.tokens[i] +
      (cache[i].latent ? " · Latent → H" + (head + 1) : " · KV " + (group + 1));
    // A word is a larger target for the same twelve channel controls.
    const token = {
      section: "Attention",
      l,
      token: i,
      head,
      caption,
      key: { field: "Q", band: 0 },
    };
    const data = [cache[i].Q[head], cache[i].K[group], cache[i].V[group]];
    data.forEach((row, b) => {
      row.forEach((value, d) => {
        const y = -0.327 - b * 0.193;
        const field = "QKV"[b];
        const dz = z + width * (d - 1.5) * 0.25;
        const a = 0.24 + 0.74 * Math.abs(Math.tanh(value));
        const c = new T.Color(tones[b]).multiplyScalar(a);
        box(front - 0.052, y, dz, 0.043, 0.117, 0.194 * width, c, true);
        // Upper (+), lower (−) or centered on an exact stored zero.
        // Its span and the gap around it are part of the same target.
        const s = Math.sign(value);
        box(
          front - 0.077,
          y + s * 0.044,
          dz,
          0.011,
          0.025,
          0.161 * width,
          s === 0 ? "#eef2ff" : s > 0 ? "#90fff0" : "#ff779b",
          true,
        );
        hit(
          front - 0.052,
          y,
          0.043,
          0.17,
          {
            ...token,
            key: { field, band: d },
            caption:
              caption +
              " · " +
              field +
              " C" +
              (d + 1) +
              " · " +
              value.toFixed(5),
          },
          dz,
          0.25 * width,
        );
      });
    });
    hit(front + 0.049, -0.412, 0.168, 0.886, token, z, width);
  }
  for (let band = 0; band < 3; band++)
    plaque(
      ["Q", "K", "V"][band],
      tones[band],
      front - 0.066,
      -0.327 - band * 0.193,
      -len * 0.5 - 0.188,
      0.261,
      0.191,
      "left",
    );
  sharing(
    model,
    l,
    head,
    key >= 0 ? key : query,
    solo,
    tools,
    plaque,
    tones,
    span,
  );
  // The mask is a separate lit surface alongside the raised token bank.
  // Masked entries have exactly zero softmax mass.
  const step = size / n;
  for (const side of [-1, 1]) {
    const z = center + side * (size * 0.5 + 0.046);
    box(panelX + 0.09, mid, z, 0.316, size + 0.176, 0.075, steel);
    box(panelX - 0.071, mid, z, 0.022, size + 0.112, 0.019, tone, true);
  }
  box(panelX + 0.161, mid, center, 0.214, size + 0.105, size + 0.095, dark);
  box(
    panelX,
    mid + size * 0.5 + 0.214,
    center,
    0.201,
    0.421,
    size + 0.246,
    steel,
  );
  hit(
    panelX,
    mid + size * 0.5 + 0.214,
    0.21,
    0.45,
    {
      section: "Attention",
      l,
      token: query,
      head,
      maskSwitch: true,
      caption:
        "Switch to " + (model.cfg.mask === "Causal" ? "Window 4" : "Causal"),
    },
    center,
    size + 0.246,
  );
  const title = "H" + (head + 1) + "   " + model.cfg.mask.toUpperCase() + "  ⇄";
  plaque(
    title,
    tone,
    panelX - 0.111,
    mid + size * 0.5 + 0.208,
    center,
    size + 0.112,
    0.283,
    "left",
  );
  if (matrix) {
    for (let i = 0; i < n; i++) {
      const slide = (i - (n - 1) * 0.5) * step;
      const h = Math.min(0.16, step * 0.7);
      plaque(
        "Q" + (i + 1),
        tone,
        panelX - 0.104,
        mid - slide,
        center - size * 0.5 - 0.246,
        0.269,
        h,
        "left",
      );
      plaque(
        "K" + (i + 1),
        gold,
        panelX - 0.104,
        mid - size * 0.5 - 0.133,
        center + slide,
        Math.min(0.349, 0.93 * step),
        h,
        "left",
      );
    }
  }
  plaque(
    matrix ? "SOFTMAX  %" : n <= 5 ? "SOFTMAX  %" : "P = SOFTMAX",
    gold,
    panelX - 0.085,
    mid - size * 0.5 - (matrix ? 0.343 : 0.193),
    center,
    size,
    matrix ? 0.147 : 0.25,
    "left",
  );
  if (narrow) {
    for (const side of [-1, 1]) {
      const z = center + side * size * 0.395;
      beam(
        v(panelX + 0.018, mid + size * 0.5, z),
        v(-1.4, -2.26, z),
        0.091,
        steel,
        false,
      );
    }
  } else {
    beam(
      v(panelX, mid - 0.77, center - size * 0.5),
      v(xy(1), -0.296, len * 0.5),
      0.047,
      steel,
      false,
    );
  }
  rows.forEach(({ heads }, i) =>
    heads[head].weights.forEach((w, j) => {
      const y = mid + ((n - 1) * 0.5 - i) * step,
        z = center + (j - (n - 1) * 0.5) * step;
      const chosen = i === query && j === key;
      const strength = 0.078 + 0.81 * w;
      const anchor = sinkKey(filter, i, j);
      const c = chosen
        ? gold
        : !w
          ? j < i
            ? "#493a83"
            : "#71304e"
          : new T.Color(tone).multiplyScalar(strength);
      const height = 0.04 + Math.min(0.234, step) * w;
      box(
        panelX - height * 0.5,
        y,
        z,
        height,
        0.84 * step,
        0.84 * step,
        c,
        true,
      );
      if (w && (matrix || n <= 5)) {
        const value = percentText(w, n >= 9);
        plaque(
          value,
          chosen ? gold : "#ebffff",
          panelX - height - 0.006,
          y,
          z,
          Math.min(1.56, step * 0.755),
          Math.min(0.64, step * (matrix ? 0.535 : 0.367)),
          "left",
        );
      }
      if (anchor) {
        box(
          panelX - height - 0.008,
          y - (matrix ? 0.35 : 0.305) * step,
          z,
          0.016,
          0.075 * step,
          0.631 * step,
          gold,
          true,
        );
      }
      if (!w && (matrix || n <= 9)) {
        const k = step * 0.21,
          slope = j < i ? -k : k;
        beam(
          v(panelX - height - 0.009, y - k, z - slope),
          v(panelX - height - 0.009, y + k, z + slope),
          step * 0.049,
          j < i ? "#aa94ef" : "#d57c99",
        );
      }
      const label =
        "Q" +
        (i + 1) +
        " → K" +
        (j + 1) +
        " · " +
        (w
          ? (w * 100).toFixed(2) + "%" + (anchor ? " · Sink" : "")
          : "Masked · " + (j < i ? "Outside window" : "Future"));
      hit(
        panelX - height / 2,
        y,
        height + 0.058,
        step,
        { section: "Attention", l, token: i, key: j, head, caption: label },
        z,
        step,
      );
    }),
  );
}
