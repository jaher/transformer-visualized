import { Box3, Vector3 } from "three";
import { deck, fitSubject, railLift } from "./head-view.mjs";

// The mask is mounted on the same bank as the beams, facing along −X.
// Fit only its casing, axes and tile tips, keeping the mask projection
// almost square even on the narrowest screens.
export function maskView(n, l, w, h) {
  const narrow = w / h < 0.76;
  const { panelX, mid, center, size } = deck(n, narrow);
  const origin = new Vector3(
    -7.97 + l * 7 + panelX,
    0.62 + railLift(narrow, true) + mid,
    center,
  );
  const corners = [];
  for (const x of [-0.29, 0.29])
    for (const y of [-0.5 * size - 0.44, 0.5 * size + 0.41])
      for (const z of [-0.5 * size - 0.4, 0.5 * size + 0.12])
        corners.push(new Vector3(x, y, z));
  // The dock, the map strip and the head picker share the viewport.
  // Use the central aisle on wide screens and drop below the controls
  // when a square plate would reach their backgrounds.
  let left =
    w > 850 && h > 680
      ? Math.max(174, 132 + 0.0245 * w)
      : Math.max(42, 33 + 0.0245 * w);
  let rightEdge =
    w - (w > 760 ? Math.max(77, 43 + 0.03 * w) : Math.max(47, 36 + 0.02 * w));
  let top, bottom;
  if (h <= 460) {
    top = w < 450 ? 88 : 64;
    bottom = h - 130;
    if (w < 450) {
      left = 105;
      if (h < 350) rightEdge = w - 85;
    } else if (w < 780) {
      left =
        w <= 660 ? Math.min(0.2 * w, 105) + Math.max(54, 0.09 * w) + 11 : 226;
      rightEdge = w - 162;
    }
  } else if (h <= 600) {
    bottom = h - 166;
    top = w <= 560 ? 174 : w <= 665 ? 163 : 88;
  } else {
    bottom = h - (w < 761 ? 0.02 * h + 168 : 0.04 * h + 172);
    if (w <= 760) top = Math.max(0.12 * h + 102, 200);
    else if (w >= 930 && w > h + 310) top = 90;
    else top = 0.13 * h + 115;
  }
  const box = new Box3().setFromPoints(corners).translate(origin);
  return {
    box,
    ...fitSubject(
      origin,
      corners,
      new Vector3(-1, 0.036, 0.041).normalize(),
      w,
      h,
      { left, rightEdge, top, bottom },
      2.7,
    ),
  };
}

export function percentText(w, compact) {
  if (w === 0) return "";
  if (w === 1) return "100";
  if (compact) {
    if (w < 0.01) return "<1";
    if (w > 0.99) return ">99";
    return String(Math.round(w * 100));
  }
  if (w < 0.001) return "<.1";
  if (w > 0.999) return ">99.9";
  return (w * 100).toFixed(1);
}
