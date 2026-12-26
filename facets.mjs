import { Box3, Vector3, DynamicDrawUsage } from "three";

// Portal panels and cartridge plates are planar fans. Use the physical
// vertices, including bevels, to reject hidden faces on CPU rasterizers.
// The vertex stream remains static. Only the visible indices are uploaded.
export function clippedFacets(geometry) {
  const index = geometry.index.setUsage(DynamicDrawUsage);
  const active = index.array,
    source = active.slice();
  const pos = geometry.getAttribute("position");
  const a = new Vector3(),
    b = new Vector3(),
    c = new Vector3();
  const faces = [];
  for (let i = 0; i < source.length;) {
    let j = i + 3;
    while (j < source.length && source[j] === source[i]) j += 3;
    const bounds = new Box3();
    for (let k = i; k < j; k++)
      bounds.expandByPoint(c.fromBufferAttribute(pos, source[k]));
    a.fromBufferAttribute(pos, source[i]);
    b.fromBufferAttribute(pos, source[i + 1]).sub(a);
    c.fromBufferAttribute(pos, source[i + 2]).sub(a);
    const normal = b.clone().cross(c).normalize();
    // Retain grazing faces to accommodate subpixel winding changes.
    const offset = normal.dot(a) - 0.16;
    faces.push({
      bounds,
      center: bounds.getCenter(new Vector3()),
      normal,
      offset,
      i,
      j,
    });
    i = j;
  }
  return (frustum, eye) => {
    let count = 0;
    for (const f of faces) {
      if (
        f.normal.dot(eye) <
          f.offset - 0.00087 * eye.distanceToSquared(f.center) ||
        !frustum.intersectsBox(f.bounds)
      )
        continue;
      for (let k = f.i; k < f.j; k++) active[count++] = source[k];
    }
    geometry.setDrawRange(0, count);
    if (count) {
      index.clearUpdateRanges();
      index.addUpdateRange(0, count);
      index.needsUpdate = true;
    }
  };
}
