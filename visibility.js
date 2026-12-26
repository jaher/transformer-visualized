import * as T from "three";

// CPU rasterizers spend significant time on tiny instanced boxes. Keep the
// vertex buffers resident and compact just the indices of their visible sides.
// The box batches are axis-aligned, with the standard BoxGeometry face order.
export function clippedBoxes(geometry, parts, append) {
  const index = geometry.index.setUsage(T.DynamicDrawUsage);
  const source = index.array.slice(),
    active = index.array;
  return (frustum, eye) => {
    let length = 0;
    for (const part of parts) {
      const { bounds, offset, plane } = part;
      if (!frustum.intersectsBox(bounds)) continue;
      const { min, max } = bounds;
      for (let dim = 0; dim < 3; dim++) {
        if (plane >= 0 && dim !== plane) continue;
        const axis = dim === 0 ? "x" : dim === 1 ? "y" : "z";
        const from = offset + (plane < 0 ? dim * 12 : 0);
        const face =
          eye[axis] > max[axis] ? from : eye[axis] < min[axis] ? from + 6 : -1;
        // Edge-on triangles can change winding when WebGL rounds to subpixels.
        // Keep both faces near that boundary and let the rasterizer decide.
        if (
          Math.min(
            Math.abs(eye[axis] - min[axis]),
            Math.abs(eye[axis] - max[axis]),
          ) < 0.085
        ) {
          for (let k = 0; k < 12; k++) active[length++] = source[from + k];
          continue;
        }
        if (face < 0) continue;
        for (let k = 0; k < 6; k++) active[length++] = source[face + k];
      }
    }
    if (append) length = append(frustum, eye, active, length);
    geometry.setDrawRange(0, length);
    if (length) {
      index.clearUpdateRanges();
      index.addUpdateRange(0, length);
      index.needsUpdate = true;
    }
  };
}

export function clippedCurves(geometry, parts, rise, visible, tolerance) {
  const index = geometry.index.setUsage(T.DynamicDrawUsage);
  const active = index.array.slice();
  index.array = active;
  const bounds = new T.Box3();
  return (frustum, eye, scale) => {
    tolerance.value = scale;
    const near = frustum.planes[5],
      normal = near.normal;
    let length = 0;
    for (const part of parts) {
      if (!visible(part.data)) continue;
      bounds.copy(part.bounds);
      if (part.bank >= 0) {
        const travel = rise.getComponent(part.bank);
        bounds.max.y += travel;
        if (!part.data?.stem) bounds.min.y += travel;
      }
      if (!frustum.intersectsBox(bounds)) continue;
      let range = part.range;
      if (part.options.length) {
        const { min, max } = bounds;
        // The closest corner of the span bounds its maximum projection.
        const d =
          near.constant +
          normal.x * (normal.x > 0 ? min.x : max.x) +
          normal.y * (normal.y > 0 ? min.y : max.y) +
          normal.z * (normal.z > 0 ? min.z : max.z);
        for (const level of part.options) {
          if (level.limit > d * scale) break;
          range = level.indices;
        }
      }
      active.set(range, length);
      length += range.length;
    }
    geometry.setDrawRange(0, length);
    if (length) {
      index.clearUpdateRanges();
      index.addUpdateRange(0, length);
      index.needsUpdate = true;
    }
  };
}
