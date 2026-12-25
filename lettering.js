import * as T from "three";
// Model-space plaques use equal texel density on both axes. Each cell has
// a dark gutter so adjacent glyphs never touch even in the smaller mip levels.
export function lettering(height = 1024) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  const material = new T.MeshBasicMaterial({ map: texture });
  // Repeated titles across layers share texels, never world-space quads.
  const glyphs = new Map();
  let vertices = [],
    uv = [],
    count = 0;
  function begin() {
    count = 0;
    glyphs.clear();
    vertices = [];
    uv = [];
    ctx.fillStyle = "#081422";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
  }
  function plaque(text, color, x, y, z, width, height, face = "front") {
    const key = JSON.stringify([text, color, width, height]);
    const slot = glyphs.get(key) ?? count;
    const left = (slot % 4) * 256,
      top = Math.floor(slot / 4) * 52;
    if (top + 52 > canvas.height) throw Error("Label atlas is full");
    const w = Math.min(244, (44 * width) / height),
      h = (w * height) / width;
    const cx = left + 128,
      cy = top + 26;
    if (slot === count) {
      glyphs.set(key, count++);
      ctx.fillStyle = color;
      let size = Math.floor(h * 0.76);
      ctx.font = "600 " + size + "px monospace";
      while (ctx.measureText(text).width > w * 0.95 && size > 8)
        ctx.font = "600 " + --size + "px monospace";
      ctx.fillText(text, cx, cy, w * 0.96);
    }
    for (const [u, v] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, -1],
      [1, 1],
      [-1, 1],
    ]) {
      const a = (width * u) / 2,
        b = (height * v) / 2;
      if (face === "up") vertices.push(x + a, y, z - b);
      else if (face === "summit") {
        const dx = 0.515 * a - 0.636 * b;
        const dz = -0.857 * a - 0.382 * b;
        vertices.push(x + dx, y + 0.671 * b, z + dz);
      } else if (face === "ramp")
        vertices.push(x - b, y + a * 0.5, z - a * Math.sqrt(0.75));
      else if (face === "left") vertices.push(x, y + b, z + a);
      else vertices.push(x + a, y + b, z);
      uv.push(
        (cx + (u * w) / 2) / 1024,
        1 - (cy - (v * h) / 2) / canvas.height,
      );
    }
  }
  function finish() {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    texture.needsUpdate = true;
    return new T.Mesh(g, material);
  }
  return { begin, plaque, finish };
}
