import { carrierHeight } from "./carrier.mjs";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import * as T from "three";
// One instanced draw in the moving pass. Four vec4 attributes per wafer
// carry a real width-16 row, in token order. The scene depth is shared
// with the cached optics so that passing through a gate softens the signal.
export function packets(layer, uniforms) {
  const unit = new RoundedBoxGeometry(1.66, 0.46, 0.58, 1, 0.045);
  const geometry = new T.InstancedBufferGeometry();
  geometry.index = unit.index;
  for (const k of ["position", "normal", "uv"])
    geometry.setAttribute(k, unit.getAttribute(k));
  const attributes = ["lane", "first", "second", "third", "fourth"].map(
    (name) => {
      const a = new T.InstancedBufferAttribute(new Float32Array(64), 4);
      a.setUsage(T.DynamicDrawUsage);
      geometry.setAttribute(name, a);
      return a;
    },
  );
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 2048;
  const pen = canvas.getContext("2d", { willReadFrequently: true });
  const bitmap = new Uint8Array(canvas.width * canvas.height);
  const texture = new T.DataTexture(bitmap, 512, 2048, T.RedFormat);
  texture.minFilter = T.LinearMipmapLinearFilter;
  texture.magFilter = T.LinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 4;
  const material = new T.ShaderMaterial({
    uniforms: {
      ...uniforms,
      words: { value: texture },
      height: { value: 0 },
      launch: { value: new T.Vector4() },
      fade: { value: 1 },
      burst: { value: 1 },
      follow: { value: 0 },
      ghost: { value: 1 },
    },
    depthWrite: false,
    depthTest: false,
    transparent: true,
    vertexShader: `
    uniform float sweep,plane,height;
    uniform vec4 launch;
    attribute vec4 lane,first,second,third,fourth;
    varying vec4 a,b,c,d;
    varying vec3 side,dims,coord;
    varying float eyeDepth,tag,last;
    void main(){
      vec3 origin=vec3(sweep,height,lane.x+plane);
      if(launch.w>0.)origin=launch.xyz;
      vec4 center=modelViewMatrix*vec4(origin,1.);
      eyeDepth=-center.z;
      dims=vec3(1.66,.46,lane.y);
      side=normal;coord=position;
      coord.z+=sign(position.z)*(lane.y-.58)*.5;
      tag=lane.z;last=lane.w;
      a=first;b=second;c=third;d=fourth;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(origin+coord,1.);
    }`,
    fragmentShader: `
   uniform sampler2D depthMap,words;
   uniform vec2 resolution;
   uniform float fade,burst,ghost,follow;
   varying vec4 a,b,c,d;
   varying vec3 side,dims,coord;
   varying float eyeDepth,tag,last;
   void main(){
     bool top=abs(side.y)>.707;
     bool endCap=abs(side.x)>.707;
     vec2 size=top?dims.xz:(endCap?dims.zy:dims.xy);
     vec2 pos=top?coord.xz:(endCap?vec2(-sign(side.x)*coord.z,coord.y):vec2(sign(side.z)*coord.x,coord.y));
     vec2 dist=size*.5-abs(pos);
     float edge=min(dist.x,dist.y);
     float px=clamp(fwidth(edge),.001,.061);
     float rim=1.-smoothstep(.006,.028+px,abs(edge-.046));
     float inset=1.-smoothstep(.001,.008+px,abs(edge-.083));
     vec3 frame=mix(vec3(.16,.89,1.),vec3(1.,.70,.19),last);
     vec3 n=normalize(mat3(viewMatrix)*side);
     float shine=pow(max(0.,dot(n,normalize(vec3(-.36,.53,.88)))),24.);
     vec3 paint=vec3(.022,.057,.118)+frame*.042;
     if(top){
       float texels=min(448./size.x,124./size.y);
       float ink=texture2D(words,vec2(.5+pos.x*texels/512.,(128.*(tag+.5)+pos.y*texels)/2048.)).r;
       paint+=ink*vec3(.91,1.,1.)+frame*.037;
       paint+=frame*.42*(1.-smoothstep(.004,.012+px,abs(dist.y-.095)))*smoothstep(.50,.68,abs(pos.x));
     }else{
       vec2 grid=(pos/(size-vec2(.117,.128))+.5)*4.;
       vec2 valid=clamp(grid,0.,3.999);
       int j=int(floor(valid.x));
       vec4 row=valid.y>=3.?a:(valid.y>=2.?b:(valid.y>=1.?c:d));
       float s=row[j];
       vec2 r=abs(valid-floor(valid)-.5);
       float f=length(max(r-.273,0.));
       float cell=1.-smoothstep(.025,.145,f);
       vec3 signedColor=s<0.?vec3(1.,.25,.54):vec3(.12,1.,.82);
       paint+=signedColor*(.23+.69*abs(tanh(s)))*cell;
       paint+=signedColor*(.031+.23*burst)*exp(-f*7.);
     }
     vec3 trim=vec3(.062,.132,.19)+frame*.08+shine*.3+.12*abs(n.z);
     paint=mix(trim,paint,smoothstep(.034,.066,edge));
     paint*=1.-.55*inset;
     paint+=frame*(.047*burst+rim*(.67+.22*burst));
     paint+=vec3(.46,.61,.8)*(.12+.55*rim)*shine;
     float depth=texture2D(depthMap,gl_FragCoord.xy/resolution).r;
     float front=step(gl_FragCoord.z,depth+.000009);
     // Preserve the word while it passes a gate under the tracking camera.
     // Keep the side cells transparent enough to see the physical crossing.
     float plate=top?follow:0.;
     float behind=mix(.255+.235*rim,.84+.083*rim,plate);
     float alpha=mix(behind*ghost,.965,front)*smoothstep(.38,1.88,eyeDepth)*fade;
     gl_FragColor=vec4(paint,alpha);
   }`,
  });
  const visible = new T.Mesh(geometry, material);
  visible.frustumCulled = false;
  visible.visible = false;
  visible.renderOrder = 2;
  layer.add(visible);
  let previous, tokens, active;
  const box = new T.Box3(),
    point = new T.Vector3(),
    center = new T.Vector3(),
    size = new T.Vector3();
  function spacing(step) {
    const pitch = step.source
      ? Math.min(0.86, 5 / step.tokens.length)
      : Math.min(0.94, 6 / step.tokens.length);
    const width = Math.min(0.641, 0.825 * pitch);
    return { pitch, width };
  }
  function pick(ray) {
    if (!visible.visible || material.uniforms.fade.value < 0.2) return;
    // Raised instruments own tour clicks, including over hidden packets.
    if (active.guided) return;
    if (active.sample) {
      box.setFromCenterAndSize(active.pose, size.set(1.66, 0.46, 0.641));
      if (ray.intersectBox(box, point))
        return {
          receipt: true,
          caption: active.step.tokens[0] + " · Inspect sample",
        };
      return;
    }
    const { step, x } = active;
    const { pitch, width } = spacing(step);
    const y = carrierHeight(x, step.source);
    const z = (step.source ? -11 : 0) - pitch * 0.5 * (step.tokens.length - 1);
    let nearest = Infinity,
      hit;
    size.set(1.66, 0.46, width);
    for (let i = step.focus; i < step.focus + step.values.length; i++) {
      if (i < step.skip) continue;
      center.set(x, y, z + pitch * i);
      box.setFromCenterAndSize(center, size);
      if (!ray.intersectBox(box, point)) continue;
      const d = ray.origin.distanceTo(point);
      if (d >= nearest || ray.origin.distanceTo(center) < 0.45) continue;
      nearest = d;
      hit = {
        packet: active,
        token: i,
        caption: step.tokens[i] + " · " + step.label,
      };
    }
    return hit;
  }
  function stamp(list) {
    pen.fillStyle = "black";
    pen.fillRect(0, 0, 512, 2048);
    pen.textAlign = "center";
    pen.textBaseline = "middle";
    pen.fillStyle = "white";
    for (const [i, word] of list.entries()) {
      const wordText = Array.from(word).slice(0, 14).join("");
      const depth = spacing(previous).width;
      const texels = Math.min(448 / 1.66, 124 / depth);
      let size = Math.floor(0.61 * depth * texels);
      do pen.font = "600 " + size-- + "px monospace";
      while (pen.measureText(wordText).width > 1.442 * texels && size > 10);
      pen.fillText(wordText, 256, 128 * i + 64);
    }
    const pixels = pen.getImageData(0, 0, canvas.width, canvas.height).data;
    for (let i = 0; i < bitmap.length; i++) bitmap[i] = pixels[i * 4];
    texture.needsUpdate = true;
    tokens = list;
  }
  function carry(frame) {
    active = frame;
    const step = frame?.step;
    visible.visible = !!step?.values.length;
    if (!visible.visible) return;
    if (step !== previous) {
      previous = step;
      if (step.tokens !== tokens) stamp(step.tokens);
      const n = tokens.length;
      const { pitch, width } = spacing(step);
      let total = 0;
      step.values.forEach((row, i) => {
        const index = step.focus + i;
        if (index < step.skip) return;
        attributes[0].setXYZW(
          total,
          pitch * (index - 0.5 * (n - 1)),
          width,
          index,
          +(index === n - 1),
        );
        for (let k = 0; k < 4; k++)
          attributes[k + 1].setXYZW(total, ...row.slice(4 * k, 4 * k + 4));
        total++;
      });
      geometry.instanceCount = total;
      for (const a of attributes) a.needsUpdate = true;
    }
    const state = material.uniforms;
    if (!frame.sample)
      state.height.value = carrierHeight(frame.x, frame.step.source);
    if (frame.sample)
      state.launch.value.set(frame.pose.x, frame.pose.y, frame.pose.z, 1);
    else state.launch.value.setScalar(0);
    state.fade.value = frame.sample
      ? frame.fade
      : 1 - T.MathUtils.smoothstep(frame.x, 12.38, 13.42);
    state.burst.value = 1 - frame.phase;
    // During a tour the raised foreground instrument has to stay legible.
    state.ghost.value = frame.guided ? 0 : 1;
    state.follow.value = frame.follow ? 1 : 0;
  }
  return { carry, pick };
}
