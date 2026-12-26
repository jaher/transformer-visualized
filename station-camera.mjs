import { sideSheet } from "./guide-view.mjs";
// Frame the bank around the open reading area. On narrow displays, keep
// the selected station at readable size and let the next cells run offscreen.
export function stationCamera(entry, width, height) {
  const { point, side, rack } = entry;
  const dock = sideSheet(width, height);
  const phone = !dock && width <= 760;
  const left = dock || phone ? 10 : width >= 1210 ? 190 : 18;
  const right = phone ? width - 10 : width * 0.98 - (dock ? dock + 10 : 420);
  const top = dock || phone ? 64 : 96;
  const bottom = dock
    ? height - 10
    : phone
      ? height * 0.42
      : height - (height < 490 ? 110 : 149);
  const pixels = height / (2 * Math.tan((21 * Math.PI) / 180));
  const surface = point[2] + side * 0.19;
  const fixed = !!dock || phone || right - left < 468 || bottom - top < 290;
  const center = fixed ? point : rack.center;
  const extent = Math.min(
    (right - left) / (0.38 * rack.cols + 0.28),
    (bottom - top) / (0.36 * rack.rows + 0.25),
  );
  const density = fixed
    ? Math.max(160, Math.min(278, height * 0.31))
    : Math.max(177, Math.min(290, extent));
  const distance = pixels / density;
  const yaw = -0.136 + side * (point[0] - center[0]) * 0.075;
  const pitch = 0.102 + (point[1] - center[1]) * 0.06;
  const [sn, cs, sp, cp] = [
    Math.sin(yaw),
    Math.cos(yaw),
    Math.sin(pitch),
    Math.cos(pitch),
  ];
  const shiftX = ((width - left - right) * 0.5) / density,
    shiftY = ((top + bottom - height) * 0.5) / density;
  return {
    target: [
      center[0] + side * (cs * shiftX - sp * sn * shiftY),
      center[1] + cp * shiftY,
      surface - side * (sn * shiftX + sp * cs * shiftY),
    ],
    offset: [
      side * sn * cp * distance,
      sp * distance,
      side * cs * cp * distance,
    ],
  };
}
