import { routedColumn } from "./contribution.mjs";
const decimal = (n) => n.toFixed(4);
const sign = (n) => (n > 0 ? "+" : "") + decimal(n);
// Split the positive and negative totals around a common zero. Each key
// is a neuron, scaled to the largest routed term in this output only.
export function columnView(row, d, m, encoder = false) {
  const { plus, minus, net, peak, terms } = routedColumn(row, d);
  const frac = 50 / Math.max(1e-12, plus, -minus);
  const cells = terms
    .map((v, n) => {
      const name = "Neuron " + (n + 1) + " · " + v;
      const part = Math.abs(v) / Math.max(peak, 1e-12);
      return (
        '<button type="button" title="' +
        name +
        '" aria-label="' +
        name +
        '" aria-pressed="' +
        (m === n) +
        '" class="' +
        (v < 0 ? "negative" : "positive") +
        '" style="--column:' +
        part +
        '"><i></i><span>' +
        (n + 1) +
        "</span></button>"
      );
    })
    .join("");
  return (
    "<dt>32 contributions to C" +
    (d + 1) +
    '</dt><dd id="summation"><div class="balance"><i style="width:' +
    -minus * frac +
    '%"></i><i style="width:' +
    plus * frac +
    '%"></i></div><div class="balanceValues"><span title="' +
    minus +
    '">' +
    sign(minus) +
    '</span><strong title="' +
    net +
    '">Net ' +
    decimal(net) +
    '</strong><span title="' +
    plus +
    '">' +
    sign(plus) +
    '</span></div><div class="weights32" role="group" aria-label="Select a routed term">' +
    cells +
    '</div><output title="' +
    terms[m] +
    '">N' +
    (m + 1) +
    " → C" +
    (d + 1) +
    " &nbsp; " +
    sign(terms[m]) +
    "</output><p>" +
    (encoder
      ? "Select a neuron to trace its routed term. The rose and mint bars show the negative and positive totals. The cylinders show the last source token."
      : "Rose rails sum negative terms. Mint rails sum positive ones. Tap either rail to trace its largest term by magnitude.") +
    "</p></dd>"
  );
}
