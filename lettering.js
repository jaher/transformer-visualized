import * as T from "three";
import { atlasGrid } from "./atlas.mjs";
// Coverage and ink color are separate. RGB stores three different letters
// at the same coordinates. The GPU picks one using a one-hot selector.
export function lettering(height = 1024) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  // Color fonts can ignore fillStyle. Route each glyph through an alpha
  // stencil so its other channels cannot appear on a neighboring label.
  const mask = document.createElement("canvas"),
    brush = mask.getContext("2d");
  mask.width = mask.height = 1;
  const texture = new T.CanvasTexture(canvas);
  texture.anisotropy = 4;
  const material = new T.ShaderMaterial({
    uniforms: {
      letters: { value: texture },
      reading: { value: 1 },
      pixelRatio: { value: new T.Vector2() },
      base: { value: new T.Color("#081422") },
    },
    vertexShader: `
      attribute vec3 ink;
      attribute vec4 tile;
      attribute vec2 localFace;
      varying vec2 point,face;
      varying vec4 mask;
      varying vec3 pigment;
      void main(){
        mask=tile;point=uv;face=localFace;pigment=ink;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,
    fragmentShader: `
      uniform sampler2D letters; uniform float reading;
      uniform vec2 pixelRatio;
      uniform vec3 base;
      varying vec2 point,face;
      varying vec4 mask;
      varying vec3 pigment;
      void main(){
        vec2 size=vec2(textureSize(letters,0));
        vec2 dx=dFdx(point),dy=dFdy(point);
        // Fade by the shorter projected edge in CSS pixels. The atlas
        // changes density as tokens arrive, independently of the camera.
        vec2 px=dFdx(face)*pixelRatio.x,py=dFdy(face)*pixelRatio.y;
        vec2 sq=px*px+py*py;
        float span=sqrt(max(sq.x,sq.y));
        float fade=1.-smoothstep(.102,.265,span*reading);
        // Bound the filter in texture space to keep neighboring glyphs
        // outside the footprint, even when a grazing ray hits the edge.
        vec2 kernel=(abs(dx)+abs(dy))*size;
        float taper=min(1.,.51*mask.w/max(.001,max(kernel.x,kernel.y)));
        float a=dot(textureGrad(letters,point,dx*taper,dy*taper).rgb,mask.xyz);
        // Small type loses coverage at the next mip. Preserve its stems.
        a*=mix(.50+.5*a,1.,smoothstep(.025,.119,span));
        gl_FragColor=vec4(mix(base,pigment,a*fade),1.);
      }
    `,
  });
  let vertices = [],
    ink = [],
    labels = [],
    slots = [],
    last = null,
    cards;
  const glyphs = new Map();
  function begin() {
    labels = [];
    vertices = [];
    ink = [];
    slots = [];
    glyphs.clear();
  }
  function plaque(text, color, x, y, z, width, height, face = "front") {
    text = String(text);
    const key = JSON.stringify([text, width, height]);
    let slot = glyphs.get(key);
    if (slot === undefined) {
      glyphs.set(key, (slot = labels.length));
      labels.push({ text, width, height });
    }
    const c = new T.Color(color);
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
      ink.push(c.r, c.g, c.b);
      slots.push(slot, u, v);
    }
  }
  function draw() {
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = "lighter";
    const extent = (n) => 2 * Math.ceil(n / 2);
    const W = Math.max(1, ...cards.map((c) => extent(c.width)));
    const H = Math.max(1, ...cards.map((c) => extent(c.height)));
    if (mask.width < W) mask.width = W;
    if (mask.height < H) mask.height = H;
    brush.textAlign = "center";
    brush.textBaseline = "middle";
    for (const [i, { x, y, width: w, height: h, channel }] of cards.entries()) {
      const a = extent(w),
        b = extent(h);
      const { text } = labels[i];
      const size = Math.max(1, Math.floor(h * 0.76));
      const measure = (n) => {
        brush.font = "600 " + n + "px monospace";
        const m = brush.measureText(text);
        return {
          w: Math.max(
            m.width,
            m.actualBoundingBoxLeft + m.actualBoundingBoxRight,
            1,
          ),
          h: Math.max(
            m.actualBoundingBoxAscent + m.actualBoundingBoxDescent,
            1,
          ),
          x: 0.5 * (m.actualBoundingBoxLeft - m.actualBoundingBoxRight),
          y: 0.5 * (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent),
        };
      };
      let n = size,
        ink = measure(n);
      while (n > 1 && (ink.w > w * 0.95 || ink.h > h * 0.92)) {
        n = Math.max(
          1,
          Math.min(
            n - 1,
            Math.floor(n * Math.min((w * 0.95) / ink.w, (h * 0.92) / ink.h)),
          ),
        );
        ink = measure(n);
      }
      brush.globalCompositeOperation = "source-over";
      brush.clearRect(0, 0, a, b);
      brush.fillStyle = "#fff";
      brush.fillText(text, a * 0.5 + ink.x, b * 0.5 + ink.y);
      brush.globalCompositeOperation = "source-in";
      brush.fillStyle = ["#ff0000", "#00ff00", "#0000ff"][channel];
      brush.fillRect(0, 0, a, b);
      ctx.drawImage(mask, 0, 0, a, b, x - a * 0.5, y - b * 0.5, a, b);
    }
    texture.needsUpdate = true;
  }
  function finish(reading = false) {
    material.uniforms.reading.value = reading ? 0.24 : 1;
    const key = JSON.stringify(labels);
    if (key !== last) {
      cards = atlasGrid(labels, canvas.width, canvas.height);
      draw();
      last = key;
    }
    const uv = [],
      corners = [],
      tile = [];
    for (let i = 0; i < slots.length; i += 3) {
      const { x, y, width, height, channel, pad } = cards[slots[i]];
      uv.push(
        (x + slots[i + 1] * width * 0.5) / canvas.width,
        1 - (y - slots[i + 2] * height * 0.5) / canvas.height,
      );
      corners.push(slots[i + 1] * 0.5, slots[i + 2] * 0.5);
      tile.push(+(channel === 0), +(channel === 1), +(channel === 2), pad);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setAttribute("tile", new T.Float32BufferAttribute(tile, 4));
    g.setAttribute("localFace", new T.Float32BufferAttribute(corners, 2));
    g.setAttribute("ink", new T.Float32BufferAttribute(ink, 3));
    const mesh = new T.Mesh(g, material);
    const viewport = new T.Vector4();
    mesh.onBeforeRender = (renderer) => {
      renderer.getCurrentViewport(viewport);
      material.uniforms.pixelRatio.value.set(
        viewport.z / innerWidth,
        viewport.w / innerHeight,
      );
    };
    return mesh;
  }
  return { begin, plaque, finish };
}
