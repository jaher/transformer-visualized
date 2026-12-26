import { PerspectiveCamera, Vector3 } from "three";
import { overview } from "./overview.mjs";
import { twinView } from "./duplex.mjs";

// Find the projection of the overview rather than guessing at a separate
// zoom for each aspect ratio. An optical shift leaves the actual orbit,
// picked points, and a paused tracking shot in their original coordinates.
export function guideFrame(w, h, dual) {
  const short = w >= 480 && h <= 500;
  const side = short || w > 760;
  const clear = w <= 760 || h <= 600;
  const sheet = Math.min(370, 0.57 * w);
  const left = clear ? 8 : w >= 1210 ? Math.max(176, 0.03 * w + 126) : 12;
  const right = side ? w * 0.98 - (short ? sheet : 400) - 9 : w - 8;
  const top = clear ? 60 : Math.min(h * 0.26, 198);
  const bottom = side ? (clear ? h - 8 : h * 0.957 - 116) : h * 0.42 - 7;
  const camera = new PerspectiveCamera(42, w / h, 0.09, 180);
  const points = [];
  if (dual) {
    const { position, offset, envelope } = twinView(w, h);
    points.push(...envelope);
    camera.position.copy(position).add(offset);
    camera.lookAt(position);
  } else {
    const { target, offset } = overview(w, h);
    camera.position.set(...target).add(new Vector3(...offset));
    camera.lookAt(...target);
    for (const [x0, x1, y0, y1, z0, z1] of [
      [-14.84, 16.32, -4.43, 1.42, -4.43, 4.61],
      [-11.95, 10.32, 1.42, 6.42, -4.36, 4.06],
      [11.9, 16.32, 1.42, 5.16, -3.3, 3.3],
    ])
      for (const x of [x0, x1])
        for (const y of [y0, y1])
          for (const z of [z0, z1]) points.push(new Vector3(x, y, z));
  }
  camera.updateMatrixWorld();
  let x1 = Infinity,
    x2 = -Infinity,
    y1 = Infinity,
    y2 = -Infinity;
  for (const point of points) {
    const p = point.project(camera);
    const x = (p.x * w) / 2,
      y = (-p.y * h) / 2;
    x1 = Math.min(x1, x);
    x2 = Math.max(x2, x);
    y1 = Math.min(y1, y);
    y2 = Math.max(y2, y);
  }
  const scale = Math.max(
    0.1,
    Math.min(0.95, (right - left) / (x2 - x1), (bottom - top) / (y2 - y1)),
  );
  return {
    w,
    h,
    dual,
    scale,
    dx: (w - left - right + scale * (x1 + x2)) / 2,
    dy: (h - top - bottom + scale * (y1 + y2)) / 2,
  };
}
