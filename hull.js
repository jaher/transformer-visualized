import { clippedFacets } from "./facets.mjs";
import * as T from "three";
// All faceted portals share a draw. Use physical distance along each
// side for the inset strips, vents and seams, even around angled corners.
export function portals() {
  const material = new T.ShaderMaterial({
    vertexShader: `
  attribute vec4 engraving;
  attribute vec3 paint;
  varying vec3 face,signal;
  varying vec4 pattern;
  void main(){
    vec3 n=normal;
    vec3 toEye=normalize(cameraPosition-position);
    vec3 sun=normalize(vec3(-6.,14.,5.));
    vec3 key=normalize(vec3(4.,2.,-7.));
    float edge=1.-abs(dot(n,toEye));
    float spec=pow(max(0.,dot(n,normalize(sun+toEye))),32.);
    vec3 metal=vec3(.021,.043,.084)*(.58+max(0.,dot(n,sun))+.54*max(0.,dot(n,key)));
    vec3 reflected=reflect(-toEye,n);
    float sky=smoothstep(.17,.96,reflected.y);
    face=metal*(.84+.25*n.y)+sky*vec3(.031,.065,.103)+.25*spec;
    face+=paint*(.008+.048*(edge*edge)+.12/(1.+9.*position.y*position.y));
    signal=paint;pattern=engraving;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,
    fragmentShader: `
  varying vec3 face,signal;
  varying vec4 pattern;
  float stripe(float d,float w,float aa){
   return (1.-smoothstep(max(0.,w-aa),w+aa,abs(d)))*min(1.,w/aa);
  }
  void main(){
    float u=pattern.x,v=pattern.y,kind=pattern.w;
    float side=min(u,pattern.z-u);
    float dx=clamp(fwidth(u)*.58,.001,.24),dy=clamp(fwidth(v)*.58,.001,.24);
    vec3 c=face;
    if(kind>10.5){
      // Opposed pairs use a common scale for raw and normalized values.
      // Position zero stays dark for a zero input, including under minification.
      float a=u<0.?pattern.z:kind-12.;
      vec3 tint=u<0.?vec3(.59,.255,1.):vec3(.061,1.,.76);
      vec2 q=abs(vec2(abs(u)-.42,v));
      float shoulder=max(max(q.x-.338,q.y-.883),q.x+q.y-1.118);
      float border=stripe(shoulder,.061,max(dx,dy));
      float well=(1.-smoothstep(-dx,dx,shoulder));
      float strip=1.-smoothstep(.211-dx,.211+dx,q.x);
      float lo=min(0.,a)*.795,hi=max(0.,a)*.795;
      float power=strip*(smoothstep(lo-dy,lo+dy,v)-smoothstep(hi-dy,hi+dy,v));
      float ridge=clamp(.58+.53*v-.37*u,0.,1.);
      c=face*(.64-.57*well)+vec3(.008,.019,.044)*well;
      c+=vec3(.094,.15,.237)*border*ridge;
      c+=vec3(.35,.42,.56)*stripe(shoulder-.045,.009,max(dx,dy))*ridge;
      float tick=stripe(abs(mod(v+.0994,.19875)-.0994),.008,dy);
      float scale=tick*stripe(q.x-.274,.016,dx)*(1.-smoothstep(.79,.84,q.y));
      c+=mix(tint,vec3(.55,.78,.914),.46)*scale*.8;
      // Reflections roll off toward the edges of each tube.
      float glass=clamp(1.-q.x*q.x*22.,0.,1.);
      float core=stripe(abs(u)-.333,.028,dx);
      c+=tint*(.038*well+power*(.48+.46*glass+.23*abs(a)));
      c+=vec3(.327,.63,.91)*stripe(v,.011,dy)*.51;
      c+=vec3(.325,.395,.47)*core*(.034+.71*power)*well;
      c+=vec3(.031,.063,.07)*stripe(v+.38-.22*u,.071,dy)*well;
      c+=tint*stripe(v-.795*a,.016,dy)*strip*.43*smoothstep(.015,.08,abs(a));
    }else if(kind>8.5){
      // Recessed shelves and an inset gold conductor on each corner.
      float frame=stripe(side-.047,.019,dx);
      float rib=stripe(mod(v+.037,.308)-.154,.021,dy)*(1.-smoothstep(.045,.146,dy));
      float foot=stripe(v-1.469,.041,dy)+stripe(v-6.759,.043,dy);
      float seal=stripe(side-.04,.007,dx);
      c=face*(.39+.63*frame+.54*rib)+signal*(.025+.66*seal+.77*foot);
      float seam=stripe(mod(v,.073)-.0365,.012,dy)*(1.-smoothstep(.016,.038,dy));
      c+=face*(.5*seam+stripe(v-6.89,.029,dy));
      c+=signal*(.057+.46*rib)*stripe(side-.103,.012,dx);
    }else if(kind>7.5) {
      // Burnish the angled shoulders on the token case.
      c=face*(.69+.25*cos(3.54*u))+.047*signal;
      c+=vec3(.165,.249,.33)*stripe(abs(u)-1.146,.104,dx);
      float thread=abs(u)-1.273;
      c*=1.-stripe(thread,.011,dx)*.72;
      c+=vec3(.127,.216,.266)*stripe(thread+.03,.004,dx);
    }else if(kind>6.5) {
      // Each well carries a signed embedding or source memory component.
      vec2 q=abs(pattern.xy);
      float d=max(q.x-.89,q.y-.79);
      float gain=pattern.z;
      // Preserve linear length from the smallest nonzero weight
      // to the largest. Feather the two ends independently.
      float lens=1.-smoothstep(-dx,dx,d);
      float lit=(smoothstep(-.77-dx,-.77+dx,u)-
        smoothstep(-.77+1.54*gain-dx,-.77+1.54*gain+dx,u))*
        (1.-smoothstep(.48-dy,.48+dy,q.y));
      c=face*(.46-.38*lens)+signal*(.009+.03*lens+lit*(.47+.84*gain));
      float s=clamp((.34+.34*v-.22*u),0.,1.);
      c+=vec3(.113,.27,.344)*s*stripe(d,.053,dx);
      c+=signal*stripe(d,.011,dx)*.19;
      c+=signal*.249*stripe(v-.366,.04,dy)*lit;
      float highlights=stripe(v+.195-.24*u,.265,dy);
      c+=vec3(.011,.029,.04)*highlights*lens;
    }else if(kind>5.5) {
      float a=pattern.z-abs(u);
      c=face*.48+signal*stripe(a-.031,.009,dx)*.35;
      c+=signal*stripe(abs(v)-.616,.012,dy)*.95;
    }else if(kind>4.5){
      float arc=abs(v)-.445+smoothstep(.66,1.15,abs(u))*.157;
      float ridge=stripe(abs(u)-1.144,.098,dx);
      c*=.87+.58*ridge;
      float pipe=stripe(arc,.092,dy);
      c=c*(1.-.87*pipe)+signal*(.087*pipe+stripe(arc,.02,dy)*1.16);
      c+=signal*stripe(arc-.06,.006,dy)*.82;
      float field=smoothstep(.32,.45,1.2-abs(u));
      float blades=mod(u+.21*v,.159)-.079;
      float vent=field*stripe(v,.188,dy);
      c*=1.-.82*stripe(blades,.035,dx)*vent;
      c+=vec3(.079,.164,.278)*stripe(blades-.047,.008,dx)*vent;
      c+=signal*stripe(abs(u)-1.144,.031,dx)*stripe(v,.067,dy)*.72;
    }else if(kind>3.5){
      float side=abs(u),ledge=pattern.z-abs(v);
      float cap=smoothstep(1.034,1.149,side);
      c=face*(.51+.72*cap);
      c+=signal*(stripe(ledge-.031,.011,dy)*1.24+stripe(side-1.115,.016,dx)*.72);
      float scale=stripe(mod(v,.056)-.028,.014,dy);
      c+=signal*stripe(side-1.203,.046,dx)*scale*.77;
      c+=signal*stripe(ledge-.078,.005,dy)*.43;
      c+=vec3(.12,.17,.23)*stripe(side-1.07,.008,dx);
    }else if(kind>2.5) {
      c=face*1.79+vec3(.026,.046,.087)+signal*.052;
    }else{
      float slit=stripe(side-.083,.014,dx);
      c*=.92-.71*slit;
      float polar=.016*stripe(side-.1,.009,dx);
      c+=vec3(.58,.85,1.)*polar;
      if(kind<.5){
        float band=stripe(v+.064,.047,dy);
        float line=stripe(v+.064,.017,dy);
        float edge=stripe(v+.064,.0036,dy);
        float key=smoothstep(.011,.055,side);
        c=c*(1.-.79*band)+signal*key*(line*.83+.093*band+edge*.42);
        c+=vec3(.33,.61,.8)*key*edge;
        float ticks=stripe(mod(u,.182)-.091,.021,dx)*stripe(v-.066,.028,dy);
        c+=signal*ticks*.37;
      }else{
        float joint=abs(fract(u*.98+.5)-.5);
        c*=1.-stripe(joint,.014,dx)*.72;
        float vents=stripe(mod(u,.113)-.0565,.023,dx)*stripe(v,.069,dy);
        float ventMask=1.-smoothstep(.271,.316,joint);
        c*=1.-vents*ventMask*.84;
        float led=stripe(abs(v)-.097,.008,dy);
        float channel=stripe(abs(v)-.097,.024,dy);
        c=c*(1.-.82*channel)+signal*(led+.09*channel)*(kind>1.5?.66:.38);
        c+=signal*stripe(abs(joint)-.38,.054,dx)*stripe(v,.011,dy)*.48;
      }
    }
    gl_FragColor=vec4(c,1.);
  }`,
  });
  let positions, normals, paint, engraving, indices;
  function begin() {
    positions = [];
    normals = [];
    paint = [];
    engraving = [];
    indices = [];
  }
  function add(x, tone, cy = 0, cz = 0, scale = 1, across = false) {
    const rgb = new T.Color(tone).toArray();
    const start = positions.length;
    const ring = [
      [-0.191, -0.134],
      [-0.191, 0.134],
      [-0.132, 0.193],
      [0.132, 0.193],
      [0.191, 0.134],
      [0.191, -0.134],
      [0.132, -0.193],
      [-0.132, -0.193],
    ];
    function outline(radius, index) {
      const y = 2.92 + radius,
        z = 3.45 + radius,
        bevel = 0.627 + radius * (2 - Math.SQRT2);
      return [
        [y, z - bevel],
        [y - bevel, z],
        [-y + bevel, z],
        [-y, z - bevel],
        [-y, -z + bevel],
        [-y + bevel, -z],
        [y - bevel, -z],
        [y, -z + bevel],
      ][index % 8];
    }
    for (let i = 0; i < 8; i++) {
      const [y, z] = outline(0, i),
        [y2, z2] = outline(0, i + 1);
      const length = Math.hypot(y2 - y, z2 - z),
        ny = (z2 - z) / length,
        nz = -(y2 - y) / length;
      for (let k = 0; k < ring.length; k++) {
        const a = ring[k],
          b = ring[(k + 1) % ring.length];
        const dx = b[0] - a[0],
          dr = b[1] - a[1],
          size = Math.hypot(dx, dr);
        const layer = k % 2 ? 3 : k === 2 ? 1 : k === 6 ? 2 : 0;
        const offset = positions.length / 3;
        for (const [end, [u, r]] of [
          [0, a],
          [1, a],
          [1, b],
          [0, b],
        ]) {
          const [py, pz] = outline(r, i + end);
          // Cross-attention turns the same metal profile by a quarter
          // turn around Y. Its texture still measures local arc length.
          if (across) {
            positions.push(x + pz * scale, cy + py * scale, cz - u * scale);
            normals.push((nz * dx) / size, (ny * dx) / size, dr / size);
          } else {
            positions.push(x + u * scale, cy + py * scale, cz + pz * scale);
            normals.push(-dr / size, (ny * dx) / size, (nz * dx) / size);
          }
          paint.push(...rgb);
          engraving.push(
            length * scale * end,
            (layer === 0 ? r : u) * scale,
            length * scale,
            layer,
          );
        }
        indices.push(
          offset,
          offset + 1,
          offset + 2,
          offset,
          offset + 2,
          offset + 3,
        );
      }
    }
    if (!across) return;
    // The bridge looks back towards the residual adders. Its window
    // must pass a ray through to the river, including on a narrow fold.
    // Test the same front-facing quads as the metal rim. Keep these
    // local positions independent of the changing draw index.
    const rim = new Float32Array(positions.slice(start));
    const a = new T.Vector3(),
      b = a.clone(),
      c = a.clone(),
      d = a.clone(),
      q = a.clone();
    return (ray) => {
      let distance = Infinity;
      for (let i = 0; i < rim.length; i += 12) {
        a.fromArray(rim, i);
        b.fromArray(rim, i + 3);
        c.fromArray(rim, i + 6);
        d.fromArray(rim, i + 9);
        if (
          ray.intersectTriangle(a, b, c, true, q) ||
          ray.intersectTriangle(a, c, d, true, q)
        )
          distance = Math.min(distance, ray.origin.distanceTo(q));
      }
      return distance;
    };
  }
  function facet(points, attributes, rgb) {
    const normal = new T.Vector3()
      .subVectors(points[1], points[0])
      .cross(new T.Vector3().subVectors(points[2], points[0]))
      .normalize();
    const offset = positions.length / 3;
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      positions.push(p.x, p.y, p.z);
      normals.push(normal.x, normal.y, normal.z);
      paint.push(rgb.r, rgb.g, rgb.b);
      engraving.push(...attributes[i]);
      if (i >= 2) indices.push(offset, offset + i - 1, offset + i);
    }
  }
  function finish(clippers) {
    const geo = new T.BufferGeometry();
    geo.setIndex(indices);
    for (const [name, values] of [
      ["position", positions],
      ["normal", normals],
      ["paint", paint],
      ["engraving", engraving],
    ])
      geo.setAttribute(
        name,
        new T.Float32BufferAttribute(values, name === "engraving" ? 4 : 3),
      );
    if (clippers) clippers.push(clippedFacets(geo));
    return new T.Mesh(geo, material);
  }
  return { begin, add, finish, facet };
}

// The station racks sit outside the flow channels so that they can be
// approached directly from either service aisle.
export function mountBanks(racks, box, led) {
  for (const { rack, stage, color } of racks) {
    const {
      center: [x, y, z],
      rows,
      cols,
    } = rack;
    const w = 0.38 * cols,
      h = 0.36 * rows,
      s = Math.sign(z);
    const bottom = y - h / 2,
      top = y + h / 2,
      low = "#102036",
      edge = "#293f61";
    const tint = new T.Color(color).multiplyScalar(0.45);
    for (let j = 0; j <= rows; j++)
      box(x, bottom + j * 0.36, z, w, 0.032, 0.284, low);
    for (const side of [-1, 1]) {
      const offset = x + side * (w * 0.5 + 0.027);
      box(offset, y, z, 0.058, h + 0.11, 0.225, edge);
      led(offset, y, z - s * 0.123, 0.018, h, 0.025, tint);
      led(offset, y, z + s * 0.123, 0.018, h, 0.025, tint);
    }
    box(x, bottom - 0.075, z, w + 0.16, 0.115, 0.29, edge);
    box(x, top + 0.05, z, w + 0.12, 0.062, 0.26, low);
    led(x, top + 0.085, z, w * 0.67, 0.016, 0.083, tint);
    const stem = stage === 4 || stage === 7 || stage === 2;
    if (stem) {
      for (const d of [-1, 1]) {
        const xx = x + d * w * 0.34;
        box(xx, (bottom - 3.1) * 0.5, z, 0.118, bottom + 3.1, 0.14, low);
        led(
          xx,
          (bottom - 3.1) * 0.5,
          z + 0.079,
          0.034,
          bottom + 3.1,
          0.018,
          tint,
        );
        box(xx, -3.07, z + 0.22, 0.205, 0.263, 0.69, edge);
      }
    } else {
      if (stage === 3 || stage === 6) {
        const bottomAnchor = stage === 3 ? 2.23 : -1.74;
        box(
          x,
          (bottom + bottomAnchor) / 2,
          z,
          0.21,
          bottom - bottomAnchor,
          0.22,
          low,
        );
        box(x, bottomAnchor, z - 0.234, 0.24, 0.261, 0.646, edge);
      } else if (stage === 1) {
        for (const d of [-1, 1])
          box(x + 0.29 * d, bottom - 0.137, z, 0.08, 0.164, 0.09, edge);
      } else if (bottom > -2.92) {
        box(x, (bottom - 3.02) / 2, z, 0.24, bottom + 3.02, 0.17, edge);
        box(x, -3.05, z - 0.26, 0.46, 0.19, 0.67, low);
      } else {
        box(x, top + 0.09, z - 0.28, w * 0.8, 0.18, 0.87, edge);
      }
    }
  }
}
