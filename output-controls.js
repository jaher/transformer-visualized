import { projectionColumn } from "./projection.mjs";
import { outputView } from "./output-deck.mjs";

// Keep the word and hidden channel addressable even when a physical
// tile is smaller than the visitor's fingertip.
export function outputControls({ fly, outline, inspect }) {
  const el = (id) => document.getElementById(id);
  const token = el("wallToken"),
    channel = el("wallChannel"),
    focus = el("focusTerm");
  const contact = el("inspectTerm");
  let model = null,
    near = false;
  const selected = () => ({
    rank: Math.max(0, token.selectedIndex),
    channel: Math.max(0, channel.selectedIndex),
  });
  function pose() {
    return outputView(innerWidth, innerHeight, near ? selected() : null);
  }
  function refresh(move = false, immediate = false) {
    if (!model) return;
    const { rank, channel: d } = selected();
    const { item, weights, state, products } = projectionColumn(model, rank);
    const equation =
      weights[d].toPrecision(4) +
      " × " +
      state[d].toPrecision(4) +
      " = " +
      products[d].toPrecision(4);
    contact.textContent = products[d].toFixed(4) + " ↗";
    contact.title = equation;
    contact.setAttribute(
      "aria-label",
      "Inspect " + item.token + ", channel " + (d + 1) + ", " + equation,
    );
    focus.textContent = near ? "Fit wall" : "Zoom";
    focus.setAttribute("aria-pressed", String(near));
    focus.setAttribute(
      "aria-label",
      near ? "Fit the projection wall" : "Zoom on the selected term",
    );
    focus.title = focus.getAttribute("aria-label") + " · Z";
    outline(rank, d);
    if (move) fly(pose(), immediate);
  }
  function address(rank, d, move = near, immediate = false) {
    if (!model) return;
    token.selectedIndex = Math.min(model.ranking.length - 1, Math.max(0, rank));
    channel.selectedIndex = Math.min(15, Math.max(0, d));
    refresh(move, immediate);
  }
  function load(m) {
    if (!m) {
      near = false;
      model = null;
      return;
    }
    const fresh = !model;
    const row = selected();
    if (m !== model || token.options[0]?.label !== label(0, m.ranking[0])) {
      token.replaceChildren(
        ...m.ranking.map((v, i) => new Option(label(i, v), v.token)),
      );
    }
    model = m;
    if (fresh) {
      const terms = projectionColumn(m, row.rank).products.map(Math.abs);
      row.channel = terms.indexOf(Math.max(...terms));
    }
    address(row.rank, row.channel, false);
  }
  function label(i, v) {
    return i + 1 + " · " + v.token;
  }
  channel.replaceChildren(
    ...Array.from(
      { length: 16 },
      (_, d) => new Option("C" + (d + 1), String(d)),
    ),
  );
  const edit = () => refresh(near);
  token.onchange = channel.onchange = edit;
  contact.onclick = () => inspect(selected());
  focus.onclick = () => {
    near = !near;
    refresh(true);
  };
  return {
    load,
    pose,
    highlight() {
      if (model) {
        const p = selected();
        outline(p.rank, p.channel);
      }
    },
    selected,
    refresh,
    link() {
      return { wall: selected(), zoom: near };
    },
    remember(view) {
      if (!model || view.rank < 0) return;
      near = view.zoom;
      address(view.rank, view.component, true, true);
    },
    match(rank, d) {
      const old = selected();
      if (rank >= 0 && d >= 0 && (rank !== old.rank || d !== old.channel))
        address(rank, d);
      else refresh();
    },
    step(dx, dy) {
      const p = selected();
      address(p.rank + dx, p.channel + dy);
    },
  };
}
