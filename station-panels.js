import * as T from "three";
const v = (...p) => new T.Vector3(...p);
const cells = 6;
const size = 168;
const aliases = {
  "scaled-dot-product-mha": "Scaled dot|product",
  mla: "MLA",
  yoco: "YOCO",
  csa: "CSA",
  dsa: "DSA",
  hca: "HCA",
  nca: "NCA",
  "infini-attention": "Infini|Attention",
  "hyper-connections": "Hyper|Connections",
  "looped-recurrent-depth": "Recurrent|Depth",
  "mixture-of-depths": "Mixture of|Depths",
  "early-exit": "Early exit",
  "pre-post-ln": "Pre-LN|Post-LN",
  "yarn-ntk": "NTK / YaRN",
  "shaw-relative": "Shaw|Relative",
  "radix-attention": "Radix|Attention",
  "striped-attention": "Striped|ZigZag",
  "nemotron-hybrid": "Nemotron|Hybrid",
  "qwen3-next-stack": "Qwen3-Next|Qwen3.5",
  "stochastic-depth": "Stochastic|depth",
  "peri-ln": "Peri-LN",
  ul2: "UL2",
  griffin: "Griffin|Hawk",
  "mamba2-ssd": "Mamba-2|SSD",
  hgrn2: "HGRN|HGRN2",
  "sparsemax-entmax": "Sparsemax|α-Entmax",
  "contention-aware-on-device-llm-inference-with-quality-predicted-kv-cache-compres":
    "On-device|contention",
  "sliding-window": "Sliding|window",
  "multiplicative-attention": "Luong",
  "additive-attention": "Bahdanau",
  "cross-attention": "Cross|attention",
  "learned-absolute-position": "Learned|positions",
  "decoder-only": "Decoder|only",
  "encoder-decoder": "Encoder|Decoder",
  "encoder-only": "Encoder|only",
  "sinusoidal-position": "Sinusoidal",
  "cross-attention-adapter": "Cross-attn|adapter",
  residual: "Residual",
  "grad-clipping": "Gradient|clipping",
  sinusoidal: "Sinusoidal",
  layernorm: "LayerNorm",
  rmsnorm: "RMSNorm",
  rope: "RoPE",
  "switch-moe": "Switch|MoE",
};
function title(raw) {
  const code = raw.slug || raw.id;
  if (
    raw.family === "positional" &&
    [
      "alibi",
      "rope",
      "fire",
      "nope",
      "longrope",
      "sinusoidal",
      "sinusoidal-position",
    ].includes(code)
  ) {
    const name =
      {
        alibi: "ALiBi",
        rope: "RoPE",
        fire: "FIRE",
        nope: "NoPE",
        longrope: "LongRoPE",
      }[code] || "Sinusoidal";
    return [name, raw.slug ? "Technique" : "Attention"];
  }
  if (aliases[code]) return aliases[code].split("|");
  const name = raw.name.split(/ (?=—|–|\()/)[0].trim();
  if (name.length <= 13) return [name];
  if (!name.includes(" ") && name.length <= 23) {
    const split = name.search(/[a-z0-9][A-Z]/) + 1;
    if (split >= 4 && Math.max(split, name.length - split) <= 13)
      return [name.slice(0, split), name.slice(split)];
  }
  const words = name.split(/\s+/);
  let best = Infinity,
    lines;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" "),
      b = words.slice(i).join(" ");
    if (Math.max(a.length, b.length) < best) {
      lines = [a, b];
      best = Math.max(a.length, b.length);
    }
  }
  if (best <= 13) return lines;
  const alt = code.replaceAll("-", " ");
  if (alt.length < 12) return [alt];
  if (best <= 19) return lines;
  return [name.slice(0, 11) + "…"];
}
function drawCell(ctx, cell, entry, tone, number) {
  const left = (cell % cells) * size,
    top = Math.floor(cell / cells) * size;
  ctx.save();
  ctx.translate(left, top);
  const metal = ctx.createLinearGradient(9, 0, 91, 160);
  metal.addColorStop(0, "#223953");
  metal.addColorStop(0.52, "#0c192b");
  metal.addColorStop(1, "#0b1424");
  ctx.fillStyle = metal;
  ctx.fillRect(0, 0, size, size);
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#466180";
  ctx.beginPath();
  ctx.roundRect(6, 6, 156, 156, 10);
  ctx.stroke();
  ctx.fillStyle = tone;
  ctx.beginPath();
  ctx.roundRect(12, 14, 5, 29, 2);
  ctx.fill();
  ctx.font = "600 20px monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(String(number).padStart(2, "0"), 24, 29);
  ctx.fillStyle = "#9fb7d3";
  ctx.font = "500 17px monospace";
  ctx.textAlign = "right";
  ctx.fillText(String(entry.raw.year), 149, 29);
  ctx.fillStyle = "#0a1525";
  ctx.beginPath();
  ctx.roundRect(11, 52, 146, 104, 7);
  ctx.fill();
  ctx.textAlign = "center";
  ctx.fillStyle = "#bfd1ea";
  const lines = title(entry.raw);
  const longest = Math.max(...lines.map((w) => w.length));
  const scale = Math.min(30, Math.max(16, 241 / longest));
  ctx.font = "600 " + scale + "px Arial,sans-serif";
  lines.forEach((w, i) =>
    ctx.fillText(w, 84, 104 + (i - (lines.length - 1) / 2) * 31, 134),
  );
  ctx.restore();
}
// Only the approached rack uses a name atlas. All other stations retain
// the inexpensive instanced locator, including throughout a tracking shot.
export function stationPanels(entries, stages, scene, lens) {
  let frame,
    mesh,
    material,
    ctx,
    texture,
    visible = false,
    picked,
    marked,
    group,
    side = 1;
  const banks = new Map(),
    indices = new Map();

  for (const [i, entry] of entries.entries()) {
    const key = entry.stage + "/" + entry.bank;
    if (!banks.has(key)) banks.set(key, []);
    const fields = {
      entry,
      index: i,
      slot: banks.get(key).length,
      number: entry.index + 1,
      key,
    };
    banks.get(key).push(fields);
    indices.set(entry, fields);
  }
  function init() {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1024;
    ctx = canvas.getContext("2d");
    texture = new T.CanvasTexture(canvas);
    texture.anisotropy = 4;
    texture.colorSpace = T.SRGBColorSpace;
    frame = new T.InstancedMesh(
      new T.BoxGeometry(),
      new T.MeshPhongMaterial({
        color: 0xffffff,
        specular: 0x4e6277,
        shininess: 31,
        transparent: true,
      }),
      140,
    );
    frame.renderOrder = 1;
    frame.frustumCulled = false;
    scene.add(frame);
    material = new T.ShaderMaterial({
      uniforms: {
        map: { value: texture },
        tone: { value: new T.Color() },
        chosen: { value: -1 },
        hover: { value: -1 },
        weight: { value: 1 },
      },
      transparent: true,
      depthWrite: true,
      vertexShader: `
   varying vec2 xy;varying float id;
   attribute float slot;
   void main(){xy=uv; id=slot;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `
   uniform sampler2D map;
   uniform vec3 tone;
   uniform float chosen,hover,weight;
   varying vec2 xy;varying float id;
   void main(){
    float k=floor(id+.5); vec2 st=(vec2(mod(k,6.),floor(k/6.))*168.+2.+164.*vec2(xy.x,1.-xy.y))/1024.;
    vec3 c=texture2D(map,vec2(st.x,1.-st.y)).rgb;
    vec2 d=abs(xy-.5)-.436;
    float sdf=length(max(d,0.))+min(max(d.x,d.y),0.)-.059;
    if(sdf>0.)discard;
    float sel=1.-step(.1,abs(chosen-id));
    float focus=max(sel,1.-step(.1,abs(hover-id)));
    vec3 hue=mix(tone,vec3(1.,.59,.19),sel);
    float trim=1.-smoothstep(.004,.022,abs(sdf+.020));
    c+=hue*(.018+.125*focus)*(.42+.58*xy.y);
    c+=hue*(.072+1.3*focus)*trim;
    c+=sel*hue*.8*step(.69,xy.y)*step(.14,xy.x)*step(xy.x,.87)*step(xy.y,.71);
    gl_FragColor=vec4(c,weight);
   }`,
    });
  }
  function casing({ rack: { center, rows, cols } }, color) {
    const w = 0.38 * cols,
      h = 0.36 * rows;
    frame.count = 0;
    function part(x, y, z, a, b, c, tone) {
      const k = frame.count++;
      frame.setMatrixAt(
        k,
        new T.Matrix4()
          .makeScale(a, b, c)
          .setPosition(
            center[0] + x * side,
            center[1] + y,
            center[2] + z * side,
          ),
      );
      frame.setColorAt(k, new T.Color(tone));
    }
    const steel = "#253853",
      casing = "#0c1a2e",
      accent = "#546d87";
    part(0, 0, 0.07, w + 0.086, h + 0.086, 0.21, casing);
    for (const s of [-1, 1]) {
      part(0.5 * s * (w + 0.052), 0, 0.09, 0.047, h + 0.091, 0.19, steel);
      part(0.5 * s * (w + 0.066), 0, 0.191, 0.011, h + 0.009, 0.009, color);
      part(0, 0.5 * s * (h + 0.056), 0.07, w + 0.045, 0.038, 0.22, steel);
      for (const dx of [-1, 1]) {
        part(
          dx * (0.5 * w - 0.061),
          s * (0.5 * h + 0.027),
          0.11,
          0.146,
          0.063,
          0.162,
          accent,
        );
        part(
          dx * (0.5 * w - 0.061),
          s * (0.5 * h + 0.027),
          0.198,
          0.09,
          0.021,
          0.01,
          casing,
        );
        part(
          dx * (0.5 * w - 0.061),
          s * (0.5 * h + 0.027),
          0.206,
          0.044,
          0.01,
          0.01,
          color,
        );
      }
      for (let j = 0; j < rows; j++) {
        const y = (j - (rows - 1) * 0.5) * 0.36;
        part(s * (w * 0.5 + 0.045), y, 0.16, 0.062, 0.224, 0.098, steel);
        for (let i = -2; i <= 2; i++)
          part(
            s * (w * 0.5 + 0.046),
            y + i * 0.038,
            0.21,
            0.049,
            0.017,
            0.006,
            casing,
          );
      }
      for (let j = 0; j < cols; j++)
        part(
          0.38 * (j - (cols - 1) * 0.5),
          s * (h * 0.5 + 0.031),
          0.19,
          0.088,
          0.012,
          0.014,
          j % 2 === 0 ? color : accent,
        );
    }
    frame.instanceMatrix.needsUpdate = frame.instanceColor.needsUpdate = true;
  }
  let transition = null,
    amount = 0;
  function mount(entry) {
    if (!mesh) init();
    picked = entry;
    const next = banks.get(indices.get(entry).key);
    if (next !== group) {
      group = next;
      if (mesh) {
        scene.remove(mesh);
        mesh.geometry.dispose();
      }
      const color = stages[entry.stage][2];
      material.uniforms.tone.value.set(color);
      ctx.fillStyle = "#0b1727";
      ctx.fillRect(0, 0, 1024, 1024);
      side = entry.point[2] < 0 ? -1 : 1;
      casing(entry, color);
      const positions = [],
        slots = [],
        uv = [],
        index = [];
      for (const point of group) {
        const { entry: node, slot, number } = point;
        drawCell(ctx, slot, node, color, number);
        const [x, y, z] = node.point;
        for (const [u, v] of [
          [0, 0],
          [1, 0],
          [1, 1],
          [0, 1],
        ]) {
          positions.push(
            x + side * (u - 0.5) * 0.366,
            y + (v - 0.5) * 0.348,
            z + side * 0.19,
          );
          slots.push(slot);
          uv.push(u, v);
        }
        for (const j of [0, 1, 2, 0, 2, 3]) index.push(slot * 4 + j);
      }
      const geometry = new T.BufferGeometry();
      geometry.setAttribute(
        "position",
        new T.Float32BufferAttribute(positions, 3),
      );
      geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      geometry.setAttribute("slot", new T.Float32BufferAttribute(slots, 1));
      geometry.setIndex(index);
      texture.needsUpdate = true;
      mesh = new T.Mesh(geometry, material);
      mesh.renderOrder = 2;
      scene.add(mesh);
    }
    material.uniforms.chosen.value = indices.get(entry).slot;
    mark(marked);
    lens.refresh();
  }
  function mark(entry) {
    marked = entry;
    if (!group) return;
    const point = indices.get(entry);
    const hover = point && group[point.slot] === point ? point.slot : -1;
    if (material.uniforms.hover.value !== hover) {
      material.uniforms.hover.value = hover;
      lens.refresh();
    }
  }
  function show(entry, instant = false) {
    const immediate =
      instant || matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!entry && amount === 0 && !transition) return;
    const same = entry && group === banks.get(indices.get(entry).key);
    if (entry && (immediate || same || !visible)) {
      mount(entry);
      transition = null;
      if (immediate || (same && amount === 1)) {
        amount = 1;
        return;
      }
      transition = { from: 0, to: 1, start: performance.now() };
    } else if (mesh)
      transition = {
        from: amount,
        to: 0,
        start: performance.now(),
        next: entry,
        duration: immediate ? 1 : 230,
      };
  }
  function tick(camera, time) {
    if (!mesh) return;
    if (transition) {
      const t = T.MathUtils.smoothstep(
        time - transition.start,
        0,
        transition.duration || 310,
      );
      amount = T.MathUtils.lerp(transition.from, transition.to, t);
      if (t >= 1) {
        const next = transition.next;
        transition = null;
        if (next) {
          mount(next);
          transition = { from: 0, to: 1, start: time };
        }
      }
      lens.refresh();
    }
    const dist =
      camera.position.distanceTo(v(...picked.point)) /
      Math.max(1, innerHeight / 1480);
    const look = (camera.position.z - picked.point[2]) * side;
    const opacity =
      amount *
      (1 - T.MathUtils.smoothstep(dist, 8.5, 11.6)) *
      T.MathUtils.smoothstep(look, 0.18, 1);
    material.uniforms.weight.value = opacity;
    visible = opacity > 0.2;
    mesh.visible = frame.visible = opacity > 0.001;
    frame.material.opacity = opacity;
    lens.reading(picked.point[2], opacity);
    return (
      visible && marked && indices.get(marked).key === indices.get(picked).key
    );
  }
  function pick(ray) {
    if (!visible || Math.abs(ray.direction.z) < 1e-5) return;
    const t = (picked.point[2] + 0.19 * side - ray.origin.z) / ray.direction.z;
    if (t < 0) return;
    const p = ray.at(t, v());
    for (const node of group) {
      const [x, y] = node.entry.point;
      if (Math.abs(p.x - x) < 0.191 && Math.abs(p.y - y) < 0.181)
        return { entry: node.index };
    }
  }
  return {
    pick,
    tick,
    show,
    mark,
    delay(ms) {
      if (transition) transition.start += ms;
    },
  };
}
