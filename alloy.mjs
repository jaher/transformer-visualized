import { sides, support, faceDirections } from "./reactor.mjs";
import * as T from "three";

// Distances are in world units. The collar doesn't stretch on a larger
// activation. Fade the machined grooves out below the pixel footprint.
export function cellFinish() {
  return new T.ShaderMaterial({
    vertexShader: `
 attribute vec4 charge;
 attribute vec3 pigment;
 varying vec4 data;
 varying vec3 tint,shell;
 varying vec2 f;
 void main(){
   data=charge;f=uv;tint=pigment;
   vec3 eye=normalize(cameraPosition-(modelMatrix*vec4(position,1.)).xyz);
   vec3 n=normal;
   float key=max(0.,dot(n,normalize(vec3(-.42,.61,.47))));
   float edge=max(0.,dot(n,normalize(vec3(.25,.39,-.8))));
   float rim=pow(max(0.,1.-abs(dot(eye,n))),2.);
   float shiny=pow(max(0.,dot(n,normalize(eye+vec3(-.62,.24,.43)))),18.);
   shell=vec3(.012,.026,.054)+key*vec3(.088,.136,.212)+
    edge*vec3(.058,.041,.13)+vec3(.055,.137,.21)*rim+vec3(.32,.53,.76)*shiny;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
    fragmentShader: `
 varying vec3 tint,shell;
 varying vec2 f;
 varying vec4 data;
 float band(float d,float h,float aa){
   return 1.-smoothstep(h-aa,h+aa,abs(d));
 }
 void main(){
   float peak=data.x, negative=data.y, selected=data.z;
   vec3 tube=tint*(.173+.562*peak+.467*selected);
   float w=fwidth(f.x), h=fwidth(f.y);
   vec3 c;
   if(data.w<0.){
     // Cap lighting uses local radial coordinates to continue around corners.
     float r=length(f);
     float scale=clamp(w+h,.008,.24);
     float disc=1.-smoothstep(.57-scale,.57+scale,r);
     vec3 rim=mix(tube,vec3(1.,.035,.142),negative);
     c=mix(shell*.83,tube,disc)+rim*band(r-.81,.077,scale)*.87;
     c+=vec3(.83,.92,1.)*max(0.,1.-1.76*r)*(.13+selected);
   }else{
     float h0=clamp(h*.52,.002,.048);
     float d=min(f.y,data.w-f.y);
     float gate=smoothstep(.083-h0,.083+h0,d);
     float flutes=1.-smoothstep(.25,.97,w);
     float groove=(1.-smoothstep(.022,.085,h))*band(fract(9.*f.y)-.5,.27,.14);
     float slot=band(fract(f.x)-.5,.24,.11);
     float core=band(fract(f.x)-.5,.097,.072);
     float fill=mix(.203,.031+.24*slot+.63*core,flutes);
     c=mix(shell*.57,shell*.18+tube*fill*(.88+.12*groove),gate);
     float tie=band(d-.128,.034,h0);
     c=mix(c,shell*.93,tie*gate);
     c+=shell*(1.3*band(d-.15,.011,h0)*gate+band(d-.011,.01,h0));
     c+=tube*band(data.w-f.y-.061,.022,h0);
     c+=mix(tube,vec3(1.,.035,.142),negative)*band(f.y-.051,.024,h0);
     c+=tube*.046*max(0.,1.-d*6.);
   }
   gl_FragColor=vec4(c,1.);
 }`,
  });
}

const ring = Array.from({ length: sides }, (_, i) => {
  const theta = ((i - 0.5) * Math.PI * 2) / sides;
  return [Math.cos(theta), Math.sin(theta)];
});
export function cellMesh(cells, material, clippers) {
  const pos = [],
    uv = [],
    normal = [],
    charge = [],
    color = [],
    indices = [],
    parts = [];
  for (const {
    x,
    y,
    z,
    h,
    w,
    depth,
    side,
    strength,
    tint,
    value,
    active,
  } of cells) {
    const c = new T.Color(tint);
    const end = [];
    const first = pos.length / 3;
    const bottom = y - 0.5 * h,
      top = y + 0.5 * h;
    const add = (a, b, s, n, tc, span) => {
      pos.push(x + w * a, y + h * s * 0.5, z + b * depth);
      color.push(c.r, c.g, c.b);
      charge.push(strength, value < 0 ? 1 : 0, +active, span);
      normal.push(...n);
      uv.push(...tc);
    };
    const start = indices.length;
    for (let i = 0; i <= sides; i++) {
      const [a, b] = ring[i % sides];
      const axis = new T.Vector3(a / w, 0, b / depth).normalize().toArray();
      for (const s of [-1, 1]) add(a, b, s, axis, [i, s === side ? h : 0], h);
      if (i === sides) break;
      const k = first + 2 * i;
      indices.push(k, k + 1, k + 2, k + 2, k + 1, k + 3);
      if (clippers) {
        const u = faceDirections[i][0] / w,
          v = faceDirections[i][1] / depth;
        end.push([u, v, support - 0.063 * Math.hypot(u, v)]);
      }
    }
    for (const s of [-1, 1]) {
      const k = pos.length / 3;
      for (const [a, b] of ring) add(a, b, s, [0, s, 0], [a, b], -1);
      for (let i = 1; i < sides - 1; i++) {
        if (s > 0) indices.push(k, k + i + 1, k + i);
        else indices.push(k, k + i, k + i + 1);
      }
    }
    if (clippers)
      parts.push({
        x,
        z,
        bottom,
        top,
        end,
        start,
        bounds: new T.Box3(
          new T.Vector3(x - w, bottom, z - depth),
          new T.Vector3(x + w, top, z + depth),
        ),
      });
  }
  const geo = new T.BufferGeometry();
  for (const [key, values, size] of [
    ["position", pos, 3],
    ["normal", normal, 3],
    ["charge", charge, 4],
    ["pigment", color, 3],
    ["uv", uv, 2],
  ])
    geo.setAttribute(key, new T.Float32BufferAttribute(values, size));
  geo.setIndex(indices);
  if (clippers) {
    const index = geo.index.setUsage(T.DynamicDrawUsage);
    const to = index.array;
    clippers.push((frustum, eye) => {
      let n = 0;
      for (const { start, end, x, z, top, bottom, bounds } of parts) {
        if (!frustum.intersectsBox(bounds)) continue;
        let from = start;
        for (const [u, v, limit] of end) {
          if ((eye.x - x) * u + (eye.z - z) * v >= limit) {
            for (let m = 0; m < 6; m++) to[n++] = indices[from + m];
          }
          from += 6;
        }
        const fan = (sides - 2) * 3;
        if (eye.y < bottom + 0.064)
          for (let k = 0; k < fan; k++) to[n++] = indices[from + k];
        if (eye.y > top - 0.064)
          for (let k = 0; k < fan; k++) to[n++] = indices[from + fan + k];
      }
      geo.setDrawRange(0, n);
      if (n) {
        index.clearUpdateRanges();
        index.addUpdateRange(0, n);
        index.needsUpdate = true;
      }
    });
  }
  return new T.Mesh(geo, material);
}
