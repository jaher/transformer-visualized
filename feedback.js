import * as T from "three";
import { tower } from "./tower.mjs";
import { embedding } from "./decoder.mjs";
const v = (...args) => new T.Vector3(...args);
const { smoothstep } = T.MathUtils;
export const returnTime = 2450;
const singleTime = 3700;

// A generated word leaves the column chosen by the actual random draw.
// The endpoint is the last lane in the next (possibly shifted) context.
function arc({ ranking, rank, count, loop, heightScale }) {
  const { x, z, height } = tower(rank, ranking, heightScale);
  const start = v(x, height - 1.916, z);
  const n = Math.min(16, count + 1);
  const lane = 0.5 * (n - 1) * Math.min(0.94, 6 / n);
  return new T.CatmullRomCurve3(
    loop
      ? [
          start,
          v(x, height - 1.02, z),
          v(13.48, 5.38, 3.61),
          v(6.88, 6.77, 4.4),
          v(-1.1, 6.68, 4.15),
          v(-8.2, 5.65, 4.08),
          v(-12.52, 3.68, lane + 0.48),
          v(-13, 1.134, lane),
        ]
      : [start, v(x, height - 1.17, z), v(x, height - 0.54, z)],
  );
}
export function feedback(layer, shared) {
  const uniforms = {
    depthMap: shared.depthMap,
    resolution: shared.resolution,
    head: { value: 0 },
    alpha: { value: 0 },
    clock: shared.clock,
  };
  const shaded = (vertexShader, fragmentShader) =>
    new T.ShaderMaterial({
      uniforms,
      depthTest: false,
      depthWrite: false,
      transparent: true,
      blending: T.AdditiveBlending,
      vertexShader,
      fragmentShader,
    });
  const cable = shaded(
    `
 varying vec2 st;
 void main(){
  st=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
    `
 uniform sampler2D depthMap;
 uniform vec2 resolution;
 uniform float head,alpha,clock;
 varying vec2 st;
 void main(){
   float gap=head-st.x;
   if(gap<0.)discard;
   float depth=texture2D(depthMap,gl_FragCoord.xy/resolution).r;
   float occluded=gl_FragCoord.z>depth+.000013?.25:1.;
   float untilEnd=1.-smoothstep(.09,.45,gap);
   float lengthwise=smoothstep(.35,1.,sin(6.283*(st.x*21.-clock*3.)));
   float along=.04+.68*untilEnd+.28*lengthwise;
   gl_FragColor=vec4(mix(vec3(1.,.34,.057),vec3(1.,.88,.47),untilEnd),occluded*alpha*along);
 }`,
  );
  const sparks = shaded(
    `
  uniform float head,clock;
  uniform vec2 resolution;
  attribute vec3 seed;
  varying float amount;
  void main(){
   float behind=head-seed.x;
   float pulse=exp(-abs(behind)*11.);
   float activeWave=step(0.,behind);
   float a=seed.y*6.283+clock*3.41;
   vec3 p=position+vec3(cos(a),sin(a),cos(2.*a))*seed.z*(.04+.31*pulse);
   vec4 eye=modelViewMatrix*vec4(p,1.);
   amount=activeWave*(.045+.85*pulse);
   gl_Position=projectionMatrix*eye;
   gl_PointSize=clamp((.21+.88*pulse)*resolution.y/max(.1,-eye.z),1.,88.);
  }`,
    `
  uniform float alpha;
  uniform sampler2D depthMap;
  uniform vec2 resolution;
  varying float amount;
  void main(){
   float depth=texture2D(depthMap,gl_FragCoord.xy/resolution).r;
   float front=gl_FragCoord.z<depth+.000009?1.:.15;
   float r=length(gl_PointCoord-.5);
   float lum=.91*exp(-180.*r*r)+.065*exp(-21.*r*r);
   gl_FragColor=vec4(1.,.593,.135,front*alpha*amount*lum);
  }`,
  );
  let previous, curve, pipe, dust, step;
  function release() {
    if (!pipe) return;
    layer.remove(pipe, dust);
    pipe.geometry.dispose();
    dust.geometry.dispose();
    pipe = dust = step = curve = previous = null;
  }
  function load(state) {
    release();
    previous = state;
    curve = arc(state);
    pipe = new T.Mesh(
      new T.TubeGeometry(curve, state.loop ? 112 : 8, 0.037, 6),
      cable,
    );
    const geometry = new T.BufferGeometry(),
      positions = [],
      seeds = [];
    const count = state.loop ? 608 : 54;
    for (let i = 0; i < count; i++) {
      positions.push(...curve.getPointAt(i / count).toArray());
      seeds.push(i / count, (i * 0.61803399) % 1, (i * 0.821955) % 1);
    }
    geometry.setAttribute(
      "position",
      new T.Float32BufferAttribute(positions, 3),
    );
    geometry.setAttribute("seed", new T.Float32BufferAttribute(seeds, 3));
    dust = new T.Points(geometry, sparks);
    pipe.frustumCulled = dust.frustumCulled = false;
    layer.add(pipe, dust);
    step = {
      source: false,
      focus: 0,
      skip: 0,
      tokens: [state.token],
      values: [embedding(state.token, state.cfg)],
    };
  }
  return (state) => {
    if (!state || state.elapsed > (state.loop ? returnTime : singleTime)) {
      release();
      return null;
    }
    if (state !== previous) load(state);
    const t = state.elapsed / (state.loop ? returnTime : singleTime);
    const head = smoothstep(t, 0, state.loop ? 1 : 0.28);
    const fade =
      smoothstep(t, 0, 0.075) * (state.loop ? 1 : 1 - smoothstep(t, 0.77, 1));
    uniforms.head.value = head;
    uniforms.alpha.value = fade;
    return { step, sample: true, pose: curve.getPointAt(head), phase: t, fade };
  };
}
