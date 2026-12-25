// Offsets from each block's first normalization gate. The timeline,
// illuminated junctions and hit tests share these absolute locations.
export const additions = {
  self: 2.69,
  cross: 3.15,
  mlp: 6.22,
};
export function junctions(model, token = model.tokens.length - 1) {
  let x = model.input[token];
  const result = [];
  for (const [l, layer] of model.layers.entries()) {
    const r = layer.rows[token];
    function add(kind, name, color, delta, output) {
      // Choose the largest absolute update, including negative values.
      let channel = 0;
      for (let d = 1; d < delta.length; d++)
        if (Math.abs(delta[d]) > Math.abs(delta[channel])) channel = d;
      const rms = Math.sqrt(
        delta.reduce((sum, a) => sum + a * a, 0) / delta.length,
      );
      result.push({
        kind,
        l,
        token,
        name,
        color,
        channel,
        rms,
        at: -9.6 + l * 7 + additions[kind],
        before: x[channel],
        update: delta[channel],
        after: output[channel],
      });
      x = output;
    }
    add("self", "Self", "#ffbb67", r.attention, r.selfResidual);
    if (r.cross) add("cross", "Cross", "#ff7eaf", r.cross.update, r.residual);
    add("mlp", "MLP", "#bc8aff", r.down, r.output);
  }
  return result;
}

// Each 3.5-unit lobe bypasses half a block. Taper into the input and
// output platforms with a horizontal derivative at both ends.
export function bypassPoint(t, lane, side) {
  const x = -12 + 24 * t,
    angle = ((x + 10.395) * Math.PI) / 3.5;
  const u = Math.min(1, Math.max(0, (12 - Math.abs(x)) / 1.42));
  const envelope = u * u * (3 - 2 * u);
  return [
    x,
    0.038 + lane * 0.134 + 0.158 * envelope * Math.sin(2 * angle),
    side * (2.5 + envelope * (1.58 - 0.47 * Math.cos(2 * angle))),
  ];
}
export const bypassShader = `
vec3 bypassPoint(float t,float lane,float side) {
 float x=-12.+24.*t, angle=(x+10.395)*1.795195802;
 float envelope=smoothstep(0.,1.42,12.-abs(x));
 return vec3(x,.038+lane*.134+.158*envelope*sin(angle),side*(2.5+envelope*(1.58-.47*cos(angle))));
}`;
