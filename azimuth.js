import { pairs, phasePair } from "./position.mjs";

export function phaseReadout(model, l, t, h, pair) {
  const m = pairs(model.cfg.position);
  if (!m) return "";
  const { theta, sin, cos } = phasePair(m * 2, t, pair);
  const fmt = (x) => x.toFixed(6);
  const choose = Array.from(
    { length: m },
    (_, i) =>
      "<option" +
      (i === pair ? " selected" : "") +
      ">Pair " +
      (i + 1) +
      " · Channels " +
      (i * 2 + 1) +
      " and " +
      (i * 2 + 2) +
      "</option>",
  ).join("");
  const dd = (label, text, values) =>
    '<dd title="' +
    values.join(" ") +
    '"><b>' +
    label +
    "</b> " +
    text +
    "</dd>";
  const x = pair * 2;
  const plane = (v) => v.slice(x, x + 2);
  const row = (items) => items.map(fmt).join("  ·  ");
  let html =
    '<dd><select id="pairPlane" aria-label="Position pair">' +
    choose +
    "</select></dd>" +
    '<dd id="phaseValue" title="' +
    theta +
    '">θ = ' +
    t +
    " / 10000<sup>" +
    x +
    "/" +
    m * 2 +
    "</sup> = " +
    fmt(theta) +
    " rad</dd>" +
    dd("cos θ / sin θ", row([cos, sin]), [cos, sin]);
  if (m === 8) {
    const e = plane(model.embeddings[t]),
      offset = plane(model.offsets[t]),
      input = plane(model.input[t]);
    return (
      html +
      dd("Input pair", row(e), e) +
      dd("Add sin θ and cos θ", row(offset), offset) +
      dd("Block input", row(input), input)
    );
  }
  const layer = model.layers[l],
    a = layer.rows[t].heads[h],
    g = a.group;
  const c = layer.cache[t];
  html +=
    "<dd>Each pair rotates from (a, b) to (a cos θ − b sin θ, a sin θ + b cos θ). Values stay unchanged by RoPE.</dd>";
  const mapped = (name, terms, read) => {
    const [a, b] = plane(terms);
    const rotated = [a * cos - b * sin, a * sin + b * cos];
    const delta = plane(read).map((v, j) => v - rotated[j]);
    return (
      dd(name, row([a, b]) + " → " + row(rotated), [a, b, ...rotated]) +
      (name[0] === "K" && !c.latent ? dd("Cache error", row(delta), delta) : "")
    );
  };
  html +=
    mapped("Query H" + (h + 1), c.q0[h], c.Q[h]) +
    mapped("Key G" + (g + 1), c.k0[g], c.K[g]);
  if (c.latent)
    html +=
      "<dd>In this MLA example the cache stores the latent vector. Key reconstruction and rotation happen after the read.</dd>";
  return html;
}
