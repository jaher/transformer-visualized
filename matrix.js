import { policy } from "./masks.mjs";
import { wallX, signedTiles } from "./projection.mjs";
import * as T from "three";

// Keep all four softmax matrices on the GPU. The selected head determines
// which component of the per-cell attribute to read, including the mask.
export function masks(selection) {
  const active = new T.Vector2(-1, -1);
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: {
      selection: { value: selection },
      anchor: { value: -1 },
      activeTile: { value: active },
    },
    vertexShader: `
      uniform vec3 selection; uniform float anchor; uniform vec2 activeTile;
      attribute vec3 cell;
      attribute vec4 weights;
      varying vec3 tint;
      varying vec4 dial; varying float hot;
      void main(){
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        hot=0.;
        if(cell.z<0.){
          if(activeTile.x==cell.y)hot=(activeTile.y==cell.x?1.:.33);
          else if(activeTile.y==cell.x && activeTile.x>=0.)hot=.15;
          tint=weights.x<0.?vec3(.554,.251,1.):vec3(1.,.525,.106);
          if(weights.x==0.)tint=vec3(.19,.315,.47);
          dial=vec4(weights.zw,weights.x,weights.y);
          return;
        }
        dial=vec4(0.,0.,-2.,0.);
        bool here=floor((selection.x-1.)/4.)==cell.z;
        int head=here?int(mod(selection.x-1.,4.)):0;
        float w=weights[head];
        vec3 hue=vec3(.08,.88,.74);
        if(head==1)hue=vec3(.14,.52,1.);
        if(head==2)hue=vec3(.59,.28,1.);
        if(head==3)hue=vec3(1.,.26,.51);
        if(cell.y==0. && anchor>0. && cell.x>=anchor)hue=vec3(1.,.56,.09);
        tint=w>0.?hue*(.17+.96*w):cell.y<cell.x?vec3(.067,.052,.176):vec3(.138,.018,.065);
        if(here&&selection.y==cell.x&&selection.z==cell.y)tint=mix(tint,vec3(1.,.88,.61),.66);
      }`,
    fragmentShader: `
      varying vec3 tint;
      varying vec4 dial; varying float hot;
      float ink(float x,float r,float w){
        return 1.-smoothstep(r-w,r+w,x);
      }
      void main(){
        if(dial.z< -1.5){ gl_FragColor=vec4(tint,1.); return; }
        vec2 p=dial.xy;
        vec2 a=abs(p);
        float w=clamp(length(fwidth(p))*.52,.001,.8);
        float detail=1.-smoothstep(.095,.344,w);
        float value=abs(dial.z);
        vec3 base=tint*(.067+.696*sqrt(value))+hot*vec3(.26,.51,.43);
        if(detail<.001){gl_FragColor=vec4(base,1.);return;}
        float r=length(p);
        vec2 corners=max(a-.824,0.);
        float border=length(corners);
        if(border>.176)discard;
        // Steel casing, an inset lens and a luminous ring on both faces.
        vec3 shell=vec3(.034,.056,.094)*(.91+.37*p.y-.13*p.x);
        shell+=vec3(.103,.15,.19)*ink(abs(border-.105),.027,w)*(.86+.58*p.y);
        shell+=vec3(.07,.123,.161)*ink(abs(r-.842),.017,w);
        vec3 optic=vec3(.009,.016,.034)+tint*(.07+.21*value)*max(0.,1.-r*1.56);
        float glint=length((p-vec2(-.248,.39))*vec2(.8,1.84));
        optic+=vec3(.141,.172,.246)*exp(-glint*glint*14.);
        vec3 color=mix(shell,optic,ink(r,.79,w));
        float ring=ink(abs(r-.689),.082,w);
        float y=p.y/max(.0001,r);
        float lit=smoothstep(dial.w-w*.48,dial.w+w*.48,y)*smoothstep(0.,w*.23,value);
        color+=ring*tint*(.103+lit*1.1);
        float line=max(a.y-.065,a.x-.317);
        if(dial.z>0.)line=min(line,max(a.x-.065,a.y-.317));
        if(dial.z==0.)line=abs(r-.196)-.048;
        color+=tint*ink(line,0.,w)*(.61+.52*value);
        color+=tint*ink(abs(max(a.x-.843,a.y-.83)),.028,w)*step(.803,min(a.x,a.y));
        color+=hot*(.08+ink(abs(border-.127),.049,w))*vec3(.52,.96,.88);
        gl_FragColor=vec4(mix(base,color,detail),1.);
      }`,
  });
  let matrices;
  function build(model, raised = false) {
    const positions = [],
      cells = [],
      values = [],
      indices = [];
    const span = policy(model.cfg.mask);
    material.uniforms.anchor.value = span.anchor ? span.width : -1;
    matrices = model.layers.map((layer) => layer.rows);
    if (!raised)
      matrices.forEach((rows, l) => {
        const pitch = 1.47 / rows.length;
        rows.forEach(({ heads }, i) =>
          heads[0].weights.forEach((_, j) => {
            const x = -9.6 + 7 * l + 1.84 + pitch * (j - (rows.length - 1) / 2);
            const y = 2.01 - pitch * (i - (rows.length - 1) / 2);
            const k = positions.length / 3;
            for (const [u, v] of [
              [-1, -1],
              [1, -1],
              [1, 1],
              [-1, 1],
            ]) {
              positions.push(
                x + u * 0.405 * pitch,
                y + v * 0.405 * pitch,
                3.55,
              );
              cells.push(i, j, l);
              values.push(...heads.map((head) => head.weights[j]));
            }
            indices.push(k, k + 1, k + 2, k, k + 2, k + 3);
          }),
        );
      });
    // The output wall uses one quad per cell instead of six cube faces.
    // The spare vertex attributes carry per-corner coordinates and sign.
    for (const { rank, d, value, y, z, fraction, threshold } of signedTiles(
      model,
    )) {
      const k = positions.length / 3;
      for (const [u, v] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ]) {
        if (raised) positions.push(z + u * 0.132, y + v * 0.132, 0.061);
        else positions.push(wallX, y + v * 0.132, z + u * 0.132);
        cells.push(d, rank, -1);
        values.push(Math.sign(value) * fraction, threshold, u, v);
      }
      indices.push(k, k + 1, k + 2, k, k + 2, k + 3);
    }
    const geometry = new T.BufferGeometry();
    for (const [name, arr, size] of [
      ["position", positions, 3],
      ["cell", cells, 3],
      ["weights", values, 4],
    ])
      geometry.setAttribute(name, new T.Float32BufferAttribute(arr, size));
    geometry.setIndex(indices);
    return new T.Mesh(geometry, material);
  }
  function cellAt(l, position) {
    const rows = matrices[l];
    const head =
      Math.floor((selection.x - 1) / 4) === l ? (selection.x - 1) % 4 : 0;
    const index = (v) =>
      Math.max(
        0,
        Math.min(rows.length - 1, Math.floor((0.5 + v / 1.47) * rows.length)),
      );
    const key = index(position.x - (-9.6 + 7 * l + 1.84)),
      token = index(2.01 - position.y);
    const weight = rows[token].heads[head].weights[key];
    return {
      section: "Attention",
      l,
      head,
      token,
      key,
      caption:
        "Q" +
        (token + 1) +
        " → K" +
        (key + 1) +
        " · " +
        (weight ? (weight * 100).toFixed(2) + "%" : "Masked"),
    };
  }
  return { build, cellAt, mark: (rank, channel) => active.set(rank, channel) };
}
