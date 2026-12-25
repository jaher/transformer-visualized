import { Vector3, Box3 } from "three";
import { hull, fitSubject, railLift } from "./head-view.mjs";
import { tower } from "./tower.mjs";

const v = (...p) => new Vector3(...p);
// Reuse the district's angle of approach, then fit the whole lifted
// instrument in the area left by the current caption and controls.
export function tourView(world, model, stop, offset, reading) {
  const { stage, view, block } = stop;
  const w = innerWidth,
    h = innerHeight;
  const narrow = w / h < 0.76;
  let points = [];
  function box(x0, x1, y0, y1, z0, z1) {
    for (const x of [x0, x1])
      for (const y of [y0, y1])
        for (const z of [z0, z1]) points.push(v(x, y, z));
  }
  if (stage === 4 && !view) {
    const center = v(-7.97 + 7 * (block - 1), 0.62 + railLift(narrow), 0);
    points = hull(model.tokens.length, narrow).map((p) => p.add(center));
  } else if (view === "source") {
    box(-14.2, 12.1, 0, 8, -14, -8);
  } else if (stage === 8) {
    model.ranking.forEach((_, i) => {
      const { x, z, height } = tower(i, model.ranking, model.heightScale);
      box(x - 0.46, x + 0.46, -2.88, height - 2, z - 0.57, z + 0.57);
    });
  } else points = world.subject();
  if (!points?.length) return;
  const center = new Box3().setFromPoints(points).getCenter(v());
  points.forEach((p) => p.sub(center));
  const caption = document.getElementById("narrator").getBoundingClientRect();
  const side = caption.left > w * 0.5;
  const wide = w > 1100 && h > 630;
  const top = side ? 58 : wide ? 88 : w > 760 ? 139 : h <= 630 ? 69 : 150;
  const bottom = side ? h - 14 : caption.top - 14;
  const left = side ? 14 : wide ? 180 : w > 760 ? 57 : 20;
  const rightEdge = side ? caption.left - 16 : w > 760 ? w - 74 : w - 20;
  const rect = { left, rightEdge, top: Math.min(top, bottom - 120), bottom };
  if (reading) {
    // The inspector can change height between operations. Frame for its
    // maximum footprint so stepping through values never shakes the shot.
    const landscape = w > 600 && h <= 630;
    if (w > 760 || landscape) {
      rect.left = wide ? 174 : 22;
      rect.rightEdge =
        document.querySelector("aside").getBoundingClientRect().left - 18;
      rect.top = landscape ? 60 : wide ? 86 : 142;
      rect.bottom = h - 17;
    } else {
      rect.left = 15;
      rect.rightEdge = w - 15;
      rect.top = 60;
      rect.bottom = h * 0.42 - 12;
    }
  }
  const normal = offset.clone().normalize();
  return fitSubject(center, points, normal, w, h, rect, stage === 8 ? 13 : 6.8);
}
