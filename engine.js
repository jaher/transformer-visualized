import { flightPath } from "./flight-path.mjs";
import { lumens, terminal, terminalRadius } from "./terminals.mjs";
import { matrixStrips, visibleStars } from "./screen-cull.mjs";
import { guideFrame, sideSheet } from "./guide-view.mjs";
import { mountGates, crossFrame } from "./gate-lamps.mjs";
import { gateNames, gateX } from "./normalization.mjs";
import { visor, glassPane } from "./visor.js";
import { positionBank } from "./position.mjs";
import { portZ } from "./inlet.mjs";
import { sockets, stamp } from "./cartridge.mjs";
import { readoutPaths } from "./arrival.mjs";
import { columnZ, cellY, wallX, projectionGrid } from "./projection.mjs";
import { renderPolicy, motionPressure } from "./backend.mjs";
import { expansion } from "./expansion.js";
import { cellFinish } from "./alloy.mjs";
import { exchanges, selfArc, loopSteps } from "./exchange.mjs";
import { diamonds } from "./beacons.mjs";
import { bankLayout } from "./cache-flow.mjs";
import { bypass } from "./bypass.js";
import { railLift } from "./head-view.mjs";
import { facade } from "./facade.js";
import { locator } from "./map.js";
import { density } from "./resolution.mjs";
import { overview } from "./overview.mjs";
import { portals, mountBanks } from "./hull.js";
import { anodized, faceSection, emitter, starlight } from "./metal.js";
import { floor } from "./floor.js";
import { stationPanels } from "./station-panels.js";
import { instruments } from "./instruments.js";
import { railFaces } from "./light-rails.mjs";
import { clippedBoxes } from "./visibility.js";
import { skyline } from "./skyline.js";
import { tower } from "./tower.mjs";
import { masks } from "./matrix.js";
import { ribbons } from "./ribbons.js";
import { sourceBank } from "./source.js";
import { lettering } from "./lettering.js";
import { optics } from "./optics.js";
import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
export const V = (...v) => new T.Vector3(...v);
export const colors = ["#50f6e3", "#66bcff", "#c894ff", "#ff84bd"];
const { sin, cos, PI } = Math;
export function engine(canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    powerPreference: "high-performance",
  });
  const policy = renderPolicy(renderer.getContext());
  const useBatches = policy !== "hardware";
  let software = policy === "software";
  const pressure = motionPressure();
  const previousView = new T.Matrix4();
  let movingUntil = 0;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(42, 1, 0.09, 180);
  scene.background = new T.Color("#040813");
  scene.fog = new T.FogExp2("#061024", 0.013);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.13;
  controls.minDistance = 0.65;
  controls.maxDistance = 139;
  controls.zoomToCursor = true;
  const sun = new T.DirectionalLight(0xc6eaff, 2.15);
  sun.position.set(-6, 14, 5);
  const rim = new T.DirectionalLight(0x957aff, 2.6);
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
  scene.add(new T.Points(starGeo, starlight()));
  const sky = useBatches ? visibleStars(starGeo) : null;
  const surface = floor(scene);
  let motion,
    jumped = false,
    renderMode = "Auto";
  // Move the optical center into the unobstructed part of the viewport.
  // The orbit target and world-space ray casting remain in scene coordinates.
  let frameMix = 0,
    playbackMix = 0,
    sideMix = 0,
    sideTarget = 0,
    fittedTokens = 0,
    bothStacks = false,
    framing,
    playing = 0,
    desired = 0,
    easing;
  function recompose() {
    const w = innerWidth,
      h = innerHeight;
    if (frameMix === 0 && playbackMix === 0 && sideMix === 0) {
      camera.clearViewOffset();
      return;
    }
    const dock = sideSheet(w, h);
    const fold = !dock && w <= 760;
    const nav = w >= 1210 && !dock ? 172 : 0;
    const covered = (dock || 400) + w * 0.02;
    const open = w - covered - nav;
    const magnification = dock
      ? Math.min(0.87, (open - 14) / Math.min(w * 0.7, h * 1.48))
      : fold
        ? 0.82
        : Math.max(0.4, Math.min(0.92, open / (w * 0.63)));
    const compact = h <= 528 && w >= 450;
    const lift = compact ? Math.min(10, 0.02 * h) : Math.min(54, 0.075 * h);
    const shrink = compact ? 0.044 : h < 760 ? 0.095 : 0.071;
    // A guide may replace a panel or close onto a paused ride. Interpolate
    // their offsets independently so a transition can reverse mid-flight.
    if (
      sideMix > 0 &&
      (framing?.w !== w ||
        framing.h !== h ||
        framing.dual !== bothStacks ||
        framing.tokens !== fittedTokens)
    )
      framing = guideFrame(w, h, bothStacks, fittedTokens);
    const ordinary = frameMix - sideMix;
    const ratio =
      1 +
      ordinary * (magnification - 1) +
      sideMix * ((framing?.scale ?? 1) - 1) -
      shrink * playbackMix;
    const dx =
      ordinary * (fold ? 0 : (covered - nav) * 0.5) +
      sideMix * (framing?.dx ?? 0);
    const dy =
      ordinary * (dock ? -26 : fold ? 0.25 * h : 0) +
      sideMix * (framing?.dy ?? 0) +
      lift * playbackMix;
    camera.setViewOffset(
      w * ratio,
      h * ratio,
      ((ratio - 1) * w) / 2 + dx,
      ((ratio - 1) * h) / 2 + dy,
      w,
      h,
    );
  }
  function compose(
    open,
    time,
    instant = false,
    playback = false,
    side = false,
    tokens = 0,
  ) {
    const space = Number(playback && !open);
    // Retain the same framing while a panel eases closed. A free orbit
    // or tracking shot can use the standard optical offset instead.
    const next =
      tokens && !side && sideSheet(innerWidth, innerHeight) ? tokens : 0;
    const changed = open && fittedTokens !== next;
    if (changed) fittedTokens = next;
    const target = Number(open && (side || next > 0));
    if (
      changed ||
      +open !== desired ||
      space !== playing ||
      sideTarget !== target
    ) {
      sideTarget = target;
      desired = +open;
      playing = space;
      easing = {
        from: frameMix,
        play: playbackMix,
        side: sideMix,
        start: time,
      };
    }
    if (!easing) return;
    const snap =
      instant || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = snap ? 1 : T.MathUtils.smoothstep(time - easing.start, 0, 550);
    // A stationary panel cut only changes the optical centre. Keep the
    // chosen pixel density, including the first frame after a settings
    // change. Flights and scene jumps have their own preview policy.
    if (snap && !jumped && !space && !easing.play) lens.refresh(true);
    frameMix = T.MathUtils.lerp(easing.from, desired, t);
    playbackMix = T.MathUtils.lerp(easing.play, playing, t);
    sideMix = T.MathUtils.lerp(easing.side, sideTarget, t);
    recompose();
    if (t >= 1) easing = null;
  }
  function pixelDensity() {
    return density(
      innerWidth,
      innerHeight,
      devicePixelRatio,
      renderMode,
      software,
      renderer.capabilities.maxTextureSize,
    );
  }
  function resize() {
    const w = innerWidth,
      h = innerHeight;
    camera.aspect = w / h;
    recompose();
    renderer.setPixelRatio(pixelDensity());
    renderer.setSize(w, h, false);
  }
  resize();
  function fly(target = V(), offset, instant = false) {
    offset ??= V(...overview(innerWidth, innerHeight).offset);
    // Consume any remaining OrbitControls inertia away from the visible
    // pose. Keeping its last damping step used to cause a snap on takeoff.
    const place = camera.position.clone(),
      aim = controls.target.clone();
    controls.enableDamping = false;
    controls.update();
    controls.enableDamping = true;
    camera.position.copy(place);
    controls.target.copy(aim);
    camera.lookAt(aim);
    motion = {
      start: performance.now(),
      sample: flightPath(place, aim, target, offset, controls.maxDistance),
    };
    if (instant || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      camera.position.copy(target).add(offset);
      controls.target.copy(target);
      // An immediate destination change is independent of the previous
      // frame. Repeated reduced-motion cuts give no timing evidence
      // about how quickly the adapter can draw a continuous flight.
      jumped = true;
      motion = null;
      controls.update();
    }
  }
  controls.addEventListener("start", () => (motion = null));
  fly(V(...overview(innerWidth, innerHeight).target), null, true);
  const boxGeo = new T.BoxGeometry(),
    orbGeo = new T.PlaneGeometry(2, 2);
  // 16 tokens with at most 9 position pins and 12 query terminals
  // per token, plus one brightest source key per head and block.
  const rings = new T.InstancedBufferAttribute(
    new Float32Array(4 * (16 * (9 + 12) + 12)),
    4,
  ).setUsage(T.DynamicDrawUsage);
  orbGeo.setAttribute("rings", rings);
  const solid = anodized(),
    facadeGlass = facade();
  const frames = portals();
  const finish = cellFinish();
  const orbMat = emitter();
  const light = new T.MeshBasicMaterial();
  // Compute cool key light and grazing reflections per vertex on CPU WebGL.
  // The light strips and the station faces share one draw on CPU WebGL.
  // Only the station vertices carry normals, since the lamps emit light.
  const indicators = new T.ShaderMaterial({
    uniforms: {
      haze: { value: scene.fog.color },
      density: { value: scene.fog.density },
    },
    vertexColors: true,
    vertexShader: `
      varying vec3 radiance;
      varying float distanceFog;
      uniform float density;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        if(dot(normal,normal)<.1){
          radiance=color;
          distanceFog=density*p.z;
          return;
        }
        distanceFog=0.;
        vec3 n=normal;
        vec3 view=normalize(cameraPosition-position);
        vec3 key=normalize(vec3(-6.,14.,5.));
        vec3 edge=normalize(vec3(4.,2.,-7.));
        vec3 sky=mix(vec3(.08,.045,.17),vec3(.36,.49,.77),.5+.5*n.y);
        float glint=pow(max(0.,dot(n,normalize(key+view))),32.);
        float rim=pow(max(0.,1.-abs(dot(n,view))),4.);
        radiance=color*(sky+vec3(.62,.79,1.)*max(0.,dot(n,key))+vec3(.4,.26,1.)*max(0.,dot(n,edge)));
        radiance+=vec3(.065,.14,.22)*rim+vec3(.48,.78,1.)*glint*.27;
      }`,
    fragmentShader: `varying vec3 radiance;varying float distanceFog;uniform vec3 haze;
     void main(){gl_FragColor=vec4(mix(haze,radiance,exp(-distanceFog*distanceFog)),1.);}`,
  });
  const glass = glassPane(scene.fog);
  const glowGeo = new T.PlaneGeometry();
  const glowMat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `
      varying vec2 v;varying vec3 tint;
      void main(){
        v=uv-.5;
        vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        float diameter=instanceMatrix[0][0]*smoothstep(1.,7.,-p.z);
        tint=instanceColor;
        // The derivative of the projected lane center along world Z,
        // in the same view-space units as the billboard diameter.
        float limit=instanceMatrix[2][2];
        if(limit<1.){
          vec3 axis=modelViewMatrix[2].xyz;
          float pitch=instanceMatrix[1][1];
          float projectedPitch=pitch*length(axis.xy+axis.z*p.xy/max(-p.z,.01));
          tint*=clamp(3.45*projectedPitch/max(.01,diameter),limit,1.);
        }
        p.xy+=position.xy*diameter;
        gl_Position=projectionMatrix*p;
      }
    `,
    fragmentShader: `varying vec2 v;varying vec3 tint;void main(){float a=max(0.,1.-2.*length(v));gl_FragColor=vec4(tint,a*a*a*.36);}`,
  });
  const rise = new T.Vector3();
  const selection = new T.Vector3(0, -1, -1);
  const rowScope = { value: -1 };
  const focal = new T.Vector3();
  const lens = optics(
    renderer,
    scene,
    camera,
    controls,
    selection,
    rise,
    rowScope,
    focal,
    surface,
  );
  const mask = masks(selection);
  const gates = instruments(scene, lens, focal, selection, rise, finish, mask);
  lens.quality(software ? 0.58 : 1);
  let machine;
  const traces = ribbons(selection, rise, rowScope, useBatches);
  const { path, line } = traces;
  const labels = lettering(),
    plaque = labels.plaque;
  let boxes = [],
    predictions = [],
    heightScale,
    activeRank = -1;
  const frustum = new T.Frustum(),
    pov = new T.Matrix4();
  let clippers = [];
  function clip(height, fast, lensCamera = camera) {
    if (!clippers.length) return;
    frustum.setFromProjectionMatrix(
      pov.multiplyMatrices(
        lensCamera.projectionMatrix,
        lensCamera.matrixWorldInverse,
      ),
    );
    if (sky)
      sky(
        frustum,
        (4 * 2) / (height * Math.abs(lensCamera.projectionMatrix.elements[5])),
      );
    for (const cull of clippers)
      cull(
        frustum,
        lensCamera.position,
        fast
          ? (0.32 * 2) / (height * lensCamera.projectionMatrix.elements[5])
          : 0,
      );
  }
  const crown = new T.LineSegments(
    new T.EdgesGeometry(new T.BoxGeometry(1, 1, 1)),
    new T.LineBasicMaterial({ color: "#fffdee" }),
  );
  crown.visible = false;
  // The same rank chooses the probability tower and its 16 signed logit
  // terms on the projection wall. Reuse one line buffer on hover.
  const channelFrame = new T.Line(
    new T.BufferGeometry().setAttribute(
      "position",
      new T.BufferAttribute(new Float32Array(3 * 34), 3),
    ),
    new T.LineBasicMaterial({ color: "#fff1ae" }),
  );
  channelFrame.frustumCulled = false;
  channelFrame.visible = false;
  const termBox = new T.LineSegments(
    crown.geometry,
    new T.LineBasicMaterial({ color: "#6dffe0" }),
  );
  termBox.visible = false;
  termBox.scale.set(0.086, 0.245, 0.268);
  let activeTerm = -1;
  scene.add(crown, channelFrame, termBox);
  function outline(rank = -1, channel = -1) {
    const has = !!predictions[rank];
    rank = has ? rank : -1;
    if (!has) channel = -1;
    if (rank === activeRank && activeTerm === channel) return;
    activeTerm = channel;
    mask.mark(rank, channel);
    termBox.visible = channel >= 0;
    activeRank = rank;
    if (has) {
      const { x, z, height } = tower(rank, predictions, heightScale);
      const port = columnZ(rank, predictions.length);
      if (termBox.visible) termBox.position.set(wallX, cellY(channel), port);
      const line = channelFrame.geometry.getAttribute("position");
      const wall = 12.057;
      line.setXYZ(0, wall, 2.35, port);
      line.setXYZ(1, wall, 2.35, port - 0.145);
      line.setXYZ(2, wall, -2.35, port - 0.145);
      line.setXYZ(3, wall, -2.35, port + 0.145);
      line.setXYZ(4, wall, 2.35, port + 0.145);
      const start = V(wall, 2.35, port),
        end = V(x, height - 2.37 + 0.45, z);
      const peak = Math.max(start.y, end.y) + 1;
      const curve = new T.CubicBezierCurve3(
        start,
        V(wall + 0.2, peak, port),
        V(x, peak, z),
        end,
      );
      for (let i = 0; i <= 28; i++) {
        const pt = curve.getPoint(i / 28);
        line.setXYZ(i + 5, pt.x, pt.y, pt.z);
      }
      line.needsUpdate = true;
      crown.position.set(x, -2.16 + height * 0.5, z);
      crown.scale.set(0.93, height + 0.6, 1.13);
    }
    if (has || crown.visible) lens.refresh();
    crown.visible = channelFrame.visible = has;
  }
  const focusCell = new T.LineSegments(
    crown.geometry,
    new T.LineBasicMaterial({ color: "#fff5aa" }),
  );
  focusCell.visible = false;
  scene.add(focusCell);
  let slots = [];
  const selectedInput = { t: -1, d: -1 };
  function cell(t = -1, d = -1) {
    const slot = slots[t],
      mark = slot?.cells[d];
    if (!mark && !focusCell.visible) return;
    focusCell.visible = !!mark;
    if (mark) {
      focusCell.position.copy(mark.p);
      focusCell.scale.set(0.009, 0.132, slot.pitch);
    }
    lens.refresh();
  }
  function build(model) {
    bothStacks = !!model.encoder;
    surface(model);
    boxes = [];
    clippers = [];
    predictions = model.ranking;
    heightScale = model.heightScale;
    outline();
    labels.begin();
    frames.begin();
    traces.begin();
    const seeds = [];
    const transfers = exchanges(traces.visible, selection, rise);
    transfers.gauges = [];
    transfers.raisedGate = gates.raisedGate;
    // Preserve packet phase and background position across prompt/config changes.
    let stream = 0x325842;
    function jitter() {
      stream = (Math.imul(stream, 1664525) + 1013904223) >>> 0;
      return stream / 4294967296;
    }
    function seed(x, y, z, type, target, speed, c, id = 0, q = -1, k = -1) {
      seeds.push([
        x,
        y,
        z,
        type,
        target,
        speed,
        jitter(),
        ...new T.Color(c).toArray(),
        id,
        q,
        k,
      ]);
    }
    for (let i = 0; i < 580; i++)
      seed(
        jitter() * 38 - 19,
        jitter() * 10 - 5,
        jitter() * 12 - 6,
        3,
        0,
        0.08,
        colors[i % 4],
      );
    const zone = (
      section,
      l,
      x,
      y,
      z,
      width,
      height,
      depth,
      head = 0,
      token = model.tokens.length - 1,
      caption = "",
      rank = -1,
      key = -1,
      contact = null,
    ) => {
      boxes.push({
        contact,
        box: new T.Box3().setFromCenterAndSize(
          V(x, y, z),
          V(width, height, depth),
        ),
        section,
        l,
        head,
        token,
        caption,
        rank,
        key,
      });
    };
    if (machine) {
      scene.remove(machine);
      machine.traverse((m) => {
        if (m.isInstancedMesh) m.dispose();
        else if (m.isMesh) m.geometry.dispose();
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
    // Facing the camera only needs one scale component. Reuse the
    // other two for row pitch and a lower bound of one light per row.
    const glow = (x, y, z, r, c, pitch = r, count = 1) =>
      put(glowGeo, glowMat, x, y, z, r, pitch, 1 / count, c);
    let globe = 0;
    const orb = (x, y, z, r, c, q) => {
      put(orbGeo, orbMat, x, y, z, r, r, r, c);
      if (q) rings.setXYZW(globe, ...q.map(lumens));
      else rings.setXYZW(globe, 0, 0, 0, 0);
      globe++;
    };
    const steel = "#233653",
      dark = "#0d192f",
      mint = colors[0],
      blue = colors[1],
      violet = colors[2],
      gold = "#ffbd62";
    const n = model.tokens.length,
      z = (i) => portZ(i, n);
    for (let j = 0; j < 200; j++)
      seed(
        0,
        0.29 * sin(j),
        z(j % n),
        0,
        0,
        0.11 + 0.006 * (j % 9),
        j % 3 ? mint : "#ffffff",
      );
    mountBanks(racks, box, led);
    function arch(x, c) {
      frames.add(x, c);
      for (const side of [-1, 1]) glow(x, 2.51, side * 3.26, 1.94, c);
      box(x, 0, 0, 0.03, 5.6, 6.8, c, glass);
    }
    function base(x, w, c) {
      box(x, -3.12, 0, w, 0.42, 7.65, dark);
      box(x, -3.39, 0, w * 0.93, 0.19, 7.35, steel);
      for (const s of [-1, 1]) {
        led(x, -3.09, 3.84 * s, w, 0.042, 0.04, c);
        led(x + (s * w) / 2, -3.1, 0, 0.046, 0.056, 7.6, c);
      }
      // Segmented floor plates, recessed status bars and load-bearing piers.
      const baseLight = new T.Color(c).multiplyScalar(0.47);
      for (let i = 0; i < 7; i++) {
        const z = (i - 3) * 1.035;
        box(x, -2.89, z, w * 0.95, 0.072, 0.997, steel);
        for (const side of [-1, 1]) {
          box(x + w * 0.435 * side, -2.851, z, 0.065, 0.026, 0.794, dark);
          led(x + w * 0.435 * side, -2.832, z, 0.034, 0.013, 0.44, baseLight);
        }
      }
      for (const end of [-1, 1]) {
        box(x + w * 0.5 * end, -3.11, 0, 0.11, 0.34, 7.3, steel);
        led(x + w * 0.5 * end + 0.061 * end, -3.12, 0, 0.014, 0.04, 7.24, c);
        for (const side of [-1, 1]) {
          const u = x + end * w * 0.343,
            v = side * 2.92;
          box(u, -3.88, v, w * 0.22, 1, 1.1, dark);
          box(u, -4.28, v, w * 0.26, 0.29, 1.41, steel);
          box(u, -3.72, v, w * 0.247, 0.145, 1.26, steel);
          led(u, -4.12, v, w * 0.249, 0.05, 1.33, baseLight);
          for (let j = 0; j < 4; j++)
            led(
              u + (j - 1.5) * w * 0.034,
              -3.949,
              v + side * 0.56,
              0.064,
              0.179,
              0.021,
              baseLight,
            );
        }
      }
    }
    bypass(model, { box, led, path, seed, zone });
    base(-12.6, 4.4, mint);
    arch(-10.75, mint);
    // The input floats over a powered platen. The opening stays clear
    // for the interior camera track just above the token faces.
    box(-12.99, -2.62, 0, 3.08, 0.43, 6.65, dark);
    box(-12.99, -2.41, 0, 2.96, 0.16, 6.4, steel);
    box(-12.99, -0.934, 0, 2.93, 0.16, 6.48, steel);
    led(-12.99, -1.03, 0, 2.92, 0.037, 6.44, mint);
    for (let side of [-1, 1]) {
      box(-12.99, -1.68, side * 3.04, 2.8, 1.46, 0.31, dark);
      for (let i = 0; i < 7; i++)
        led(-14.4, -2.11 + i * 0.132, side * 3.04, 0.02, 0.046, 0.265, mint);
    }
    slots = sockets(model, z);
    transfers.entry = {
      slots,
      selection: selectedInput,
      position: model.cfg.position,
      offsets: model.offsets,
    };
    slots.forEach((socket, i) => {
      box(-12.98, -1.72, z(i), 2.57, 1.17, Math.min(0.68, 4.81 / n), dark);
      led(-14.28, -1.72, z(i), 0.05, 0.89, Math.min(0.072, 1 / n), mint);
      led(-12.99, -0.77, z(i), 2.54, 0.08, Math.min(0.49, 4.21 / n), mint);
      const depth = socket.span;
      stamp(socket, frames.facet);
      boxes.push(socket);
      zone(
        "Input",
        0,
        -13,
        0,
        z(i),
        2.738,
        1.526,
        depth,
        0,
        i,
        model.tokens[i],
      );
      plaque(
        Array.from(model.tokens[i]).slice(0, 14).join(""),
        mint,
        -13,
        0.726,
        z(i),
        2.174,
        depth - 0.134,
        "up",
      );
      glow(-13, 0.85, z(i), 1.85, mint, z(1) - z(0), n);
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
    positionBank(model, { path, box, led, orb, zone, glow });
    model.layers.forEach(({ rows, cache, store }, l) => {
      const x = -9.6 + l * 7;
      base(x + 2.9, 6.62, blue);
      plaque(
        "0" + (l + 1) + " / " + model.cfg.attention,
        blue,
        x + 1.4,
        -3.11,
        3.88,
        2.43,
        0.34,
      );
      plaque(model.cfg.norm, mint, x - 0.24, 2.92, 0, 2.2, 0.24, "left");
      plaque(
        "KV · " + model.cfg.precision,
        blue,
        x + 1.74,
        -1.685,
        4.49,
        1.92,
        0.25,
      );
      plaque("MASK", mint, x + 1.84, 2.99, 3.57, 1.5, 0.3);
      plaque(model.cfg.mlp, violet, x + 4.88, -3.11, 3.88, 2.4, 0.34);
      arch(x, model.cfg.norm === "RMSNorm" ? blue : mint);
      transfers.gauges[l] = mountGates(model, l, frames.facet, boxes);
      if (model.encoder) {
        const { x: u, y, z, scale: s } = crossFrame(l);
        const rimContact = frames.add(u, gold, y, z, s, true);
        box(u, y, z, 6.8 * s, 5.6 * s, 0.03, gold, glass);
        plaque(
          "PRE · CROSS",
          gold,
          u,
          y + 2.92 * s,
          z + 0.227 * s,
          2.14 * s,
          0.25 * s,
        );
        // Carry the frame above the service aisle on twin outriggers.
        for (const sign of [-1, 1]) {
          const xx = u + sign * 2.07 * s;
          const upper = y - 3.025 * s;
          const deck = -3.11;
          box(xx, upper, -4.715, 0.231, 0.195, 1.922, steel);
          box(
            xx,
            (upper + deck) / 2,
            -3.744,
            0.235,
            upper - deck + 0.16,
            0.216,
            steel,
          );
          box(xx, deck, -3.772, 0.315, 0.284, 0.321, dark);
          led(xx, deck, -3.943, 0.193, 0.085, 0.026, gold);

          led(xx, y - 2.923 * s, -4.685, 0.112, 0.063, 1.408, gold);
        }
        zone(
          "Normalization",
          l,
          u,
          y,
          z,
          7.3 * s,
          6.24 * s,
          0.39 * s,
          0,
          n - 1,
          model.cfg.norm + " · " + gateNames[2],
          -1,
          { site: 2, channel: 0 },
          rimContact,
        );
      }
      for (const site of [0, 1])
        zone(
          "Normalization",
          l,
          gateX(l, site),
          0,
          0,
          0.382,
          6.2,
          7.1,
          0,
          n - 1,
          model.cfg.norm + " · " + gateNames[site],
          -1,
          { site, channel: 0 },
        );
      zone("Residual", l, x + 1.7, 0, 0, 2.94, 0.82, 6.3);
      zone(
        "Attention",
        l,
        x + 1.7,
        -2.38,
        0,
        2.94,
        0.88,
        6.3,
        0,
        n - 1,
        "KV cache",
      );
      zone(
        "Attention",
        l,
        x + 1.87,
        1.98,
        3.55,
        1.55,
        1.55,
        0.14,
        0,
        n - 1,
        "Mask",
      );
      for (let h = 0; h < 4; h++) {
        const ax = x + 0.55 + h * 0.72;
        zone(
          "Attention",
          l,
          ax,
          3.43,
          0,
          0.7,
          5.92,
          6.3,
          h,
          n - 1,
          "Head " + (h + 1),
        );
      }
      arch(x + 3.42, violet);
      // Four query projections remain independent even when K and V are shared.
      for (let band = 0; band < 3; band++) {
        const projections = [cache.at(-1).Q, cache.at(-1).K, cache.at(-1).V][
          band
        ];
        const y = -0.57 - band * 0.36;
        projections.forEach((v, g) => {
          const gx = x + 0.8 + g * 0.64;
          box(gx, y, 0, 0.55, 0.28, 6.4, steel);
          v.forEach((a, j) =>
            led(
              gx - 0.18 + j * 0.12,
              y,
              3.22,
              0.095,
              0.2,
              0.04,
              new T.Color(colors[g]).multiplyScalar(0.5 + 0.4 * Math.tanh(a)),
            ),
          );
        });
      }
      const channels = cache[0].latent ? 1 : model.groups;
      const { depth, pitch } = bankLayout(store);
      for (let g = 0; g < channels; g++) {
        const x0 = x + 1.7 + 0.64 * (g - (channels - 1) / 2);
        const z0 = 3.67 + depth + (store.pages.length > 1 ? 0.15 : 0);
        for (const side of [-1, 1]) {
          box(
            x0 + side * 0.283,
            -2.47,
            3.67 + depth * 0.5,
            0.038,
            1.31,
            depth + 0.06,
            steel,
          );
          seed(x0 + side * 0.237, -2.97, z0 + 0.062, -7, pitch, l, mint);
        }
      }
      box(x + 1.7, -2.3, 3.57, 2.88, 1.58, 0.11, dark);
      for (const s of [-1, 1])
        led(x + 1.7 + s * 1.42, -2.32, 4.12, 0.04, 1.6, 0.05, blue);
      for (let band = 0; band < 3; band++)
        plaque(
          ["Q", "K", "V"][band],
          colors[band],
          x + 0.29,
          -0.57 - band * 0.36,
          3.36,
          0.32,
          0.28,
        );
      // Attention above the residual bus, with edge width and intensity set by softmax.
      rows.forEach((row, i) => {
        row.heads.forEach(({ weights }, h) => {
          const ax = x + 0.55 + h * 0.72,
            c = colors[h];
          const q = cache[i].Q[h];
          orb(ax, 0.62, z(i), terminalRadius, c, q);
          boxes.push(terminal(ax, z(i), l, h, i, q));
          path(
            (t) => V(ax, 0.62 + 0.005 * t, z(i)),
            1,
            0.032,
            new T.Color(c).multiplyScalar(0.43),
            { l, head: h, stem: true },
          );
          seed(ax, 0.62, z(i), 6, 0, 0.33, c, 1 + l * 4 + h, i);
          weights.forEach((w, j) => {
            if (!w) return;
            const point = selfArc(ax, z(j), z(i));
            transfers.register("self", l, h, i, j, w, c, point);
            const tone = new T.Color(c).multiplyScalar(0.13 + 1.37 * w);
            if (i !== j)
              seed(
                ax,
                0.62,
                z(j),
                1,
                z(i),
                0.4 + w * 0.52,
                c,
                1 + l * 4 + h,
                i,
                j,
              );
            const steps = i === j ? loopSteps : n > 9 ? 14 : 28;
            // Concentrate spans around the crown, where projected curvature peaks.
            const sample =
              i === j ? point : (u) => point(u + 0.075 * sin(2 * PI * u));
            path(sample, steps, 0.019 + 0.074 * w, tone, {
              section: "Attention",
              l,
              head: h,
              token: i,
              key: j,
              caption:
                "Head " +
                (h + 1) +
                " · " +
                model.tokens[i] +
                " → " +
                model.tokens[j] +
                " · " +
                (w * 100).toFixed(2) +
                "%",
            });
          });
        });
        // Per-token K/V memory under each attention bank.
        for (
          let g = 0;
          g < (model.cfg.attention === "MLA" ? 1 : model.groups);
          g++
        ) {
          const v = cache[i].latent || cache[i].K[g];
          const ax = x + 1.7 + 0.64 * (g - (channels - 1) / 2);
          const page = Math.floor(i / store.pageSize);
          const port = 3.67 + depth / 2 + (page % 2) * 0.15;
          const level = -2.97 + i * pitch;
          const face = port + depth / 2 + 0.012;
          box(ax, level, port, 0.51, pitch * 0.82, depth, steel);
          const lamp = (dx, width, values, color) =>
            led(
              ax + dx,
              level,
              face,
              width,
              pitch * 0.593,
              0.023,
              new T.Color(color).multiplyScalar(
                0.178 + 0.87 * Math.tanh(Math.hypot(...values) / 2),
              ),
            );
          if (cache[i].latent) lamp(0, 0.411, v, gold);
          else {
            lamp(-0.109, 0.19, v, "#50d3ff");
            lamp(0.109, 0.19, cache[i].V[g], "#c787ff");
          }
          if (i < model.reuse)
            led(ax, level, face + 0.017, 0.023, pitch * 0.706, 0.018, mint);
          zone(
            "KV cache",
            l,
            ax,
            level,
            face,
            0.507,
            pitch * 0.994,
            0.053,
            cache[i].latent ? 0 : (g * 4) / model.groups,
            i,
            (cache[i].latent ? "Latent" : "KV " + (g + 1)) +
              " · T" +
              (i + 1) +
              " · P" +
              (page + 1) +
              (i < model.reuse ? " · Reused" : ""),
          );
          if (model.cfg.layout === "Paged" && i % 4 === 0)
            led(
              ax,
              level - pitch * 0.51,
              port,
              0.56,
              0.028,
              depth + 0.04,
              colors[page],
            );
          box(ax, -2.38, z(i), 0.53, depth, Math.min(0.78, 4.9 / n), dark);
          v.forEach((a, j) =>
            led(
              ax - 0.27,
              -2.38 + (j - 1.5) * depth * 0.22,
              z(i),
              0.03,
              0.055,
              Math.min(0.65, 4.2 / n),
              new T.Color(blue).multiplyScalar(0.6 + 0.35 * Math.tanh(a)),
            ),
          );
        }
      });
      for (let h = 0; h < 4; h++) glow(x + 0.55 + h * 0.72, 1, 0, 5, colors[h]);
    });
    const chambers = [];
    if (model.encoder)
      transfers.source = sourceBank(model, {
        register: transfers.register,
        sourcePipes: (transfers.sourcePipes = []),
        boxes,
        chambers,
        V,
        frames,
        orb,
        glass,
        box,
        led,
        glow,
        line,
        path,
        plaque,
        zone,
        seed,
        colors,
      });

    machine.add(
      expansion(model, finish, useBatches ? clippers : null, {
        pipes: transfers.pipes,
        all: chambers,
        V,
        box,
        led,
        plaque,
        zone,
        glow,
        path,
        seed,
      }),
    );
    transfers.score = gates.score;
    transfers.readout = readoutPaths(model);
    boxes.push(projectionGrid(model));
    skyline(model, {
      V,
      box,
      led,
      base,
      arch,
      glow,
      path,
      plaque,
      seed,
      zone,
      facadeGlass,
    });
    visor(box, glass);
    rings.clearUpdateRanges();
    rings.addUpdateRange(0, 4 * globe);
    rings.needsUpdate = true;
    for (const { geo, mat, items } of batches.values()) {
      // On CPU rasterizers a separate tiny instance per LED or beam
      // costs more than drawing a single contiguous, indexed buffer.
      if (useBatches && (mat === solid || mat === light)) {
        const merged = new T.BufferGeometry();
        const parts = [];
        const pos = [],
          normal = [],
          sections = [],
          rgb = [],
          indices = [];
        const vertex = V(),
          dir = V(),
          nm = new T.Matrix3();
        for (const [matrix, c] of items) {
          const offset = pos.length / 3;
          nm.getNormalMatrix(matrix);
          if (geo === boxGeo) {
            const el = matrix.elements;
            const bounds = new T.Box3().setFromCenterAndSize(
              V(el[12], el[13], el[14]),
              V(el[0], el[5], el[10]),
            );
            parts.push({ bounds, offset: indices.length });
          }
          if (mat === light && geo === boxGeo) {
            // Reuse opposite corners for all faces. Even a very
            // thin rail can span the screen when viewed along a lane.
            for (let k = 0; k < 8; k++) {
              pos.push(
                ...vertex
                  .fromBufferAttribute(geo.attributes.position, k)
                  .applyMatrix4(matrix)
                  .toArray(),
              );
              rgb.push(c.r, c.g, c.b);
            }
            for (const k of railFaces) indices.push(offset + k);
            continue;
          }
          for (let j = 0; j < geo.attributes.position.count; j++) {
            vertex.fromBufferAttribute(geo.attributes.position, j);
            if (mat === solid) {
              const m = matrix.elements;
              faceSection(sections, vertex, j, m[0], m[5], m[10]);
            }
            pos.push(...vertex.applyMatrix4(matrix).toArray());
            rgb.push(c.r, c.g, c.b);
            if (mat === solid)
              normal.push(
                ...dir
                  .fromBufferAttribute(geo.attributes.normal, j)
                  .applyNormalMatrix(nm)
                  .toArray(),
              );
          }
          if (geo.index)
            for (const j of geo.index.array) indices.push(j + offset);
        }
        const bank = mat === light ? gems.append(pos, rgb, indices) : null;
        if (indices.length) merged.setIndex(indices);
        for (const [name, arr, width] of [
          ["position", pos, 3],
          ["normal", bank?.normalData ?? normal, 3],
          ["section", sections, 4],
          ["color", rgb, 3],
        ])
          if (arr.length)
            merged.setAttribute(name, new T.Float32BufferAttribute(arr, width));
        if (parts.length)
          clippers.push(clippedBoxes(merged, parts, bank?.clip));
        machine.add(new T.Mesh(merged, mat === light ? indicators : solid));
        continue;
      }
      const m = new T.InstancedMesh(geo, mat, items.length);
      items.forEach(([matrix, c], i) => {
        m.setMatrixAt(i, matrix);
        m.setColorAt(i, c);
      });
      if (mat === glass) m.renderOrder = 3;
      machine.add(m);
    }
    const screens = mask.build(model);
    if (useBatches)
      clippers.push(
        matrixStrips(
          screens.geometry,
          model.tokens.length,
          model.ranking.length,
          model.final.output.length,
        ),
      );
    machine.add(
      labels.finish(),
      frames.finish(useBatches ? clippers : null),
      traces.finish(useBatches ? clippers : null),
      screens,
    );
    lens.load(
      seeds,
      model.tokens.length,
      model.encoder,
      model.layers[0].store,
      transfers,
    );
    gates.load(model);
  }
  const pointer = new T.Raycaster();
  const beacons = new T.InstancedMesh(
    new T.OctahedronGeometry(0.122),
    new T.MeshPhongMaterial({
      emissive: 0x081229,
      shininess: 16,
      specular: 0x141722,
    }),
    256,
  );
  const marker = new T.Mesh(
    new T.OctahedronGeometry(0.235),
    new T.MeshBasicMaterial({ color: 0xffffff, wireframe: true }),
  );
  marker.visible = false;
  let stations, gems;
  const racks = [];
  function install(entries, stages) {
    stations = stationPanels(entries, stages, scene, lens);
    const known = new Set();
    entries.forEach(({ point, stage, bank, rack }, i) => {
      const [x, y, z] = point;
      const color = stages[stage][2];
      beacons.setMatrixAt(i, new T.Matrix4().makeTranslation(x, y, z));
      beacons.setColorAt(i, new T.Color(color).multiplyScalar(0.58));
      const key = stage + "/" + bank;
      if (!known.has(key)) {
        racks.push({ rack, stage, color });
        known.add(key);
      }
    });
    if (useBatches) gems = diamonds(beacons, entries.length);
    else scene.add(beacons);
    scene.add(marker);
  }
  function pick(x, y) {
    camera.updateMatrixWorld();
    pointer.setFromCamera(
      { x: (x / innerWidth) * 2 - 1, y: 1 - (y / innerHeight) * 2 },
      camera,
    );
    const packet = lens.pick(pointer.ray);
    if (packet) return packet;
    const dial = gates.pick(pointer.ray);
    if (dial) return dial;
    const plate = stations.pick(pointer.ray);
    if (plate) return plate;
    // A visitor inside a transparent gate can be closer to its edge
    // than the camera's clipping plane. That edge can't be visible.
    const cosine = pointer.ray.direction.dot(camera.getWorldDirection(V()));
    pointer.near = camera.near / cosine;
    pointer.far = camera.far / cosine;
    const hit = pointer.intersectObject(beacons, false)[0];
    // The analytical component bounds include empty space between beams.
    if (hit) return { entry: hit.instanceId };
    let closest = Infinity,
      result = null;
    const v = V();
    const rays = [0, 1, 2].map((l) => {
      const ray = pointer.ray.clone();
      ray.origin.y -= rise.getComponent(l);
      return ray;
    });
    const possible = new Set();
    let headFallback,
      headDistance = Infinity;
    for (const zone of boxes) {
      const isArc = zone.caption.startsWith("Head ");
      const ray = isArc ? rays[zone.l] : pointer.ray;
      if (!ray.intersectBox(zone.box, v)) continue;
      const d = zone.contact ? zone.contact(ray) : v.distanceTo(ray.origin);
      if (d < pointer.near || d > pointer.far) continue;
      if (isArc) {
        const bank = Math.floor((selection.x - 1) / 4);
        if (bank === zone.l && selection.x !== zone.l * 4 + zone.head + 1)
          continue;
        possible.add(zone.l);
        // The bounds only accelerate ribbon picking. A real surface,
        // including one visible through a gap between heads, takes
        // precedence over the empty space at either end of the box.
        if (d < headDistance && !zone.box.containsPoint(ray.origin)) {
          headDistance = d;
          headFallback = zone;
        }
        continue;
      }
      if (d < closest) {
        const resolved = zone.resolve
          ? zone.resolve(v)
          : zone.caption === "Mask"
            ? mask.cellAt(zone.l, v)
            : zone;
        if (!resolved) continue;
        closest = d;
        result = resolved;
      }
    }
    let limit = closest;
    for (const l of possible) {
      const arc = traces.intersect(
        rays[l],
        pointer.near,
        pointer.far,
        limit,
        l,
      );
      if (arc) {
        result = arc;
        limit = arc.d;
      }
    }
    return (
      traces.crossHit(pointer.ray, pointer.near, pointer.far, limit) ??
      result ??
      headFallback
    );
  }
  let hover;
  function highlight(entry) {
    if (entry !== hover) lens.refresh();
    hover = entry;
    stations.mark(entry);
    if (entry) marker.position.set(...entry.point);
  }
  let lift;
  function expand(layer = -1, instant = false, matrix = false) {
    const destination = V();
    if (layer >= 0)
      destination.setComponent(
        layer,
        railLift(innerWidth / innerHeight < 0.76, matrix),
      );
    if (instant || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lift = null;
      rise.copy(destination);
      lens.refresh();
    } else if (!destination.equals(lift?.destination || rise))
      lift = { start: performance.now(), from: rise.clone(), destination };
  }
  function frame(time, progress, plane, trace, receipt) {
    if (lift) {
      const k = T.MathUtils.smoothstep(time - lift.start, 0, 1100);
      rise.lerpVectors(lift.from, lift.destination, k);
      lens.refresh();
      if (k >= 1) lift = null;
    }
    if (motion) {
      const t = (time - motion.start) / 1200;
      motion.sample(t, camera.position, controls.target);
      if (t >= 1) motion = null;
    }
    controls.update();
    camera.updateMatrixWorld();
    // A generic adapter starts with compact geometry at full quality.
    // If it struggles, change only the motion resolution. No buffers
    // or materials are replaced during the ride.
    if (useBatches && !software) {
      if (!previousView.equals(camera.matrixWorld)) movingUntil = time + 160;
      const active =
        time < movingUntil && renderMode === "Auto" && !document.hidden;
      previousView.copy(camera.matrixWorld);
      if (pressure(time, active && !jumped)) {
        software = true;
        lens.quality(0.58);
      }
    }
    const distance = Math.hypot(camera.position.y, camera.position.z);
    glass.uniforms.brightness.value =
      0.019 + 0.054 * T.MathUtils.smoothstep(distance, 1, 9);
    const lifting = gates.animate(time);
    const animating = !!(motion || lift || easing || lifting);
    const docked = stations.tick(camera, time);
    marker.visible = !!hover && !docked;
    const rendered = lens.render(
      time,
      progress,
      plane,
      clip,
      pixelDensity(),
      software,
      trace,
      receipt,
      jumped,
      animating,
    );
    jumped = false;
    return rendered;
  }
  return {
    interrupt() {
      motion = null;
    },
    scope(index) {
      if (rowScope.value === index) return;
      rowScope.value = index;
      lens.refresh();
    },
    locate: locator(scene, lens),
    gates: gates.set,
    subject: gates.subject,
    selectSource: gates.source,
    previewScore: gates.previewScore,
    selectChannel(t = -1, d = -1, neuron = -1) {
      selectedInput.t = t;
      selectedInput.d = d;
      gates.channel(t, d, neuron);
    },
    cell,
    expand,
    selectEdge(layer = -1, head = -1, token = -1, key = -1) {
      const id = layer < 0 || head < 0 ? 0 : layer * 4 + head + 1;
      if (selection.x === id && selection.y === token && selection.z === key)
        return;
      selection.set(id, token, key);
      gates.edge();
      lens.refresh();
    },
    compose,
    outline,
    install,
    dock(entry, instant) {
      stations.show(entry, instant);
    },
    pick,
    highlight,
    frame,
    build,
    fly,
    resize() {
      resize();
      lens.refresh(matchMedia("(prefers-reduced-motion: reduce)").matches);
    },
    camera,
    controls,
    renderer,
    release: lens.release,
    delayView(elapsed) {
      // A new GL context has no cached scene or depth buffer. Keep the
      // model, selection and in-flight transforms at the interrupted pose.
      for (const tween of [motion, lift, easing])
        if (tween) tween.start += elapsed;
      gates.delay(elapsed);
      stations.delay(elapsed);
    },
    recover() {
      lens.restore();
      resize();
    },
    quality(mode) {
      renderMode = mode;
      lens.quality(
        mode === "Cinematic"
          ? 1
          : mode === "Performance"
            ? 0.54
            : software
              ? 0.58
              : 1,
        mode === "Auto",
      );
      resize();
    },
  };
}
