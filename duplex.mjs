import { Vector3 } from "three";
import { fitSubject } from "./head-view.mjs";
// Fit the stack pair and the peaks of the bridges as a single assembly.
export function twinView(w, h) {
  const portrait = w / h < 0.94;
  // Lift the camera on short landscape screens so dense source
  // records do not project onto the very same pixel.
  const v = Math.max(0, Math.min(1, (440 - h) / 120));
  const high = v * v * (3 - 2 * v);
  const normal = (
    portrait
      ? new Vector3(-44, 65, 1.2)
      : new Vector3(-16.92 + 9.42 * high, 30 + 27.5 * high, 36)
  ).normalize();
  const center = new Vector3(-1, 0, -5.2);
  const points = [];
  function bounds(l, r, b, t, front, back) {
    for (const x of [l, r])
      for (const y of [b, t])
        for (const z of [front, back])
          points.push(new Vector3(x, y, z).sub(center));
  }
  bounds(-14.72, 12.53, 0.34, 7.05, -14.43, -7.51);
  bounds(-14.45, 12.3, -4.41, 0.4, -14.03, -7.86);
  bounds(-9.41, 7.75, 1.1, 8.35, -6.6, -4.13);
  bounds(-14.81, 16.32, -4.41, 3.25, -4.29, 4.53);
  bounds(-11.85, 10, 3, 6.4, -4.29, 3.72);
  bounds(12.18, 16.22, 1.6, 5.09, -3.16, 3.16);
  const stripY = h >= 461 && h <= 740 && w <= 760 ? (h <= 600 ? 143 : 202) : 0;
  const short = h <= 460;
  const top = stripY
    ? stripY + 22
    : portrait && w >= 840
      ? 0.128 * h + 158
      : short
        ? 67
        : h <= 620
          ? 132
          : w < 840
            ? Math.max(0.12 * h + 151, 193)
            : w < 1170
              ? 140
              : 137;
  const lower = w < 761 ? 0.02 * h + 104 : 0.04 * h + 115;
  const bottom =
    h - (short ? 96 : lower + (portrait && h > 620 && !stripY ? 54 : 0));
  const left = w >= 1170 ? 171 : w > 850 ? 156 : w <= 600 ? 32 : 58;
  const rightEdge = w - (w <= 760 ? 43 : Math.max(77, 0.03 * w + 45));
  const envelope = points.map((p) => p.clone().add(center));
  return {
    envelope,
    stripY,
    ...fitSubject(
      center,
      points,
      normal,
      w,
      h,
      { left, rightEdge, top, bottom },
      32,
    ),
  };
}
