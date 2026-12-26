import { gateBase } from "./norm-view.mjs";
import { chamberBase } from "./reactor.mjs";
import { pulseLayer } from "./pulse.js";
import { bankLayout, recordsAt } from "./cache-flow.mjs";
import { bypassShader } from "./junctions.mjs";
import { releaseGraphics } from "./recovery.js";
import { reflection } from "./mirror.mjs";
import { airPass, lightPass, filmPass } from "./illumination.js";
import { feedback } from "./feedback.js";
import { packets as transport } from "./packets.js";
import { motionQuality } from "./resolution.mjs";
import * as T from "three";
// The machine and lens use a common depth buffer. A stationary camera can
// reuse both, while token packets keep their own time and depth tests.
export function optics(
  renderer,
  scene,
  camera,
  controls,
  selection,
  rise,
  rowScope,
  focal,
  surface,
) {
  const view = new T.WebGLRenderTarget(1, 1, {
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
  });
  const glow = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const air = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const film = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const hold = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const mirror = reflection(scene, surface.plane);
  const uniforms = {
    ...mirror.uniforms,
    twin: { value: 0 },
    district: { value: new T.Vector3() },
    districtSize: { value: new T.Vector3() },
    reading: { value: new T.Vector2() },
    held: { value: film.texture },
    blend: { value: 1 },
    source: { value: view.texture },
    rowScope,
    focal: { value: focal },
    rise: { value: rise },
    selection: { value: selection },
    depthMap: { value: view.depthTexture },
    bloom: { value: glow.texture },
    atmosphere: { value: air.texture },
    focus: { value: 35 },
    pixel: { value: new T.Vector2() },
    clock: { value: 0 },
    sweep: { value: -60 },
    inPass: { value: 0 },
    fillKV: { value: new T.Vector3() },
    addressing: { value: new T.Vector3() },
    projecting: { value: -1 },
    addAt: { value: -100 },
    plane: { value: 0 },
    eye: { value: camera.matrixWorld },
    projectInv: { value: camera.projectionMatrixInverse },
    still: { value: film.texture },
    resolution: { value: new T.Vector2() },
  };
  const quad = new T.PlaneGeometry(2, 2);
  function pass(code) {
    return new T.Mesh(
      quad,
      new T.ShaderMaterial({
        uniforms,
        depthWrite: false,
        depthTest: false,
        vertexShader: `varying vec2 v;
          varying vec3 worldRay;
          uniform mat4 projectInv,eye;
          void main(){
            v=uv;
            // A perspective ray per unit of view depth is affine in NDC.
            // Interpolate its direction across both screen triangles.
            vec3 dir=(projectInv*vec4(position.xy,0.,1.)).xyz;
            worldRay=mat3(eye)*dir;
            gl_Position=vec4(position.xy,0.,1.);
          }`,
        // On folds, keep the lit half-width beyond the outer Q label at 1.851.
        fragmentShader: `varying vec2 v; varying vec3 worldRay; uniform sampler2D source,depthMap,bloom,still;uniform float focus,clock,sweep,plane;uniform vec3 rise,focal,district,districtSize;uniform vec2 pixel,reading;uniform vec3 fillKV,addressing;uniform mat4 eye,projectInv;
float linearDepth(float d){return .09*180./(180.-d*(180.-.09));}
float spot(vec3 p){
 if(districtSize.x>0.){
  vec3 outside=max(abs(p-district)-districtSize*.5,vec3(0.));
  return 1.22-1.05*smoothstep(.0,.79,length(outside));
 }
 if(dot(rise,rise)==0. && focal.y==0. && reading.y==0.)return 1.;
 float factor=1.-reading.y*smoothstep(.25,.94,abs(p.z-reading.x))*.855;
 for(int i=0;i<3;i++){
   if(rise[i]==0.)continue;
   float activeHead=smoothstep(0.,3.12,rise[i]);
   float center=-7.97+7.*float(i);
   float y=p.y-max(0.,rise[i]-3.12);
   float selected=(1.-smoothstep(1.79,1.99,abs(p.x-center)))*smoothstep(1.18,1.41,y)*(1.-smoothstep(3.03,3.4,abs(p.z)));
   float maskPlate=(1.-smoothstep(.57,.86,abs(p.x-center+.37)))*smoothstep(3.1,3.51,y)*smoothstep(.65,1.02,p.z)*(1.-smoothstep(6.28,6.56,p.z));
   float foldMask=(1.-smoothstep(.31,.42,abs(p.x-center+2.63)))*smoothstep(-2.93,-2.61,y)*(1.-smoothstep(2.89,3.13,y))*(1.-smoothstep(1.88,2.01,abs(p.z-.816)));
   selected=max(selected,mix(maskPlate,foldMask,smoothstep(5.64,7.52,rise[i])));
   factor*=1.-activeHead*(1.-selected)*.94;
 }
if(focal.z==4.||focal.y==0.)return factor;
float radius=focal.z==7.?3.52:.34;
float depth=focal.z==7.?3.19:3.7;
float deck=focal.z==7.?p.y-${chamberBase}+2.99:focal.z==3.?p.y-${gateBase}+2.99:p.y;
float local=(1.-smoothstep(radius,radius+.31,abs(p.x-focal.x)))*smoothstep(2.84,3.1,deck)*(1.-smoothstep(depth,depth+.2,abs(p.z)));
if(focal.z==1.)local=smoothstep(.62,.83,p.y)*(1.-smoothstep(3.49,3.82,abs(p.z)))*(1.-smoothstep(1.85,2.12,abs(p.x-focal.x)));
if(focal.z==5.||focal.z==6.||focal.z>=9.)local=smoothstep(4.56,5.1,p.z)*(1.-smoothstep(4.8,5.3,abs(p.x-focal.x)))*smoothstep(-4.2,-3.85,p.y);
if(focal.z>=11.)local=smoothstep(7.69,7.97,p.y)*(1.-smoothstep(1.9,2.4,abs(p.x-focal.x)));
if(focal.z==14.)local=smoothstep(7.85,8.08,p.y)*(1.-smoothstep(.75,.93,abs(p.x-focal.x)));
if(focal.z==13.)local=smoothstep(5.17,5.53,p.y)*(1.-smoothstep(.36,.71,abs(p.x-focal.x)))*(1.-smoothstep(3.8,4.,abs(p.z)));
return factor*(1.-focal.y*(1.-local)*.95);}
 ${code}`,
      }),
    );
  }
  const bright = pass(lightPass);
  const lens = pass(filmPass);
  const veil = pass(airPass);
  veil.frustumCulled = false;
  const illuminate = ` if(sweep>-40.){
 float z=texture2D(depthMap,v).r;
 vec3 p=worldRay*linearDepth(z)+eye[3].xyz;
 // A soft boundary avoids frame-to-frame shimmer on the vault faces
 // near z = ±4.5, including roundoff in depth reconstruction.
 float corridor=1.-smoothstep(4.47,4.53,abs(p.z-plane));
 float energy=exp(-1.55*abs(sweep-p.x))*corridor;
 float inMachine=corridor*(1.-smoothstep(15.97,16.03,abs(p.x)))*(1.-smoothstep(5.97,6.03,abs(p.y)));
 c*=1.-.44*inMachine*smoothstep(.7,2.,p.x-sweep);
 c+=energy*(.5*c+vec3(.085,.19,.21));
 // A drawer stays dark until its K/V record is deposited. Limit the
 // effect to the three memory faces, excluding the header and page rails.
 if(p.z>3.66 && p.z<4.41 && p.y> -3.07 && p.y < -1.87){
    int bank=int(clamp(floor((p.x+11.4)/7.),0.,2.));
    vec2 local=vec2((p.x+7.9-float(bank)*7.)/.64+.5*(addressing.z-1.),(p.y+2.97)/addressing.x);
    vec2 cell=floor(local+.5);
    float row=cell.y;
    if(cell.x>=0.&&cell.x<addressing.z&&row>=0.&&row<addressing.y&&all(lessThan(abs(cell-local),vec2(.412,.45)))){
      float amount=clamp(fillKV[bank]-row,0.,1.);
      c=mix(c*.216+vec3(.001,.007,.02),c,amount);
      c+=vec3(.27,.41,.32)*amount*(1.-amount)*3.;
    }
 }
 }
`;
  const preview = pass(`
 uniform sampler2D atmosphere;
 void main(){
 vec3 color=texture2D(source,v).rgb;
 vec3 haze=texture2D(atmosphere,v).rgb;
 color+=haze*haze;
 if(dot(rise,rise)>.001||focal.y>0.||reading.y>0.||districtSize.x>0.){
   color*=spot(worldRay*linearDepth(texture2D(depthMap,v).r)+eye[3].xyz);
 }
 color*=1.08-.65*dot(v-.5,v-.5);
 vec3 c=pow(max(color,vec3(0.)),vec3(.512));
 ${illuminate}
 gl_FragColor=vec4(c,1.);
 }`);
  preview.frustumCulled = bright.frustumCulled = lens.frustumCulled = false;
  const playback = pass(`
 uniform sampler2D held;
 uniform float blend;
 void main(){
 vec3 c=texture2D(still,v).rgb;
 if(blend<1.)c=mix(texture2D(held,v).rgb,c,blend);
 ${illuminate}
 gl_FragColor=vec4(c,1.);
 }`);
  playback.frustumCulled = false;
  const particles = new T.Scene();
  const { carry, pick } = transport(particles, uniforms);
  const receive = feedback(particles, uniforms);
  const points = new T.BufferGeometry();
  const material = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: T.AdditiveBlending,
    vertexShader: `${bypassShader}
uniform vec3 fillKV; uniform float clock,sweep,plane,addAt,projecting,inPass;uniform vec2 resolution;attribute vec4 path;attribute vec3 tint;attribute vec3 edge;uniform vec3 selection,rise,focal;uniform float rowScope;varying vec3 color;
 void main(){
 vec3 p=position;float phase=fract(clock*path.z+path.w);
 if(path.x==-8.){
    vec4 eye=modelViewMatrix*vec4(p,1.);
    color=tint;
    gl_Position=projectionMatrix*eye;
    gl_PointSize=clamp(path.y*resolution.y/max(.1,-eye.z),1.,96.);
    return;
 }
 if(inPass>0. && (path.x==1. || path.x==-1. || path.x==2. || path.x==5. || path.x==-9.)){
    gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;
 }
 if(path.x==-7.){
    if(projecting!=path.z) {gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
    p.y+=path.y*(fillKV[int(path.z)]-.5);
    phase=.5;
 }
 else if(path.x==9.){
  float f=phase*path.y;
  if(f>=1.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
  p=mix(position,edge,f);phase=.5;
 }
 else if(path.x>=7.){p=mix(position,edge,phase);if(path.x==8.)p.y+=2.*path.y*phase*(1.-phase);}
 else if(edge.x>0.){
   int bank=int(floor((edge.x-1.)/4.));
   bool solo=selection.x>0.&&int(floor((selection.x-1.)/4.))==bank;
   if(path.x==1. && rowScope>=0. && edge.y!=rowScope && !(selection.x==edge.x && selection.y==edge.y)){
     gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;
   }
   if(solo&&(selection.x!=edge.x||(path.x==1.&&selection.y>=0.&&selection.y!=edge.y)||(path.x==1.&&selection.z>=0.&&selection.z!=edge.z))){
     gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;
   }
   p.y+=rise[bank];
 }
 // Source keys travel toward a query above the encoder. The memory
 // bus runs back from the final normalization to each cross projection.
 if(path.x==-1.){
   p.x+=.13*sin(phase*6.2831853);
   p.z=mix(position.z,path.y,phase);
   p.y+=sin(phase*3.14159265)*(.71+abs(path.y-position.z)*.57);
 }
 else if(path.x==-2.)p.x=mix(position.x,path.y,phase);
 else if(path.x==-3.){
   p.x=-10.2+21.*phase;
   p.y+=.11*sin(phase*37.699);
   p.z=-11.+position.z*(2.67+.81*pow(abs(sin(phase*18.84956)),2.));
 }
 else if(path.x==-4.){
    p.x=-12.579+23.*phase;
    float lane=mod(max(0.,p.x+9.6),7.);
    p.y-=1.79*clamp(min((lane-3.30)/.097,(5.73-lane)/.121),0.,1.);
 }
 else if(path.x==0.){p.x=-14.+phase*28.;p.y+=.08*sin(6.28*phase+path.w);}
 else if(path.x==1.){p.x+=.08*sin(phase*3.14159);p.z=mix(position.z,path.y,phase);p.y+=sin(phase*3.14159)*(1.5+abs(path.y-position.z)*.75);}
 else if(path.x==2. || path.x==-9.){p.y+=phase*path.y;}
 else if(path.x==4.){
   phase=fract(clock*path.z+position.x-.034*path.y*path.y);
   p=bypassPoint(phase,position.y,position.z);
 }
 else if(path.x==-5.) phase=.5;
 else if(path.x==-6.){
   float s=smoothstep(0.,1.,phase);
   p=vec3(position.x-.56*(1.-s),.237+path.y*(.554-.18*phase*phase*phase),mix(position.y*3.32,position.z,2.*phase-phase*phase));
 }
 else if(path.x==5.){p.x+=edge.y*(1.-phase);p.z=-7.1+4.4*phase;p.y=4.09-3.39*phase+(5.04+.61*path.y)*sin(pow(phase,1.7)*3.14159265);}
 else if(path.x==3.){p.y+=2.*phase;}
 float wake=exp(-abs(sweep-p.x))*step(abs(p.z-plane),6.);
 color=tint*(.58+1.8*wake)*(.5+.5*sin(3.14159*phase));
 if(path.x>=7.)color*=2.4*focal.y;else if(focal.z!=4.)color*=1.-.92*focal.y;
 if(path.x==6.)color*=1.8;
 if(path.x==-7.)color*=2.7;
 if(path.x==4.){
   float core=1.-path.y;
   color=mix(tint,vec3(.94,1.,1.),.29*core*core)*core*(.86+wake)*
     smoothstep(0.,.04,min(phase,1.-phase))*(1.-.92*focal.y);
 }
 if(path.x==-5.){
   // Active additions respond to the final token's actual update RMS.
   float lit=1.-step(.01,abs(addAt-position.x));
   color=tint*(.28+lit*(1.+4.*path.y/(.5+path.y)))*(1.-.92*focal.y);
 }
 if(edge.x<1.&&path.x<7.)color*=1.-.8*smoothstep(0.,3.12,max(max(rise.x,rise.y),rise.z));
 vec4 eye=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*eye;
 gl_PointSize=clamp((path.x==3.? .12:path.x==7.?path.y:path.x==-5.?1.23:path.x==4.? .69-.29*path.y:.50)*resolution.y/max(.1,-eye.z),1.,85.);
 }`,
    fragmentShader: `uniform sampler2D depthMap;uniform vec2 resolution;varying vec3 color;
 void main(){
 float depth=texture2D(depthMap,gl_FragCoord.xy/resolution).r;
 float visibility=gl_FragCoord.z<depth+.000012?1.:.075;
 float d=length(gl_PointCoord-.5);
 float core=exp(-d*d*190.)+.25*exp(-d*d*17.);
 gl_FragColor=vec4(color,core*visibility);
 }`,
  });
  let paths;
  const showPulses = pulseLayer(particles, material);
  const cloud = new T.Points(points, material);
  cloud.frustumCulled = false;
  particles.add(cloud);
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  let atRest = false;
  let dirty = true,
    cut = false,
    settle = 0,
    wasMoving = false,
    priorMove = false,
    motionBudget = Infinity,
    quality = 1,
    adaptive = true,
    previous = 0;
  // A wheel updates the pose immediately. A delayed callback after that
  // update is not evidence that a sustained scroll has ended.
  let wheeling = false;
  renderer.domElement.addEventListener(
    "wheel",
    () => {
      wheeling = true;
    },
    { passive: true },
  );
  const adaptiveQuality = motionQuality();
  const prev = new T.Matrix4(),
    priorProjection = new T.Matrix4();
  function fill(points, seeds) {
    points.dispose();
    for (const [key, size, offset] of [
      ["position", 3, 0],
      ["path", 4, 3],
      ["tint", 3, 7],
      ["edge", 3, 10],
    ]) {
      points.setAttribute(
        key,
        new T.Float32BufferAttribute(
          seeds.flatMap((v) => v.slice(offset, offset + size)),
          size,
        ),
      );
    }
  }
  let pulses;
  function packets(paths, object) {
    if (pulses) {
      particles.remove(pulses);
      pulses.geometry.dispose();
      pulses = null;
    }
    if (!paths?.length) return;
    const shape = new T.BufferGeometry();
    fill(shape, paths);
    pulses = new T.Points(shape, material);
    pulses.matrixAutoUpdate = false;
    pulses.frustumCulled = false;
    pulses.matrix = object.matrix;
    particles.add(pulses);
  }
  function load(seeds, tokens, pair, store, transfers) {
    paths = transfers;
    uniforms.addressing.value.set(
      bankLayout(store).pitch,
      tokens,
      Math.max(1, store.width / 8),
    );
    mirror.reset();
    uniforms.twin.value = pair ? 1 : 0;
    // Extra token geometry reduces the fill budget on software WebGL only.
    motionBudget = 420000 - Math.max(0, tokens - 8) * 14500;
    fill(points, seeds);
    dirty = true;
  }
  const viewport = new T.Vector2();
  let firstPreview = true;
  let heldMs = 0,
    lastMix = 0;
  function settleFrame(time, changed, shouldBlend) {
    if (shouldBlend) {
      // Only blend two images taken from the *same* pose. The panorama
      // stays registered and foreground particles keep moving independently.
      const sweep = uniforms.sweep.value;
      uniforms.sweep.value = -50;
      hold.setSize(view.width, view.height);
      renderer.setRenderTarget(hold);
      renderer.render(preview, camera);
      renderer.setRenderTarget(null);
      uniforms.sweep.value = sweep;
      uniforms.held.value = hold.texture;
      heldMs = 210;
      lastMix = time;
    }
    if (heldMs > 0) {
      heldMs = changed ? 0 : Math.max(0, heldMs - Math.min(34, time - lastMix));
      lastMix = time;
      uniforms.blend.value = 1 - T.MathUtils.smoothstep(heldMs, 0, 210);
      if (!heldMs) {
        uniforms.held.value = film.texture;
        hold.setSize(1, 1);
      }
    }
  }
  function render(
    time,
    progress,
    plane,
    clip,
    density,
    software,
    trace,
    receipt,
    jumped,
    animating,
  ) {
    const returned = receive(receipt);
    // Replaying one attention row uses a clock separate from the pass.
    // Respect explicit Play and scrub actions even with reduced motion.
    const replay = focal.z === 14 && paths?.score?.()?.preview != null;
    const quiet = preference.matches && !trace && !returned && progress == null && !replay;
    carry(returned ?? trace);
    uniforms.inPass.value = trace ? 1 : 0;
    showPulses(trace, paths, focal);
    // OrbitControls round-trips spherical coordinates even at rest.
    // Compare against the last rendered pose, so that slow inputs add
    // up while round-off can't trap the lens in its motion preview.
    let changed = !priorProjection.equals(camera.projectionMatrix);
    for (let i = 0; i < 16 && !changed; i++)
      changed =
        Math.abs(prev.elements[i] - camera.matrixWorld.elements[i]) > 1e-10;
    if (changed) {
      priorProjection.copy(camera.projectionMatrix);
      prev.copy(camera.matrixWorld);
    }
    // The input can arrive after the browser timestamps the next
    // frame. The tween has zero displacement in that callback, but
    // its new instrument already needs drawing. Enter the preview
    // without a supersampled frame and reflection at the old pose.
    const movingView =
      changed || (animating && dirty && !jumped && software && adaptive);
    // This callback measures work submitted on the preceding frame.
    // A wheel can move the camera every second or third callback. Keep
    // the sampling window open until the current gesture actually ends.
    const connected = !jumped && !cut && !document.hidden;
    if (adaptive)
      quality = adaptiveQuality.observe(
        time - previous,
        connected && wasMoving && priorMove,
        software,
        connected && wasMoving && time < settle,
      );
    // A CPU stall can span the 160 ms settle deadline even after a
    // reused frame. Give pending wheel events one more chance to arrive.
    // Clear the gesture before this single extension. Normal frame rates
    // and suspensions of 600 ms or more still restore native size on time.
    // Reduced motion presents the finished image at the first idle
    // deadline, including its reflection, before the render loop rests.
    const lateScroll =
      wheeling &&
      !preference.matches &&
      software &&
      adaptive &&
      connected &&
      wasMoving &&
      !movingView &&
      !dirty &&
      time >= settle &&
      time - previous > 67 &&
      time - settle < 440;
    wheeling = wheeling && connected && (movingView || time < settle);
    if (lateScroll) settle = time + 34;
    priorMove = connected && movingView;
    previous = time;
    if (cut) {
      // An immediate viewport cut has no moving frames to approximate.
      // Keep the exact surface size already selected by resize().
      settle = 0;
      cut = false;
    } else if (movingView) settle = time + 160;
    // Once a reduced-motion pose is finished, the compositor retains
    // its last complete frame. Keep polling input and the camera, but
    // skip both the frame copy and the autonomous particle redraw.
    const finished =
      quiet &&
      !changed &&
      !dirty &&
      !jumped &&
      !wasMoving &&
      time >= settle &&
      !heldMs;
    if (finished && atRest) return false;
    atRest = quiet;
    // The initial jump has no prior view to blend from. Warm the real
    // motion pipeline on software WebGL, then finish this same pose at
    // full quality before handing the first frame to the browser.
    const prime =
      firstPreview &&
      jumped &&
      software &&
      time < settle &&
      quality < 0.8 &&
      !trace &&
      !receipt;
    if (prime) settle = 0;
    renderer.getSize(viewport);
    const area = viewport.x * viewport.y * density * density;
    const requested =
      jumped && adaptive && software ? Math.max(quality, 0.58) : quality;
    const motionScale =
      adaptive && requested < 0.62
        ? Math.min(requested, Math.max(0.38, Math.sqrt(motionBudget / area)))
        : requested;
    for (let remaining = prime ? 2 : 1; remaining > 0; remaining--) {
      const moving = remaining === 2 || time < settle;
      const fast = moving && quality < 0.8;
      const warmBlend = prime && !moving;
      // During navigation the compositor can enlarge the already filtered
      // preview. Keep the native presentation pass for the small labelled
      // token packets on compact screens, including encoder and return trips.
      const direct =
        fast &&
        adaptive &&
        software &&
        (area > 560000 || (area > 180000 && !trace && !receipt));
      settleFrame(
        time,
        !warmBlend && (changed || dirty),
        warmBlend ||
          (wasMoving && !moving && quality < 0.8 && !changed && !dirty),
      );
      const pixelRatio = direct ? density * motionScale : density;
      if (renderer.getPixelRatio() !== pixelRatio) {
        renderer.setPixelRatio(pixelRatio);
        dirty = true;
      }
      const res = renderer.getDrawingBufferSize(uniforms.resolution.value);
      const sweep = progress == null ? -50 : -14 + progress * 28;
      uniforms.sweep.value = sweep;
      uniforms.plane.value = plane;
      if (trace)
        uniforms.fillKV.value.set(
          recordsAt(trace, 0),
          recordsAt(trace, 1),
          recordsAt(trace, 2),
        );
      uniforms.projecting.value =
        trace?.step.section === "KV cache" ? trace.step.layer : -1;
      uniforms.addAt.value =
        trace && !trace.step.source && trace.step.section === "Residual"
          ? trace.step.x
          : -100;
      if (
        changed ||
        dirty ||
        moving !== wasMoving ||
        (fast && progress != null)
      ) {
        const factor = moving
          ? direct
            ? 1
            : motionScale
          : Math.max(1, Math.min(1.55, Math.sqrt(2600000 / (res.x * res.y))));
        const w = Math.ceil(res.x * factor),
          h = Math.ceil(res.y * factor);
        view.setSize(w, h);
        film.setSize(
          direct ? 1 : Math.min(w, res.x),
          direct ? 1 : Math.min(h, res.y),
        );
        glow.setSize(Math.ceil(w / 6), Math.ceil(h / 6));
        uniforms.pixel.value.set(1 / w, 1 / h);
        uniforms.focus.value = camera.position.distanceTo(controls.target);
        const isolate = Math.max(
          focal.y,
          Math.min(1, rise.x + rise.y + rise.z),
          uniforms.reading.value.y,
        );
        mirror.render(
          renderer,
          camera,
          clip,
          w,
          h,
          1 - isolate,
          fast,
          software,
        );
        clip(h, fast);
        renderer.setRenderTarget(view);
        renderer.render(scene, camera);
        renderer.setRenderTarget(glow);
        renderer.render(bright, camera);
        {
          air.setSize(glow.width, glow.height);
          renderer.setRenderTarget(air);
          renderer.render(veil, camera);
        }
        if (!direct) {
          renderer.setRenderTarget(film);
          renderer.render(fast ? preview : lens, camera);
        }
        renderer.setRenderTarget(null);
        dirty = false;
        wasMoving = moving;
      }
      if (fast && !direct) uniforms.sweep.value = -50;
      uniforms.clock.value = quiet ? 0 : (trace?.elapsed ?? time) * 0.001;
      if (
        software &&
        !moving &&
        sweep <= -40 &&
        uniforms.blend.value === 1 &&
        film.width === res.x &&
        film.height === res.y
      ) {
        // An idle frame has no color transform. Use the driver copy path
        // instead of dispatching a fragment for every background pixel.
        const gl = renderer.getContext();
        // Start a fresh back buffer before copying. With
        // preserveDrawingBuffer off, Chromium can otherwise defer the
        // implicit post-compositor clear until the first particle draw.
        renderer.clear(true, false, false);
        renderer.setRenderTarget(film);
        gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null);
        gl.blitFramebuffer(
          0,
          0,
          res.x,
          res.y,
          0,
          0,
          res.x,
          res.y,
          gl.COLOR_BUFFER_BIT,
          gl.NEAREST,
        );
        // Rebind both targets through Three so its state cache stays in sync.
        renderer.setRenderTarget(null);
      } else renderer.render(direct ? preview : playback, camera);
      uniforms.sweep.value = sweep;
      renderer.autoClear = false;
      renderer.render(particles, camera);
      renderer.autoClear = true;
      // The warm-up frame uses the preview to compile both sides
      // of the transition. Present the finished film on the next
      // callback, when the loader closes, even with reduced motion.
      if (warmBlend) {
        settleFrame(time, true, false);
        atRest = false;
      }
      // Submit the first software preview as one complete frame. Otherwise
      // a CPU driver can defer part of the pipeline setup to the first input.
      // This is a submission hint, with no readback or wait on the GPU.
      if (fast && software && firstPreview) {
        firstPreview = false;
        renderer.getContext().flush();
      }
    }
    return true;
  }
  return {
    pick,
    load,
    packets,
    render,
    release() {
      releaseGraphics(
        [scene, particles, bright, veil, lens, preview, playback],
        [view, glow, air, film, hold, mirror.target],
      );
    },
    restore() {
      firstPreview = true;
      mirror.reset();
      uniforms.held.value = film.texture;
      uniforms.blend.value = 1;
      heldMs = settle = previous = 0;
      wheeling = wasMoving = priorMove = false;
      dirty = true;
      hold.setSize(1, 1);
    },
    refresh(immediate = false) {
      if (immediate) cut = true;
      dirty = true;
    },
    locate(r) {
      if (r) {
        uniforms.district.value.set(r.x, r.y, r.z);
        uniforms.districtSize.value.set(...r.size);
      } else uniforms.districtSize.value.setScalar(0);
      dirty = true;
    },
    reading(z, weight) {
      uniforms.reading.value.set(z, weight);
    },
    quality(s, auto = true) {
      adaptive = auto;
      quality = adaptiveQuality.reset(s);
      dirty = true;
    },
  };
}
