import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
export const V = (...v) => new T.Vector3(...v);
export const colors = ["#50f6e3", "#66bcff", "#c894ff", "#ff84bd"];
const { sin, cos, PI } = Math;
export function engine(canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(42, 1, 0.09, 180);
  scene.background = new T.Color("#040813");
  scene.fog = new T.FogExp2("#061024", 0.013);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.13;
  controls.minDistance = 0.65;
  controls.maxDistance = 72;
  controls.zoomToCursor = true;
  const sun = new T.DirectionalLight(0xc6eaff, 3.5);
  sun.position.set(-6, 14, 5);
  const rim = new T.DirectionalLight(0x957aff, 4);
  rim.position.set(4, 2, -7);
  scene.add(sun, rim, new T.HemisphereLight(0x9abfff, 0x452676, 1.65));
  const starGeo = new T.BufferGeometry(),
    stars = [];
  for (let i = 0; i < 5400; i++)
    stars.push(
      ...V(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5)
        .setLength(24 + Math.random() * 56)
        .toArray(),
    );
  starGeo.setAttribute("position", new T.Float32BufferAttribute(stars, 3));
  scene.add(
    new T.Points(
      starGeo,
      new T.PointsMaterial({
        color: 0x96baff,
        size: 0.067,
        transparent: true,
        opacity: 0.8,
      }),
    ),
  );
  const grid = new T.GridHelper(125, 125, 0x274460, 0x182943);
  grid.position.y = -4.4;
  grid.material.transparent = true;
  grid.material.opacity = 0.38;
  scene.add(grid);
  let motion,
    scale = 1;
  function resize() {
    const w = innerWidth,
      h = innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(1.65, devicePixelRatio) * scale);
    renderer.setSize(w, h, false);
  }
  resize();
  function fly(target = V(), offset, instant = false) {
    const aspect = camera.aspect;
    offset ??=
      aspect < 0.9
        ? V(-40, 23, 8).multiplyScalar(Math.max(1, 0.51 / aspect))
        : V(-19, 15, 31).multiplyScalar(Math.max(0.82, 1.46 / aspect));
    controls.enableDamping = false;
    controls.update();
    controls.enableDamping = true;
    motion = {
      start: performance.now(),
      from: controls.target.clone(),
      a: camera.position.clone().sub(controls.target),
      target,
      offset,
    };
    if (instant) {
      camera.position.copy(target).add(offset);
      controls.target.copy(target);
      motion = null;
      controls.update();
    }
  }
  controls.addEventListener("start", () => (motion = null));
  fly(V(-1, -0.25, 0), null, true);
  const boxGeo = new T.BoxGeometry(),
    orbGeo = new T.IcosahedronGeometry(1, 1);
  const solid = new T.MeshStandardMaterial({
    metalness: 0.38,
    roughness: 0.36,
  });
  const light = new T.MeshBasicMaterial();
  const glass = new T.MeshBasicMaterial({
    transparent: true,
    opacity: 0.12,
    depthWrite: false,
    blending: T.AdditiveBlending,
  });
  const glowGeo = new T.PlaneGeometry();
  const glowMat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `varying vec2 v;varying vec3 tint;void main(){v=uv-.5;tint=instanceColor;vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*instanceMatrix[0][0];gl_Position=projectionMatrix*p;}`,
    fragmentShader: `varying vec2 v;varying vec3 tint;void main(){float d=length(v);gl_FragColor=vec4(tint,pow(max(0.,1.-2.*d),3.)*.36);}`,
  });
  const river = new T.Group();
  scene.add(river);
  const packets = [];
  const sparks = new T.InstancedMesh(orbGeo, light, 130);
  sparks.frustumCulled = false;
  river.add(sparks);
  for (let j = 0; j < 130; j++) {
    const p = new T.Object3D();
    p.scale.set(0.14, 0.032, 0.032);
    packets.push(p);
  }
  let machine, pulse, rails;
  function build(model) {
    if (machine) {
      scene.remove(machine);
      machine.traverse((m) => {
        if (m.isInstancedMesh) m.dispose();
      });
    }
    machine = new T.Group();
    scene.add(machine);

    const batches = new Map(),
      dummy = new T.Object3D();
    function put(geo, mat, x, y, z, w, h, d, color, q) {
      dummy.position.set(x, y, z);
      dummy.scale.set(w, h, d);
      dummy.rotation.set(0, 0, 0);
      if (q) dummy.quaternion.copy(q);
      dummy.updateMatrix();
      const id = geo.uuid + mat.uuid;
      if (!batches.has(id)) batches.set(id, { geo, mat, items: [] });
      batches.get(id).items.push([dummy.matrix.clone(), new T.Color(color)]);
    }
    const box = (x, y, z, w, h, d, c, m = solid) =>
      put(boxGeo, m, x, y, z, w, h, d, c);
    const led = (...v) => box(...v, light);
    const glow = (x, y, z, r, c) => put(glowGeo, glowMat, x, y, z, r, r, r, c);
    const orb = (x, y, z, r, c) => put(orbGeo, light, x, y, z, r, r, r, c);
    function line(a, b, r, c) {
      const dir = b.clone().sub(a),
        len = dir.length();
      const center = a.clone().lerp(b, 0.5);
      put(
        boxGeo,
        light,
        ...center.toArray(),
        r,
        len + r * 0.4,
        r,
        c,
        new T.Quaternion().setFromUnitVectors(V(0, 1, 0), dir.normalize()),
      );
    }
    const steel = "#233653",
      dark = "#0d192f",
      mint = colors[0],
      blue = colors[1],
      violet = colors[2],
      gold = "#ffbd62";
    const n = model.tokens.length,
      z = (i) => (i - (n - 1) / 2) * Math.min(0.94, 6 / n);
    rails = model.tokens.map((_, i) => z(i));
    function arch(x, c) {
      for (const side of [-1, 1]) {
        box(x, 0, side * 3.45, 0.35, 6, 0.37, steel);
        led(x - 0.19, 0, side * 3.45, 0.044, 5.9, 0.09, c);
        for (let j = 0; j < 14; j++)
          led(x - 0.19, j * 0.41 - 2.67, side * 3.58, 0.045, 0.035, 0.08, c);
        box(x, side * 2.92, 0, 0.42, 0.26, 7.3, dark);
        led(x - 0.22, side * 2.91, 0, 0.03, 0.056, 7.13, c);
        glow(x, side * 2.92, 3.45, 2, c);
      }
      box(x, 0, 0, 0.03, 5.6, 6.8, c, glass);
    }
    function base(x, w, c) {
      box(x, -3.12, 0, w, 0.42, 7.65, dark);
      box(x, -3.39, 0, w * 0.93, 0.19, 7.35, steel);
      for (const s of [-1, 1]) {
        led(x, -3.09, 3.84 * s, w, 0.042, 0.04, c);
        led(x + (s * w) / 2, -3.1, 0, 0.046, 0.056, 7.6, c);
      }
      for (let i = 0; i < 24; i++)
        box(x - w * 0.46 + w * 0.04 * i, -2.89, 0, w * 0.026, 0.07, 7.4, steel);
    }
    base(-12.6, 4.4, mint);
    arch(-10.75, mint);
    model.input.forEach((row, i) => {
      const depth = Math.min(0.65, 4.8 / n);
      box(-13, 0, z(i), 2.72, 1.42, depth, dark);
      led(-13, 0.735, z(i), 2.73, 0.05, depth, mint);
      row.forEach((v, j) =>
        led(
          -14.38,
          (j % 8) * 0.15 - 0.5,
          z(i) + (j < 8 ? -1 : 1) * depth * 0.22,
          0.04,
          0.095,
          depth * 0.3,
          new T.Color(mint).multiplyScalar(0.38 + v * 0.19),
        ),
      );
      glow(-13, 0.85, z(i), 2.5, mint);
      for (let j = 0; j < 5; j++) {
        const y = (j - 2) * 0.12;
        led(
          -0.7,
          y,
          z(i) + 0.06 * sin(j),
          25,
          0.018,
          0.018,
          [mint, blue, "#ffffff", violet, blue][j],
        );
      }
    });
    for (let j = 0; j < 2; j++)
      for (let k = 0; k < 60; k++) {
        const wave = (t) =>
          V(-12 + t * 1.8, 0.95 + 0.52 * sin(t * PI * 5 + j * PI), 6 * t - 3);
        line(wave(k / 60), wave((k + 1) / 60), 0.04, j ? mint : blue);
      }
    model.layers.forEach(({ rows, cache }, l) => {
      const x = -9.6 + l * 7;
      base(x + 2.9, 6.62, blue);
      arch(x, blue);
      arch(x + 3.42, violet);
      for (let g = 0; g < model.groups; g++) {
        const gx = x + 0.44 + g * 0.61;
        for (let j = 0; j < 3; j++) {
          box(gx, -1.63 + j * 0.32, 0, 0.43, 0.25, 6.4, steel);
          led(gx, -1.59 + j * 0.32, 3.22, 0.4, 0.12, 0.04, colors[g]);
        }
      }
      // Attention above the residual bus, with edge width and intensity set by softmax.
      rows.forEach((row, i) => {
        row.heads.forEach(({ weights }, h) => {
          const ax = x + 0.55 + h * 0.72,
            c = colors[h];
          orb(ax, 0.62, z(i), 0.107, c);
          weights.forEach((w, j) => {
            if (!w || i === j) return;
            const point = (t) =>
              V(
                ax + 0.08 * sin(PI * t),
                0.62 + (1 + Math.abs(z(i) - z(j)) * 0.53) * sin(PI * t),
                z(j) + (z(i) - z(j)) * t,
              );
            const tone = new T.Color(c).multiplyScalar(0.23 + 1.8 * w);
            const steps = n > 9 ? 9 : 18;
            for (let k = 0; k < steps; k++)
              line(
                point(k / steps),
                point((k + 1) / steps),
                0.018 + 0.09 * w,
                tone,
              );
          });
        });
        // Per-token K/V memory under each attention bank.
        for (
          let g = 0;
          g < (model.cfg.attention === "MLA" ? 1 : model.groups);
          g++
        ) {
          const v = cache[i].latent || cache[i].K[g];
          const ax = x + 0.57 + 0.64 * g;
          box(ax, -2.38, z(i), 0.53, 0.69, 4.9 / n, dark);
          v.forEach((a, j) =>
            led(
              ax - 0.27,
              -2.6 + j * 0.15,
              z(i),
              0.03,
              0.055,
              4.2 / n,
              new T.Color(blue).multiplyScalar(0.6 + 0.35 * Math.tanh(a)),
            ),
          );
        }
      });
      // Mask tiles on the front face.
      const size = 2.25 / n;
      rows.forEach(({ heads }, i) =>
        heads[0].weights.forEach((w, j) =>
          led(
            x + 0.45 + size * j,
            -0.47 - i * size,
            3.39,
            size * 0.8,
            size * 0.8,
            0.035,
            w ? new T.Color(mint).multiplyScalar(0.2 + w) : "#492342",
          ),
        ),
      );
      for (let h = 0; h < 4; h++) glow(x + 0.55 + h * 0.72, 1, 0, 5, colors[h]);
      const last = rows.at(-1);
      for (let j = 0; j < 32; j++) {
        const zz = ((j % 16) - 7.5) * 0.4,
          side = j < 16 ? 1 : -1;
        const active =
          model.cfg.mlp !== "MoE" || Math.floor(j / 8) === last.expert;
        for (let b = 0; b < 3; b++) {
          const xx = x + 4.1 + b * 0.87 + (active ? 0 : 0.32);
          const value = [last.gate[j], last.up[j], last.down[j % 16]][b];
          const height =
            0.44 + Math.abs(Math.tanh(value)) * (b === 2 ? 1.6 : 2.9);
          const yy = side * (0.48 + height / 2);
          const c = active ? [violet, "#a58bff", colors[3]][b] : "#393960";
          box(xx, yy, zz, 0.46, height, 0.29, steel);
          led(xx - 0.24, yy, zz, 0.035, height, 0.095, c);
          led(xx, side * (0.48 + height), zz, 0.46, 0.07, 0.29, c);
          if (j % 4 === 0) glow(xx, side * 1.5, zz, 3, c);
        }
      }
    });
    base(13.8, 4, gold);
    arch(11.98, gold);
    model.ranking.forEach(({ p }, i) => {
      const h = 0.35 + (5 * p) / model.ranking[0].p,
        zz = ((i % 6) - 2.5) * 1.04,
        xx = 12.7 + Math.floor(i / 6) * 0.98;
      box(xx, h / 2 - 2.84, zz, 0.73, h, 0.81, steel);
      led(xx - 0.38, h / 2 - 2.84, zz, 0.03, h, 0.49, gold);
      led(xx, h - 2.8, zz, 0.75, 0.105, 0.83, "#ffe2a6");
      glow(xx, h - 2.77, zz, 2.6, gold);
    });
    for (const { geo, mat, items } of batches.values()) {
      const m = new T.InstancedMesh(geo, mat, items.length);
      items.forEach(([matrix, c], i) => {
        m.setMatrixAt(i, matrix);
        m.setColorAt(i, c);
      });
      machine.add(m);
    }
    pulse = new T.Mesh(boxGeo, glass);
    pulse.scale.set(0.52, 6.2, 7.3);
    machine.add(pulse);
  }
  const pointer = new T.Raycaster();
  const beacons = new T.InstancedMesh(
    new T.OctahedronGeometry(0.122),
    new T.MeshPhongMaterial({ emissive: 0x10192d, shininess: 70 }),
    256,
  );
  const marker = new T.Mesh(
    new T.OctahedronGeometry(0.235),
    new T.MeshBasicMaterial({ color: 0xffffff, wireframe: true }),
  );
  marker.visible = false;
  function install(entries, stages) {
    const rack = new T.InstancedMesh(boxGeo, solid, entries.length);
    entries.forEach(({ point, stage }, i) => {
      const [x, y, z] = point;
      beacons.setMatrixAt(i, new T.Matrix4().makeTranslation(x, y, z));
      beacons.setColorAt(i, new T.Color(stages[stage][2]));
      rack.setMatrixAt(
        i,
        new T.Matrix4()
          .makeScale(0.38, 0.048, 0.31)
          .setPosition(x, y - 0.162, z),
      );
      rack.setColorAt(i, new T.Color("#395074"));
    });
    scene.add(beacons, rack, marker);
  }
  function pick(x, y) {
    pointer.setFromCamera(
      { x: (x / innerWidth) * 2 - 1, y: 1 - (y / innerHeight) * 2 },
      camera,
    );
    return pointer.intersectObject(beacons, false)[0]?.instanceId;
  }
  function highlight(entry) {
    marker.visible = !!entry;
    if (entry) marker.position.set(...entry.point);
  }
  function frame(time, progress) {
    if (motion) {
      const { start, a, from, target, offset } = motion;
      const t = Math.min(1, Math.max(0, (time - start) / 1200)),
        k = t * t * (3 - 2 * t);
      controls.target.lerpVectors(from, target, k);
      camera.position
        .lerpVectors(a, offset, k)
        .setLength(a.length() * (1 - k) + offset.length() * k)
        .add(controls.target);
      if (t === 1) motion = null;
    }
    controls.update();
    packets.forEach((m, i) => {
      m.position.set(
        -14 + ((time * 0.004 + i * 1.618) % 28),
        0.32 * sin(i * 1.7),
        rails[i % rails.length],
      );
      m.updateMatrix();
      sparks.setMatrixAt(i, m.matrix);
    });
    sparks.instanceMatrix.needsUpdate = true;
    pulse.visible = progress != null;
    pulse.position.x = -14 + progress * 28;
    renderer.render(scene, camera);
  }
  return {
    install,
    pick,
    highlight,
    frame,
    build,
    fly,
    resize,
    camera,
    controls,
    renderer,
    quality(s) {
      scale = s;
      resize();
    },
  };
}
