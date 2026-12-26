import { Box3, DynamicDrawUsage, Uint16BufferAttribute, Vector3 } from "three";

// Keep the positions resident. Only the index range submitted to a
// software rasterizer changes. Preserve ordering within each pass.
function change(geometry, index, count) {
  geometry.setDrawRange(0, count);
  if (!count) return;
  index.clearUpdateRanges();
  index.addUpdateRange(0, count);
  index.needsUpdate = true;
}

// The sky uses point sprites of at most seven pixels. A loose depth-
// dependent margin also covers subpixel rounding and the small floor
// reflection. The shader clips the survivors exactly.
export function visibleStars(geometry) {
  const p = geometry.attributes.position.array;
  const index = new Uint16BufferAttribute(p.length / 3, 1).setUsage(
    DynamicDrawUsage,
  );
  geometry.setIndex(index);
  const out = index.array;
  return (frustum, span) => {
    const [a, b, c, d, e, f] = frustum.planes;
    let n = 0;
    for (let i = 0; i < p.length; i += 3) {
      const x = p[i],
        y = p[i + 1],
        z = p[i + 2];
      const near =
        x * f.normal.x + y * f.normal.y + z * f.normal.z + f.constant;
      if (near < -0.01) continue;
      const r = -(0.013 + span * (near + 0.12));
      if (
        a.normal.x * x + a.normal.y * y + a.normal.z * z + a.constant < r ||
        b.normal.x * x + b.normal.y * y + b.normal.z * z + b.constant < r ||
        c.normal.x * x + c.normal.y * y + c.normal.z * z + c.constant < r ||
        d.normal.x * x + d.normal.y * y + d.normal.z * z + d.constant < r ||
        e.normal.x * x + e.normal.y * y + e.normal.z * z + e.constant < -0.01
      )
        continue;
      out[n++] = i / 3;
    }
    change(geometry, index, n);
  };
}

// The three masks and final projection share a draw. The columns of
// the projection wall and rows of each mask are contiguous in memory.
// Keep both faces because a visitor can look through either side.
export function matrixStrips(geometry, rows, columns, channels) {
  const index = geometry.index.setUsage(DynamicDrawUsage);
  const values = index.array.slice();
  const to = index.array;
  const p = geometry.attributes.position;
  const batches = [];
  let start = 0;
  const tmp = new Vector3();
  for (const [count, width] of [
    [rows * 3, rows],
    [columns, channels],
  ]) {
    for (let i = 0; i < count; i++) {
      const box = new Box3();
      for (let j = 0; j < 4 * width; j++)
        box.expandByPoint(tmp.fromBufferAttribute(p, start * 4 + j));
      batches.push({
        box: box.expandByScalar(0.004),
        start: start * 6,
        end: (start + width) * 6,
      });
      start += width;
    }
  }
  return (frustum) => {
    let n = 0,
      from = -1,
      end = 0;
    for (const group of batches) {
      if (!frustum.intersectsBox(group.box)) continue;
      if (group.start !== end && from >= 0) {
        to.set(values.subarray(from, end), n);
        n += end - from;
        from = -1;
      }
      if (from < 0) from = group.start;
      end = group.end;
    }
    if (from >= 0) {
      to.set(values.subarray(from, end), n);
      n += end - from;
    }
    change(geometry, index, n);
  };
}
