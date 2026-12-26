import { rowReview } from "./row-review.js";
import { scoreRow } from "./score-row.mjs";
const el = (id) => document.getElementById(id);
export function scoreControls(apply, open, show, preview) {
  const review = rowReview(preview);
  let model = null,
    layer = 0,
    h = 0,
    q = -1,
    k = -1;
  const bar = el("scorebar");
  const query = el("scoreQuery"),
    key = el("scoreKey"),
    head = el("scoreHead");
  const enter = document.createElement("button");
  enter.id = "scoreEnter";
  enter.title = "Explore softmax scores";
  enter.setAttribute("aria-label", enter.title);
  enter.innerHTML = "<span>Scores</span><b aria-hidden='true'>Σ</b>";
  enter.onclick = () => open(true);
  el("headbar").append(enter);
  el("scoreReturn").onclick = () => open(false);
  el("inspectScore").onclick = () => show(layer, h, q, k);
  function choose(nh, nq, nk = -1) {
    if (!model) return;
    const row = scoreRow(model, layer, Math.max(0, nh), nq);
    h = row.h;
    q = row.q;
    k = row.terms[nk] ? nk : row.best;
    head.selectedIndex = h;
    query.selectedIndex = q;
    key.selectedIndex = k;
    query.title = "Q" + (q + 1) + " · " + model.tokens[q];
    key.title = "K" + (k + 1) + " · " + model.tokens[k];
    review.set(model, row, row.terms[k]);
    apply(layer, h, q, k);
  }
  head.onchange = () => choose(head.selectedIndex, q, k);
  query.onchange = () => choose(h, query.selectedIndex, k);
  key.onchange = () => choose(h, q, key.selectedIndex);
  function load(net, block, view) {
    bar.hidden = !net;
    if (!net) {
      review.clear();
      model = null;
      return;
    }
    if (net !== model) {
      for (const [select, letter] of [
        [query, "Q"],
        [key, "K"],
      ]) {
        select.replaceChildren();
        net.tokens.forEach((word, i) =>
          select.add(new Option(letter + (i + 1) + " · " + word)),
        );
      }
    }
    model = net;
    layer = block;
    if (view) choose(view.head, view.query, view.key);
    else choose(h, q, k);
  }
  return {
    load,
    review,
    choose,
    step(dx, dy) {
      if (!model) return;
      const n = model.tokens.length;
      choose(h, (q - dy + n) % n, (k + dx + n) % n);
    },
    state: () => ({ head: h, query: q, key: k }),
  };
}
