import { Vector3 } from "three";
import { fitSubject } from "./head-view.mjs";
import { gateX } from "./normalization.mjs";

export const gateBase = 5.88;

// Fit the entire gate above the attention arcs. Short landscape layouts
// give the four switches a column on the left, beside the gate.
export function normView(l, w, h) {
  const center = new Vector3(gateX(l), gateBase + 1.87, 0);
  const pts = [];
  for (const x of [-0.292, 0.28])
    for (const y of [-1.972, 1.972])
      for (const z of [-3.545, 3.545]) pts.push(new Vector3(x, y, z));
  const narrow = w / h < 0.8,
    side = w >= 532 && h >= 318 && h <= 460;
  const normal = (
    narrow ? new Vector3(-1, 0.076, 0.078) : new Vector3(-1, 0.188, 0.314)
  ).normalize();
  const wide = w >= 855 && h > 618;
  const left = side ? Math.max(176, w * 0.097 + 118) : wide ? 180 : 46;
  const rightEdge = side ? w - 161 : w - (w > 760 ? 78 : 48);
  const top = side
    ? w > 750
      ? 87
      : 65
    : h <= 600
      ? 129
      : w <= 760
        ? 195
        : w < 1024
          ? 175
          : 117;
  const bottom =
    h - (side ? 101 : h <= 460 ? 144 : h <= 600 ? 174 : h * 0.04 + 175);
  return fitSubject(
    center,
    pts,
    normal,
    w,
    h,
    { left, rightEdge, top: Math.min(bottom - 84, top), bottom },
    10.43,
  );
}
