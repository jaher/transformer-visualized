import * as T from "three";

// Keep all four softmax matrices on the GPU. The selected head determines
// which component of the per-cell attribute to read, including the mask.
export function masks(selection) {
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: { selection: { value: selection } },
    vertexShader: `
      uniform vec3 selection;
      attribute vec3 cell;
      attribute vec4 weights;
      varying vec3 tint;
      void main(){
        bool here=floor((selection.x-1.)/4.)==cell.z;
        int head=here?int(mod(selection.x-1.,4.)):0;
        float w=weights[head];
        vec3 hue=vec3(.08,.88,.74);
        if(head==1)hue=vec3(.14,.52,1.);
        if(head==2)hue=vec3(.59,.28,1.);
        if(head==3)hue=vec3(1.,.26,.51);
        tint=w>0.?hue*(.17+.96*w):vec3(.138,.018,.065);
        if(here&&selection.y==cell.x&&selection.z==cell.y)tint=mix(tint,vec3(1.,.88,.61),.66);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:
      "varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}",
  });
  let matrices;
  function build(model) {
    const positions = [],
      cells = [],
      values = [],
      indices = [];
    matrices = model.layers.map((layer) => layer.rows);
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
            positions.push(x + u * 0.405 * pitch, y + v * 0.405 * pitch, 3.55);
            cells.push(i, j, l);
            values.push(...heads.map((head) => head.weights[j]));
          }
          indices.push(k, k + 1, k + 2, k, k + 2, k + 3);
        }),
      );
    });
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
  return { build, cellAt };
}
