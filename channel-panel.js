import { productView, explanationFor } from "./products.js";

const fields = ["Q", "K", "V"];
const names = ["query", "key", "value"];

// The colored rows belong to the same token. A grouped head reads its
// own Q and the K/V of the shared group. MLA reads per-head reconstructions.
export function channelPanel(row, head, group, selection) {
  const part = selection.globe ? "Query globe" : "Projection lights";
  const note = selection.globe
    ? "The four bands on the globe show Q from top to bottom. Mint is positive, rose negative. Longer lights mean larger magnitudes."
    : "Read Q, K and V from top to bottom. Mint above means positive, rose below means negative and white in the center means zero.";
  const origin = (b) =>
    b === 0 || row.latent ? "H" + (head + 1) : "KV " + (group + 1);
  const rows = fields.map((field, b) => {
    const values = row[field][b ? group : head];
    const label = field + " · " + names[b] + " · " + origin(b);
    const buttons = values
      .map(
        (x, d) =>
          '<button type="button" title="' +
          x +
          '" data-field="' +
          field +
          '" data-sign="' +
          (x === 0 ? "zero" : x < 0 ? "negative" : "positive") +
          '" aria-controls="dotTerms" aria-label="' +
          field +
          " channel " +
          (d + 1) +
          ", " +
          x +
          '">C' +
          (d + 1) +
          "<span>" +
          x.toFixed(4) +
          "</span></button>",
      )
      .join("");
    return (
      '<dt class="projectionName">' +
      label +
      '</dt><dd id="' +
      names[b] +
      'Channels" role="group" aria-label="' +
      label +
      '" class="projections">' +
      buttons +
      "</dd>"
    );
  });
  return (
    '<dt id="queryRing">' +
    part +
    " · H" +
    (head + 1) +
    "</dt><dd>" +
    note +
    "</dd>" +
    rows.join("") +
    "<dd>" +
    productView +
    "</dd>"
  );
}

export function probeChannel(
  output,
  model,
  layer,
  token,
  head,
  group,
  selection,
) {
  const buttons = output.querySelectorAll(".projections button");
  const details = output.querySelector("#dotTerms");
  details.hidden = false;
  function change(field, band) {
    selection.band = band;
    selection.field = field;
    const bank = field === "Q" ? head : group;
    explanationFor({ layer }, model, token, field, 4 * bank + band);
    const local = field === "Q" || model.layers[layer].cache[token].latent;
    const where = (local ? "H" : "KV ") + (bank + 1);
    const count = details.querySelectorAll("tbody tr").length;
    details.querySelector("summary").textContent =
      "Trace " +
      field +
      " · " +
      where +
      " · C" +
      (band + 1) +
      " · " +
      count +
      " products";
    buttons.forEach((btn, d) =>
      btn.setAttribute(
        "aria-pressed",
        String(btn.dataset.field === field && d % 4 === band),
      ),
    );
  }
  change(selection.field, selection.band);
  buttons.forEach(
    (btn, d) =>
      (btn.onclick = () => {
        change(btn.dataset.field, d % 4);
        details.open = true;
        const panel = details.closest("aside");
        const top = panel.querySelector(".row").getBoundingClientRect().bottom;
        const y = details.querySelector("summary").getBoundingClientRect().top;
        // Keep the equation's title above the fold on a short display.
        if (y > panel.getBoundingClientRect().bottom - 115)
          panel.scrollTop += Math.max(0, y - top - 4);
      }),
  );
}
