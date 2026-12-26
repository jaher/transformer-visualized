// The portrait silhouette includes the roofs, gallery rails and feet.
const contours = [
  [-15.15, 16.35, -4.32, -3.48, -4.13, 4.13],
  [-14.35, -11.23, -2, 0.89, -3.14, 3.18],
  [-11.76, 9.66, -2.87, 4.58, -4.22, -3.99],
  [-10.62, 9.86, -3.68, 3.54, 3.9, 4.64],
  [11.31, 14.76, -3.77, 3.84, -3.97, 3.52],
  [11.7, 16.12, 3.2, 5.1, -3.28, 3.28],
  [-9.18, 7.49, 2.2, 4.45, -2.93, 2.93],
];
const points = contours.flatMap(([l, r, b, t, n, f]) =>
  [l, r].flatMap((x) => [b, t].flatMap((y) => [n, f].map((z) => [x, y, z]))),
);
const unitLens = 0.5 / Math.tan((21 * Math.PI) / 180);

function portrait(w, h) {
  const f = h * unitLens;
  const compact = h <= 600;
  const horizontal = h <= 740;
  const left =
    (w * 0.5 - (horizontal ? 16 : w * 0.0245 + (w > 850 ? 139 : 36))) / f;
  const right = (w * 0.5 - (w <= 760 ? w * 0.02 + 42 : w * 0.03 + 52)) / f;
  const top =
    (h * 0.5 -
      (compact
        ? 131
        : horizontal
          ? 184
          : w <= 760
            ? h * 0.12 + 99
            : h * 0.128 + 100)) /
    f;
  const bottom =
    (h * 0.5 - (compact ? 115 : w <= 760 ? 124 : 160 + h * 0.02)) / f;
  const t = Math.min(1, Math.max(0, (w / h - 0.433) / 0.467));
  const yaw = ((12.2 + 49.45 * t) * Math.PI) / 180,
    pitch = ((45 - 22.71 * t) * Math.PI) / 180;
  const ca = Math.cos(yaw),
    sa = Math.sin(yaw),
    ce = Math.cos(pitch),
    se = Math.sin(pitch);
  // Solve the four perspective half-spaces for the nearest camera
  // which can contain both horizontal and vertical spans.
  let xMax = -Infinity,
    xMin = Infinity,
    yMax = -Infinity,
    yMin = Infinity;
  for (const [px, py, pz] of points) {
    const g = ca * px - sa * pz;
    const x = sa * px + ca * pz;
    const y = se * g + ce * py;
    const z = ce * g - se * py;
    xMax = Math.max(xMax, x - right * z);
    xMin = Math.min(xMin, x + left * z);
    yMax = Math.max(yMax, y - top * z);
    yMin = Math.min(yMin, y + bottom * z);
  }
  const r = Math.max(
    (xMax - xMin) / (left + right),
    (yMax - yMin) / (top + bottom),
  );
  const x = 0.5 * (xMin + xMax + (left - right) * r);
  const y = 0.5 * (yMin + yMax + (bottom - top) * r);
  return {
    target: [sa * x + ca * se * y, ce * y, ca * x - sa * se * y],
    offset: [-ca * ce * r, se * r, sa * ce * r],
  };
}
export function overview(width, height) {
  const aspect = width / height;
  if (height >= 461 && width >= 240 && aspect < 0.84)
    return portrait(width, height);
  const narrow = aspect < 0.9;
  const distance =
    narrow && height <= 460
      ? Math.max(1, 0.51 / aspect, 0.52 + 364 / height)
      : Math.max(0.84, 1.46 / aspect, 0.56 + 295 / height);
  const target = [-1.6, 0.02, 0];
  const offset = (
    narrow && height <= 460 ? [-39.5, 24.14, 3.06] : [-16.35, 14.1, 30.29]
  ).map((v) => distance * v);
  if (height < 461 || width < 240 || aspect >= 1.16) return { target, offset };
  // Keep the optical centre continuous through the change of orientation.
  const fitted = portrait(width, height);
  const a = (aspect - 0.84) / 0.32;
  const k = a * a * (3 - 2 * a);
  const blend = (u, v) => u.map((x, i) => x + (v[i] - x) * k);
  return {
    target: blend(fitted.target, target),
    offset: blend(fitted.offset, offset),
  };
}
