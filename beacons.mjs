import { Box3, Color, Matrix4, Vector3 } from "three";

// Register the same vertices as the instanced picking mesh. Each face
// carries its own normal. Keep the station index independent of draw order.
export function diamonds(mesh, count) {
  const pos = [],
    rgb = [],
    normal = [],
    ranges = [];
  const m = new Matrix4(),
    v = new Vector3(),
    c = new Color();
  const src = mesh.geometry.attributes;
  const normals = [];
  for (let k = 0; k < src.position.count; k += 3)
    normals.push(new Vector3().fromBufferAttribute(src.normal, k));
  const threshold = normals[0].dot(v.fromBufferAttribute(src.position, 0));
  for (let j = 0; j < count; j++) {
    mesh.getMatrixAt(j, m);
    mesh.getColorAt(j, c);
    const bounds = new Box3();
    for (let k = 0; k < src.position.count; k++) {
      v.fromBufferAttribute(src.position, k).applyMatrix4(m);
      pos.push(v.x, v.y, v.z);
      bounds.expandByPoint(v);
      normal.push(...normals[Math.floor(k / 3)].toArray());
      rgb.push(c.r, c.g, c.b);
    }
    ranges.push({ bounds, center: new Vector3().setFromMatrixPosition(m) });
  }
  function append(positions, colors, indices) {
    const base = positions.length / 3;
    positions.push(...pos);
    colors.push(...rgb);
    const normalData = new Float32Array(positions.length);
    normalData.set(normal, 3 * base);
    for (let i = 0; i < pos.length / 3; i++) indices.push(base + i);
    return {
      normalData,
      clip: (frustum, eye, active, length) =>
        visible(frustum, eye, active, length, base),
    };
  }
  const delta = new Vector3();
  function visible(frustum, eye, active, length, index) {
    // Triangle i is front-facing when its normal projects the eye past
    // the face plane. Keep a guard band for subpixel rounding near it.
    for (const { center, bounds } of ranges) {
      if (frustum.intersectsBox(bounds)) {
        delta.subVectors(eye, center);
        for (let f = 0; f < normals.length; f++) {
          if (delta.dot(normals[f]) < threshold - 0.085) continue;
          const i = index + 3 * f;
          active[length++] = i;
          active[length++] = i + 1;
          active[length++] = i + 2;
        }
      }
      index += src.position.count;
    }
    return length;
  }
  return { append };
}
