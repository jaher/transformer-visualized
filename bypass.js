import { Color, Vector3 } from "three";
import { bypassPoint, junctions } from "./junctions.mjs";

const ink = "#101d36",
  steel = "#3a5478";
export function bypass(model, { box, led, path, seed, zone }) {
  const colors = ["#1da8ed", "#3fe7ff", "#a8ffef", "#20ecc4"];
  const joins = junctions(model).map((j) => ({
    ...j,
    section: "Residual",
    key: j.channel,
    head: 0,
    caption:
      j.name + " add · C" + (j.channel + 1) + " · Δ " + j.update.toFixed(4),
  }));
  // Picking a strand opens the update at its receiving end. Bind in
  // world space so the result stays the same from behind the stack.
  const knots = Array.from({ length: 169 }, (_, i) => {
    const x = -12 + (24 * i) / 168;
    const next = joins.find((j) => j.at >= x) ?? joins.at(-1);
    return {
      ...next,
      caption: "Skip to " + next.name + " · C" + (next.channel + 1),
    };
  });
  const lead = { segments: knots };
  for (const side of [-1, 1]) {
    for (const [lane, tone] of colors.entries()) {
      const curve = (t) => new Vector3(...bypassPoint(t, lane, side));
      path(
        curve,
        168,
        lane === 2 ? 0.051 : 0.034,
        new Color(tone).multiplyScalar(lane === 2 ? 0.85 : 0.73),
        null,
        lead,
      );
      // Six synchronized groups of light with short curved tails. The
      // vertex shader follows the same centerline as the static ribbons.
      for (let group = 0; group < 6; group++) {
        const phase = (group + 0.05 * lane + 0.3 * side) / 6;
        for (let j = 0; j <= 7; j++)
          seed(phase, lane, side, 4, j / 7, 0.126, tone);
      }
    }
    for (const {
      l,
      token,
      kind,
      at: x,
      channel,
      caption,
      rms,
      color,
    } of joins) {
      const y = 0.237;
      const z = bypassPoint((x + 12) / 24, 1.5, side)[2],
        front = z + side * 0.2;
      const w = model.encoder && kind !== "mlp" ? 0.344 : 0.448;
      // Cross-attention returns from the elevated bridge. The other
      // projections feed in from above the Q, K and V bars.
      const port = side * 3.32;
      const sign = kind === "cross" ? 1 : -1;
      const level = y + sign * 0.554;
      box(x - 0.56, level, side * 2.98, 0.25, 0.174, 0.865, ink);
      box(x - 0.56, level, port, 0.287, 0.226, 0.217, steel);
      led(x - 0.56, level, port + side * 0.115, 0.162, 0.059, 0.024, color);
      path(
        (t) => {
          const s = t * t * (3 - 2 * t);
          return new Vector3(
            x - 0.56 * (1 - s),
            level - sign * 0.18 * t * t * t,
            port + (z - port) * (2 * t - t * t),
          );
        },
        12,
        0.064,
        color,
        null,
        { section: "Residual", l, token, caption, head: 0, key: channel },
      );
      seed(x, side, z, -6, sign, 0.86, color);
      box(x, y, z, w, 0.798, 0.358, ink);
      for (const sign of [-1, 1]) {
        box(x, y + sign * 0.351, z, w + 0.052, 0.118, 0.457, steel);
        led(
          x,
          y + sign * 0.351,
          front + side * 0.033,
          w * 0.81,
          0.036,
          0.018,
          color,
        );
      }
      box(x, y, front, w - 0.01, 0.47, 0.052, steel);
      box(x, y, front + side * 0.036, w - 0.05, 0.398, 0.035, ink);
      for (const [width, height] of [
        [0.235, 0.05],
        [0.05, 0.264],
      ]) {
        led(x, y, front + side * 0.062, width, height, 0.011, color);
      }
      seed(x, y, front + side * 0.076, -5, rms, 0, color);
      zone(
        "Residual",
        l,
        x,
        y,
        front,
        w + 0.04,
        0.8,
        0.39,
        0,
        token,
        caption,
        -1,
        channel,
      );
    }
  }
}
