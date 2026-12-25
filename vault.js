import * as T from "three";
const v = (...p) => new T.Vector3(...p);
const dark = "#0d1c39",
  metal = "#243b61",
  ink = "#060e22",
  trim = "#547597";
const lit = "#5ed9ff",
  lavender = "#ce8aff",
  mint = "#6cffd6",
  gold = "#ffbe7a";
const lamps = ["#50f6e3", "#66bcff", "#c894ff", "#ff84bd"];

// One drawer per token and KV group. Each page owns a stack of slots.
// Four query heads plug into the memory groups actually used by the model.
export function vault(
  model,
  l,
  { box, beam, packet, hit },
  plaque,
  token,
  head,
) {
  const { cache, store } = model.layers[l];
  const latent = !!cache[0].latent;
  const groups = latent ? 1 : model.groups;
  const groupOf = (h) => Math.floor((h * groups) / 4);
  const xAt = (g) => 0.65 + (g - (groups - 1) * 0.5) * pitch;
  const pitch = groups === 4 ? 1.56 : groups === 2 ? 2.39 : 3.07;
  const left = xAt(0) - pitch / 2,
    right = xAt(groups - 1) + pitch / 2;
  const slots = store.pageSize * store.pages.length;
  const paged = model.cfg.layout === "Paged";
  const gap = 0.101,
    row = Math.min(0.648, (3.88 - gap * (store.pages.length - 1)) / slots);
  const height = row * slots + (store.pages.length - 1) * gap;
  const bottom = 0.47 + (3.88 - height) * 0.5,
    top = bottom + height;
  const wall = right - left + 1.67,
    center = 0.65 - 0.72;
  const panel = top + 0.33;
  box(center, (top + bottom) / 2, -0.71, wall, height + 0.44, 0.35, dark);
  for (const side of [-1, 1]) {
    const x = center + side * wall * 0.5;
    box(x, top * 0.5, -0.05, 0.156, top + 0.35, 1.78, metal);
    box(x, top * 0.5, 0.848, 0.041, top + 0.33, 0.027, lit, true);
    box(x, 0.05, -0.084, 0.47, 0.125, 2.06, metal);
    box(x, 0.08, 0.95, 0.36, 0.04, 0.028, lit, true);
    beam(v(x, 1, -1), v(x * 0.31, 1, -2.42), 0.105, metal, false);
    packet(v(x, 1, -1), v(x * 0.31, 1, -2.42), lit);
  }
  for (const y of [bottom - 0.106, top + 0.14]) {
    box(center, y, -0.02, wall, 0.22, 1.65, metal);
    box(center, y, 0.812, wall - 0.14, 0.024, 0.026, trim, true);
  }
  // Fan four query connectors into the chosen sharing layout.
  for (let h = 0; h < 4; h++) {
    const x = (h - 1.5) * 1.74 + 0.38;
    const col = lamps[h],
      g = groupOf(h),
      dest = xAt(g);
    const a = v(dest, panel - 0.04, 0.23),
      b = v(x, 5.5, -0.26);
    box(b.x, b.y, b.z, 1.25, 0.55, 0.57, metal);
    box(b.x, b.y - 0.223, b.z + 0.297, 1.14, 0.036, 0.026, col, true);
    plaque("HEAD " + (h + 1), col, b.x, b.y, b.z + 0.29, 1.17, 0.32);
    const on = head < 0 || h === head;
    const wire = new T.Color(col).multiplyScalar(on ? 0.86 : 0.29);
    a.x += (((h + 0.5) % (4 / groups)) - 2 / groups) * 0.14;
    beam(a, b, 0.073, ink, false);
    const shift = v(0, 0, 0.046);
    a.add(shift);
    b.add(shift);
    beam(a, b, 0.037, wire);
    if (on) packet(a, b, col, 0.52, 0.13 * h);
    hit(
      b.x,
      b.y,
      1.28,
      0.55,
      {
        section: "KV cache",
        token,
        head: h,
        l,
        caption:
          "Head " + (h + 1) + " · " + (latent ? "latent" : "group " + (g + 1)),
      },
      b.z,
      0.57,
    );
  }
  const active = head < 0 ? -1 : groupOf(head);
  for (let g = 0; g < groups; g++) {
    const x = xAt(g);
    const title = latent ? "LATENT · 4" : "K" + (g + 1) + " / V" + (g + 1);
    box(x, panel, 0.24, pitch - 0.03, 0.53, 0.89, dark);
    plaque(
      title,
      g === active ? mint : lit,
      x,
      panel,
      0.699,
      pitch - 0.08,
      0.28,
    );
    box(
      x,
      panel + 0.23,
      0.695,
      pitch - 0.16,
      0.035,
      0.02,
      g === active ? mint : trim,
      true,
    );
  }
  for (let page = 0; page < store.pages.length; page++) {
    const h = store.pageSize * row;
    const y = top - page * (h + gap) - h * 0.5;
    const tone = lamps[page];
    box(center, y, -0.458, wall - 0.06, h, 0.077, ink);
    if (paged) {
      box(
        center,
        y + h * 0.5 + 0.022,
        0.824,
        wall - 0.14,
        0.035,
        0.032,
        tone,
        true,
      );
      plaque("P" + (page + 1), tone, right + 0.55, y, 0.959, 0.47, 0.282);
      box(right + 0.498, y, 0.81, 0.73, 0.38, 0.27, metal);
    }
    for (let j = 0; j < store.pageSize; j++) {
      const i = page * store.pageSize + j;
      const sy = y + ((store.pageSize - 1) / 2 - j) * row;
      const used = i < store.count;
      const name =
        (i + 1).toString().padStart(2, "0") +
        "  " +
        (used
          ? Array.from(model.tokens[i]).slice(0, 12).join("") +
            (Array.from(model.tokens[i]).length > 12 ? "…" : "")
          : "FREE");
      plaque(
        name,
        used ? (i === token ? mint : "#bccfed") : trim,
        left - 0.72,
        sy,
        0.86,
        1.33,
        Math.min(0.31, row * 0.93),
      );
      for (let g = 0; g < groups; g++) {
        const x = xAt(g);
        const chosen = i === token && (active < 0 || active === g);
        const thickness =
          store.bits === 32 ? 1 : store.bits === 8 ? 0.72 : 0.54;
        const front = used
          ? 0.62 + (chosen ? 0.26 : 0) + thickness * 0.076
          : 0.12;
        box(
          x,
          sy,
          front - thickness * 0.5,
          pitch - 0.052,
          row * 0.9,
          thickness,
          used ? metal : dark,
        );
        box(x, sy, front + 0.022, pitch - 0.133, row * 0.767, 0.041, ink);
        if (!used) {
          box(x, sy, front + 0.055, pitch - 0.32, 0.026, 0.022, trim);
          continue;
        }
        const values = latent
          ? cache[i].latent
          : [...cache[i].K[g], ...cache[i].V[g]];
        const step = (pitch - 0.27) / (values.length + (latent ? 0 : 0.53));
        values.forEach((a, k) => {
          const d = k - (values.length - 1) * 0.5;
          const sx = x + (d + (latent ? 0 : Math.sign(d) * 0.265)) * step;
          const value = Math.abs(Math.tanh(a));
          const c = new T.Color(
            latent ? gold : k < 4 ? lit : lavender,
          ).multiplyScalar((chosen ? 1 : 0.73) * (0.133 + value));
          box(sx, sy, front + 0.069, step * 0.755, row * 0.535, 0.079, c, true);
        });
        if (chosen) {
          for (const side of [-1, 1])
            box(
              x,
              sy + row * side * 0.417,
              front + 0.092,
              pitch - 0.108,
              0.023,
              0.031,
              mint,
              true,
            );
          packet(
            v(x - pitch / 2 + 0.09, sy - row * 0.417, front + 0.12),
            v(x + pitch / 2 - 0.09, sy - row * 0.417, front + 0.12),
            mint,
            0.45,
            0,
            0.44,
          );
        }
        const label =
          "Token " +
          (i + 1) +
          " · " +
          (latent ? "latent" : "KV " + (g + 1)) +
          " · " +
          store.stride +
          " B / token";
        hit(
          x,
          sy,
          pitch - 0.026,
          row,
          {
            section: "KV cache",
            l,
            head: g * (4 / groups),
            token: i,
            caption: label + " · " + model.tokens[i],
          },
          front - thickness * 0.5,
          thickness + 0.23,
        );
      }
    }
  }
  const text =
    model.cfg.attention +
    "   " +
    model.cfg.precision +
    "   " +
    store.count +
    "/" +
    slots +
    "   " +
    store.bytes +
    " B";
  box(center, bottom - 0.31, 0.733, wall - 0.19, 0.44, 0.294, dark);
  plaque(
    text,
    gold,
    center,
    bottom - 0.306,
    0.887,
    Math.min(4.4, wall - 0.36),
    0.334,
  );
}
