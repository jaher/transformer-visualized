import { gateNames } from "./normalization.mjs";
// Keep selection outside the transient inspector. An unpinned token follows
// the growing sequence. Pinning a token keeps it in focus after edits.
export function normControls(select) {
  let query = -1,
    component = 0,
    site = 0;
  let where, token, count, sites;
  const row = () => (query < 0 ? count - 1 : query);
  function choose(q = query, d = component, at = site) {
    query = Math.max(-1, Math.min(q, count - 1));
    component = Math.max(0, Math.min(d, 15));
    site = sites.includes(at) ? at : 0;
    where.value = String(site);
    token.selectedIndex = query + 1;
    token.title = token.selectedOptions[0].textContent;
    where.title = gateNames[site];
    select(row(), component, site);
  }
  function mount(bar, model) {
    sites = model.encoder ? [0, 2, 1] : [0, 1];
    count = model.tokens.length;
    where = document.createElement("select");
    where.id = "normPlace";
    where.setAttribute("aria-label", "Normalize before");
    for (const i of sites)
      where.add(new Option(["Self", "MLP", "Cross"][i], i));
    where.onchange = () => choose(query, component, Number(where.value));
    token = document.createElement("select");
    token.id = "gateToken";
    token.setAttribute("aria-label", "Normalize token");
    token.add(new Option("Last · " + model.tokens.at(-1)));
    model.tokens.forEach((word, i) =>
      token.add(new Option(i + 1 + " · " + word)),
    );
    token.onchange = () => choose(token.selectedIndex - 1);
    bar.append(where, token);
    choose();
  }
  return {
    mount,
    choose,
    match(t, d, s) {
      choose(query === -1 && t === row() ? -1 : t, d, s);
    },
    reset() {
      query = -1;
      component = site = 0;
    },
    link: () => ({ query, component, site }),
    inspect: () => ({ row: row(), key: { channel: component, site } }),
    step(dx, dy, cycle = false) {
      const newSite = cycle
        ? sites[(sites.indexOf(site) + 1) % sites.length]
        : site;
      choose(
        dy ? (row() - dy + count) % count : query,
        (component + dx + 16) % 16,
        newSite,
      );
    },
  };
}
