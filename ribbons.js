import { plans } from "./curves.mjs";
import { clippedCurves } from "./visibility.js";
import * as T from "three";

// One pair of vertices at each sample, shared by both adjoining spans.
// A central tangent keeps the screen-facing profile continuous at each joint.
export function ribbons(selection, rise, rowScope, software) {
  const tolerance = { value: 0 };
  const material = new T.ShaderMaterial({
    defines: software ? { CURVE_DETAIL: 1 } : {},
    side: T.DoubleSide,
    uniforms: {
      rowScope,
      tolerance,
      selection: { value: selection },
      rise: { value: rise },
    },
    vertexShader: `
      uniform vec3 selection,rise;uniform float rowScope;
      attribute vec3 hue, axis;
      attribute vec4 edge;
      #ifdef CURVE_DETAIL
        attribute vec4 chord;
        uniform float tolerance;
      #endif
      varying vec3 tint;
      varying float span;
      void main(){
        float side=sign(edge.x);
        float lateral=abs(edge.x);
        tint=hue;
        span=side;
        if(rowScope>=0. && edge.y>0. && edge.z!=rowScope &&
          !(selection.x==edge.y && selection.y==edge.z)){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        vec3 pos=position;
        if(edge.y!=0.){
          int bank=int(floor((abs(edge.y)-1.)/4.));
          pos.y+=rise[bank]*(edge.y<0.?edge.w:1.);
        }
        if(selection.x>0. && edge.y!=0.) {
          bool sameBank=floor((abs(edge.y)-1.)/4.)==floor((selection.x-1.)/4.);
          if(sameBank && (abs(edge.y)!=selection.x || (edge.y>0. && selection.y>=0. && selection.y!=edge.z))) {
            gl_Position=vec4(2.,2.,2.,1.);
            return;
          }
          if(edge.y==selection.x){
            bool chosen=selection.z<0.||selection.z==edge.w;
            lateral*=chosen?1.8:.75;
            tint*=chosen?1.85:.46;
          }
        }
        vec4 p=modelViewMatrix*vec4(pos,1.);
        #ifdef CURVE_DETAIL
          // Move onto the shorter chord before the index buffer drops
          // this sample. Endpoints of every culling span never shift.
          if(chord.w>0.)p.xyz-=mat3(modelViewMatrix)*chord.xyz*
             smoothstep(.77*chord.w,chord.w,-p.z*tolerance);
        #endif
        vec3 normal=cross(mat3(modelViewMatrix)*axis,p.xyz);
        p.xyz+=normal*inversesqrt(max(1.e-9,dot(normal,normal)))*side*max(.5*lateral,-p.z*.00056);
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader: `
      varying vec3 tint;
      varying float span;
      void main(){
        float d=abs(span);
        float core=1.-d;
        float level=length(tint);
        vec3 beam=tint*(.55+.86*core)+.128*core*core*level;
        // The arc's cross-section is continuous through each subdivision.
        // Fade fine internal reflections before they become subpixel. Both
        // sides use the same profile when the camera crosses the tangent.
        float pixel=fwidth(span);
        float reveal=1.-smoothstep(.046,.224,pixel);
        if(reveal>0.){
          float shoulder=abs(d-.765);
          float rail=1.-smoothstep(.024,.073+pixel*.5,shoulder);
          float crown=1.-smoothstep(.056,.164+pixel,d);
          float slot=smoothstep(.012,.092+pixel,abs(d-.51));
          float incidence=sqrt(max(0.,1.-d*d));
          vec3 glass=tint*(.13+.65*incidence+.28*core)*(.31+.69*slot);
          glass+=tint*(.44*crown+.68*rail+.087*d);
          glass+=level*vec3(.355,.394,.45)*(.93*crown+.46*rail);
          beam=mix(beam,glass,reveal);
        }
        gl_FragColor=vec4(beam,1.);
      }`,
  });
  let paths = [],
    bridges = [],
    positions = [],
    axes = [],
    hues = [],
    edges = [],
    indices = [];
  function visible(data) {
    if (!data) return true;
    const { l, head, token, stem } = data;
    const selected = Math.floor((selection.x - 1) / 4) === l;
    if (selected && selection.x !== l * 4 + head + 1) return false;
    if (stem) return true;
    const row = selected && selection.y >= 0 ? selection.y : rowScope.value;
    return row < 0 || token === row;
  }
  let ranges = [],
    chords = [];
  const tangent = new T.Vector3();
  function path(sample, count, width, color, data = null, bridge = null) {
    const points = Array.from({ length: count + 1 }, (_, i) =>
      sample(i / count),
    );
    if (bridge) {
      const bounds = new T.Box3().setFromPoints(points).expandByScalar(1.4);
      bridges.push({ points, width, bounds, bridge });
    }
    const c = new T.Color(color);
    const first = positions.length / 3;
    const change = (i, v, w) => {
      const a = (first + 2 * i) * 4;
      for (const at of [a, a + 4]) {
        chords[at] = v.x;
        chords[at + 1] = v.y;
        chords[at + 2] = v.z;
        chords[at + 3] = w;
      }
    };
    if (software)
      for (let i = 0; i < points.length; i++)
        chords.push(0, 0, 0, 0, 0, 0, 0, 0);
    // A terminal loop fits inside a single small bound. Keep it together
    // so that distant loops can lose every interior sample they no longer
    // need, including ones at ordinary chunk boundaries.
    const spans =
      data && !data.stem && data.key === data.token
        ? count
        : count >= 64
          ? 12
          : count >= 20
            ? 10
            : count;
    const start = indices.length;
    for (let from = 0; from < count; from += spans) {
      const to = Math.min(count, from + spans);
      ranges.push({
        options: software ? plans(points, from, to, first, change) : [],
        bounds: new T.Box3()
          .setFromPoints(points.slice(from, to + 1))
          .expandByScalar(0.18),
        bank: data?.l ?? -1,
        data,
        offset: start + from * 6,
        count: (to - from) * 6,
      });
    }
    const id = data ? data.l * 4 + data.head + 1 : 0;
    if (data && !data.stem) paths.push({ data, points, width, id });
    for (let j = 0; j <= count; j++) {
      const offset = positions.length / 3;
      const p = points[j];
      tangent
        .subVectors(points[Math.min(j + 1, count)], points[Math.max(0, j - 1)])
        .normalize();
      for (const s of [-1, 1]) {
        positions.push(p.x, p.y, p.z);
        axes.push(tangent.x, tangent.y, tangent.z);
        edges.push(
          width * s,
          data?.stem ? -id : id,
          data?.token ?? -1,
          data?.stem ? j / count : (data?.key ?? -1),
        );
        hues.push(c.r, c.g, c.b);
      }
      if (j)
        indices.push(
          offset - 2,
          offset - 1,
          offset,
          offset,
          offset - 1,
          offset + 1,
        );
    }
  }
  function finish(clippers) {
    const geometry = new T.BufferGeometry();
    for (const [key, array, n] of [
      ["position", positions, 3],
      ["axis", axes, 3],
      ["hue", hues, 3],
      ["edge", edges, 4],
    ])
      geometry.setAttribute(key, new T.Float32BufferAttribute(array, n));
    geometry.setIndex(indices);
    if (clippers) {
      for (const r of ranges)
        r.range = geometry.index.array.subarray(r.offset, r.offset + r.count);
      geometry.setAttribute("chord", new T.Float32BufferAttribute(chords, 4));
      clippers.push(clippedCurves(geometry, ranges, rise, visible, tolerance));
    }
    ranges = [];
    chords = [];
    geometry.computeBoundingSphere();
    geometry.boundingSphere.radius += 4;
    positions = [];
    axes = [];
    hues = [];
    edges = [];
    indices = [];
    return new T.Mesh(geometry, material);
  }
  const contact = new T.Vector3(),
    toEye = new T.Vector3();
  // Test the same line samples as the visible ribbon, including the head/query filter.
  function intersect(ray, near, far, limit, layer) {
    let best = null;
    for (const { points, width, id, data } of paths) {
      if (data.l !== layer || !visible(data)) continue;
      for (let i = 1; i < points.length; i++) {
        const d2 = ray.distanceSqToSegment(points[i - 1], points[i], contact);
        const d = toEye.subVectors(contact, ray.origin).dot(ray.direction);
        if (
          d > near &&
          d < far &&
          d < limit &&
          d2 < (width * 0.55 + (d * 3.2) / innerHeight) ** 2
        ) {
          best = { ...data, d };
          limit = d;
        }
      }
    }
    return best;
  }
  // Cross heads run side by side and can overlap in projection. Use
  // samples from the rendered curves instead of an enclosing hit box.
  function crossHit(ray, near, far, limit) {
    let result = null;
    let minDistance = Infinity,
      beacon = null;
    for (const { points, bounds, width, bridge } of bridges) {
      if (!ray.intersectsBox(bounds)) continue;
      // A visible contact at each peak identifies the strongest source
      // even when sixteen strands fall within the same screen pixel.
      if (bridge.peak) {
        const r2 = 0.159 ** 2 - ray.distanceSqToPoint(bridge.peak);
        if (r2 >= 0) {
          const d =
            toEye.subVectors(bridge.peak, ray.origin).dot(ray.direction) -
            Math.sqrt(r2);
          if (d >= near && d < far && d < limit) {
            beacon = bridge;
            limit = d;
          }
        }
      }
      if (beacon) continue;
      for (let i = 1; i < points.length; i++) {
        const d2 = ray.distanceSqToSegment(points[i - 1], points[i], contact);
        const depth = toEye.subVectors(contact, ray.origin).dot(ray.direction);
        if (depth < near || depth > far || depth > limit + 0.05) continue;
        const radius = width * 0.5 + (depth * 2.1) / innerHeight;
        if (d2 > radius * radius) continue;
        const dist = d2 / (depth * depth);
        if (dist >= minDistance) continue;
        result = bridge.segments ? bridge.segments[i] : bridge;
        minDistance = dist;
      }
    }
    return beacon ?? result;
  }
  return {
    crossHit,
    visible,
    begin() {
      paths = [];
      bridges = [];
    },
    path,
    finish,
    intersect,
    line(a, b, width, color) {
      path((t) => (t === 0 ? a : b), 1, width, color);
    },
  };
}
