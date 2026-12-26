import { policy, sinkKey } from "./masks.mjs";
import { scoreRow } from "./score-row.mjs";
const print = (value) =>
  value === -Infinity
    ? "−∞"
    : value === 0
      ? "0"
      : Math.abs(value) < 1e-4
        ? value.toExponential(2)
        : value.toFixed(5);
const number = (value) =>
  '<span data-n="' +
  value +
  '" title="' +
  value +
  '">' +
  print(value) +
  "</span>";
// Only numbers and fixed labels become markup. Keep the identity of
// each key in the same order as the projected mask.
export function scoreNote(model, layer, h, query, key, mode) {
  const row = scoreRow(model, layer, h, query, mode);
  const anchored =
    mode === "Attention" && sinkKey(policy(model.cfg.mask), row.q, 0);
  const item = row.terms[key] || row.terms[row.best];
  const label = "Q" + (row.q + 1) + " × K" + (item.k + 1);
  const strip = (name, values) =>
    '<div class="score-strip"><b>' +
    name +
    "</b>" +
    values.map(number).join("") +
    "</div>";
  const keys = row.terms
    .map((t) => {
      const tag = "K" + (t.k + 1);
      const sink = anchored && t.k === 0;
      const tip =
        tag +
        (sink ? " · Sink · " : " · ") +
        (t.mask || "exp = " + t.exp + " · weight = " + t.weight);
      return (
        '<button type="button" data-key="' +
        t.k +
        '" aria-pressed="' +
        (t === item) +
        '" aria-label="' +
        tip +
        '" title="' +
        tip +
        '" style="--strength:' +
        100 * t.exp +
        '%" class="' +
        (t.mask ? "disabled-key" : sink ? "sink-key" : "") +
        '">' +
        tag +
        "</button>"
      );
    })
    .join("");
  return (
    '<dt id="weightLabel">Softmax · H' +
    (h + 1) +
    " · " +
    label +
    '</dt><dd id="scoreNote">' +
    strip("Q·K", item.products) +
    '<div class="scale-step">Sum ' +
    number(item.dot) +
    " ÷ √" +
    row.Q.length +
    " = " +
    number(item.raw) +
    "</div>" +
    (item.mask
      ? '<div class="mask-step">' + item.mask + " · score becomes −∞</div>"
      : "") +
    '<div class="scale-step">Subtract max ' +
    number(row.max) +
    " → " +
    number(item.shift) +
    "</div>" +
    '<div class="exp-keys">' +
    keys +
    "</div>" +
    '<div class="exp-caption">Select a key. Fill shows exp(score − max). Rose marks the mask.' +
    (anchored ? " Gold marks K1, kept beyond the window." : "") +
    "</div>" +
    '<div class="scale-step">exp ' +
    number(item.exp) +
    " ÷ sum " +
    number(row.sum) +
    "<br>Weight " +
    number(item.weight) +
    " · " +
    (item.weight * 100).toFixed(3) +
    "%</div>" +
    strip("V", item.V) +
    strip("wV", item.contribution) +
    strip("Σ wV", row.value) +
    "</dd>"
  );
}
