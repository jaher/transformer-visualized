import { scoreRow } from "./score-row.mjs";
const el = (id) => document.getElementById(id);
export function scoreControls(apply, open, show) {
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
    const item = row.terms[k];
    const exp =
      item.exp > 0 && item.exp < 0.001
        ? item.exp.toExponential(1)
        : item.exp.toFixed(4);
    const share = (100 * item.weight).toFixed(2);
    el("scoreRead").textContent = item.mask
      ? item.mask + " · −∞ → 0%"
      : exp + " ÷ " + row.sum.toFixed(4) + " = " + share + "%";
    el("scoreRead").classList.toggle("blocked", !!item.mask);
    el("scoreRead").title = "exp(score − maximum) ÷ sum = probability";
    apply(layer, h, q, k);
  }
  head.onchange = () => choose(head.selectedIndex, q, k);
  query.onchange = () => choose(h, query.selectedIndex, k);
  key.onchange = () => choose(h, q, key.selectedIndex);
  function load(net, block, view) {
    bar.hidden = !net;
    if (!net) {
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
    choose,
    step(dx, dy) {
      if (!model) return;
      const n = model.tokens.length;
      choose(h, (q - dy + n) % n, (k + dx + n) % n);
    },
    state: () => ({ head: h, query: q, key: k }),
  };
}
