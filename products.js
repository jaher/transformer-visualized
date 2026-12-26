import { projectionTerms } from "./decoder.mjs";

const fmt = (x) => Number(x.toPrecision(6)).toString();
const el = (id) => document.getElementById(id);
export const productView = `<details id="dotTerms" hidden>
  <summary>Trace projection</summary>
  <div class="dotMath"></div>
  <table><thead><tr><th>i</th><th>Input</th><th>Weight</th><th>Product</th></tr></thead>
  <tbody></tbody></table>
  <output id="factor" hidden></output>
</details>`;

export function explanationFor(step, model, token, field, k) {
  const domain = step.source ? model.encoder : model;
  const report = projectionTerms(domain, step.layer, token, field, k);
  const {
    d,
    group,
    angle,
    mate,
    direct,
    before,
    storage,
    value,
    input,
    weights,
    terms,
    reconstructed,
  } = report;
  const where =
    field === "Q" || reconstructed
      ? "Head " + (group + 1)
      : field === "Latent"
        ? "Latent"
        : "KV group " + (group + 1);
  const table = el("dotTerms");
  const row = field === "Latent" ? where : where + " · " + field;
  table.querySelector("summary").textContent =
    row + " · C" + (k + 1) + " · " + input.length + " products";
  const lines = table.querySelector(".dotMath");
  lines.replaceChildren();
  const paragraph = (text) => {
    const p = document.createElement("p");
    p.textContent = text;
    lines.append(p);
  };
  paragraph(
    "Dot product of " +
      (reconstructed ? "stored latent channels" : "normalized inputs") +
      " and weight row " +
      (d + 1) +
      " = " +
      fmt(direct),
  );
  if (angle !== null) {
    paragraph("RoPE · θ = " + fmt(angle) + " rad at position " + token);
    paragraph(
      fmt(direct) +
        " × cos θ " +
        (d % 2 ? "+" : "−") +
        " (" +
        fmt(mate) +
        ") × sin θ = " +
        fmt(before),
    );
  }
  if (storage)
    paragraph(
      storage +
        " write and read · " +
        fmt(before) +
        " → " +
        fmt(value) +
        " · Δ " +
        fmt(value - before),
    );
  const factor = el("factor");
  factor.hidden = true;
  const peak = Math.max(1e-12, ...terms.map(Math.abs));
  const tbody = table.querySelector("tbody");
  tbody.replaceChildren();
  for (const [i, term] of terms.entries()) {
    const r = tbody.insertRow();
    for (const x of [i + 1, input[i], weights[i], term]) {
      const cell = r.insertCell();
      cell.textContent = fmt(x);
      cell.title = x;
      cell.dataset.exact = x;
    }
    const cell = r.lastElementChild;
    const b = document.createElement("button");
    b.textContent = cell.textContent;
    b.style.setProperty("--bar", (100 * Math.abs(term)) / peak + "%");
    b.style.setProperty("--ink", term < 0 ? "#ff529443" : "#32ffee32");
    b.setAttribute(
      "aria-label",
      "Show full calculation for product " + (i + 1) + ", " + term,
    );
    b.setAttribute("aria-pressed", "false");
    b.setAttribute("aria-controls", "factor");
    b.onclick = () => {
      const on = b.getAttribute("aria-pressed") === "true";
      for (const other of tbody.querySelectorAll('[aria-pressed="true"]'))
        other.setAttribute("aria-pressed", "false");
      factor.hidden = on;
      if (on) return;
      b.setAttribute("aria-pressed", "true");
      factor.textContent =
        "i = " + (i + 1) + " · " + input[i] + " × " + weights[i] + " = " + term;
      // Keep a selected row above the full-precision readout on phones.
      const dy =
        b.getBoundingClientRect().bottom +
        8 -
        factor.getBoundingClientRect().top;
      if (dy > 0) table.closest("aside").scrollTop += dy;
    };
    cell.replaceChildren(b);
  }
  // When several heads read the same KV bank, focus the first such head.
  return field !== "Q" && !reconstructed && field !== "Latent"
    ? (group * 4) / domain.groups
    : group;
}
