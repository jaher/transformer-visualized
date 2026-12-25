import { districts } from "./stations.mjs";
const $ = (q) => document.querySelector(q);
const esc = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
const words = (s) =>
  String(s)
    .normalize("NFKD")
    .toLowerCase()
    .replace(/\p{M}+/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
const code = (e) => e.raw.slug || e.raw.id;
const collection = (e) =>
  ({
    architectures: "Architecture",
    attention: "Attention",
    techniques: "Technique",
    cache: "KV cache",
  })[e.id.split("-")[0]];
const fieldNames = {
  formula: "Formula",
  composition: "Component ratio",
  complexity: "Time and memory",
  stateNote: "KV state",
  shrinks: "What shrinks",
  claim: "Reported result",
  claimX: "Reported multiplier",
  phase: "Phase",
  training: "Training requirements",
  tradeoff: "Tradeoff",
  risk: "Risks",
  adopters: "Adopters",
  usedIn: "Used in",
  impl: "Implementations",
  kernelNote: "Kernel notes",
  role: "Role",
  exactness: "Exactness",
  maturity: "Maturity",
  pattern: "Attention pattern",
  status: "Status",
  aliases: "Also known as",
  tags: "Explore tags",
  verification: "Source verification",
  verified: "Verified in the catalog",
  prominence: "Prominence",
  inPost: "Included in the original post",
};
const colors = ["#66e6db", "#9daeff", "#ffbd80", "#f599be"];
function composition(parts) {
  const bars = parts
    .map(
      (part, i) =>
        '<i style="flex:' +
        part.share +
        ";background:" +
        colors[i % colors.length] +
        '"></i>',
    )
    .join("");
  return (
    '<div class="shares" aria-hidden="true">' +
    bars +
    "</div>" +
    parts
      .map(
        (part, i) =>
          '<div class="portion" style="--c:' +
          colors[i % colors.length] +
          '"><span>' +
          esc(part.label) +
          "</span><b>" +
          part.share +
          "</b></div>",
      )
      .join("")
  );
}
function field(key, value) {
  if (key === "composition") return composition(value);
  if (key === "formula")
    return '<code class="formula" role="math">' + esc(value) + "</code>";
  if (key === "tags" || key === "aliases")
    return value
      .map(
        (tag) =>
          '<button type="button" data-tag="' +
          esc(tag) +
          '">' +
          esc(tag) +
          "</button>",
      )
      .join("");
  if (key === "claimX") return esc(value) + "×";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return esc(value);
}
function rank(entry, q, parts) {
  if (!q) return 0;
  const { name, slug, terms, aliases, compact } = entry;
  if (slug === q || name === q) return 500;
  if (aliases.includes(q)) return 450;
  if (compact === q.replaceAll(" ", "")) return 410;
  if (!parts.every((w) => terms.includes(w))) return -1;
  return (
    (name.startsWith(q) ? 180 : name.includes(q) ? 110 : 0) +
    (slug.startsWith(q) ? 90 : slug.includes(q) ? 60 : 0) +
    (parts.every((w) => name.includes(w)) ? 35 : 0)
  );
}
function affinity(e, other) {
  const a = e.raw,
    b = other.raw;
  if (code(e) === code(other)) return 1000;
  if (a.sourceUrl === b.sourceUrl) return 900;
  const tags = (a.tags || []).filter((t) => b.tags?.includes(t)).length;
  return (
    tags * 16 +
    (a.family === b.family ? 12 : 0) +
    (e.stage === other.stage ? 4 : 0) +
    (a.pattern && a.pattern === b.pattern ? 5 : 0)
  );
}
export function componentLink(e) {
  return "#flight/" + e.stage + (e.banks > 1 ? "/" + (e.bank + 1) : "");
}
export function referenceUI(entries, stages, { panel, close, highlight }) {
  const groups = districts.map((_, i) => entries.filter((e) => e.stage === i));
  const index = entries.map((entry) => {
    const data = entry.raw,
      name = words(data.name);
    return {
      entry,
      name,
      compact: name.replaceAll(" ", ""),
      slug: words(code(entry)),
      aliases: (data.aliases || []).map(words),
      terms: words(entry.search + " " + JSON.stringify(data.composition || [])),
    };
  });
  const byId = new Map(entries.map((e) => [e.id, e]));
  function link(e) {
    const label =
      districts[e.stage] +
      (collection(e) === districts[e.stage] ? "" : " / " + collection(e));
    return (
      '<a class="result" style="--c:' +
      stages[e.stage][2] +
      '" href="#node/' +
      e.id +
      '">' +
      esc(e.raw.name) +
      "<small>" +
      esc(label) +
      " · " +
      esc(e.raw.family) +
      " · " +
      e.raw.year +
      "</small></a>"
    );
  }
  function search(stage = -1, query = "") {
    close();
    panel(
      "Search atlas",
      '<input type="search" id="query" placeholder="Name, formula, family…" aria-label="Search entries" autocomplete="off" aria-controls="matches"><select id="district" aria-label="District"><option value="-1">All districts</option>' +
        districts
          .map(
            (d, i) =>
              '<option value="' +
              i +
              '">' +
              d +
              " · " +
              groups[i].length +
              "</option>",
          )
          .join("") +
        '</select><p id="total" aria-live="polite"></p><div id="matches"></div>',
    );
    const input = $("#query"),
      filter = $("#district"),
      list = $("#matches");
    input.value = query;
    filter.value = stage;
    function refresh() {
      highlight(null);
      const q = words(input.value),
        parts = q.split(" ");
      const results = index
        .filter(
          ({ entry: e }) => filter.value === "-1" || e.stage === +filter.value,
        )
        .map((item) => ({ e: item.entry, score: rank(item, q, parts) }))
        .filter((item) => item.score >= 0)
        .sort((a, b) => b.score - a.score);
      list.innerHTML =
        results.map(({ e }) => link(e)).join("") ||
        '<p>No stations match these terms.</p><button id="resetFilter">Clear filters</button>';
      if (!results.length) $("#resetFilter").onclick = () => search();
      $("#total").textContent =
        results.length + " of " + entries.length + " entries";
    }
    input.oninput = filter.onchange = refresh;
    refresh();
    input.focus();
    if (query) input.select();
    input.onkeydown = (e) => {
      if (e.key === "Enter") list.querySelector("a")?.click();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        list.querySelector("a")?.focus();
      }
    };
    list.onkeydown = (e) => {
      if (!["ArrowDown", "ArrowUp"].includes(e.key)) return;
      e.preventDefault();
      e.stopPropagation();
      const next =
        e.key === "ArrowDown"
          ? e.target.nextElementSibling
          : e.target.previousElementSibling;
      if (next) next.focus();
      else if (e.key === "ArrowUp") input.focus();
    };
    list.onfocusin = list.onpointerover = (e) => {
      const target = e.target.closest("a");
      if (target) highlight(byId.get(target.hash.slice(6)));
    };
    list.onfocusout = list.onpointerleave = () => highlight(null);
  }
  function open(e) {
    const { raw, stage, bank, banks } = e;
    const list = groups[stage],
      tone = stages[stage][2];
    const title =
      districts[stage] + (banks > 1 ? " / Block " + (bank + 1) : "");
    const neighbor = (d) =>
      "#node/" + list[(e.index + d + list.length) % list.length].id;
    const section = collection(e);
    const stamp =
      (section === districts[stage] ? "" : section + " · ") +
      raw.family +
      " · " +
      raw.year;
    const ring =
      '<div class="neighbors"><a href="' +
      neighbor(-1) +
      '" aria-label="Previous station">←</a><span>' +
      (e.index + 1) +
      " / " +
      list.length +
      '</span><a href="' +
      neighbor(1) +
      '" aria-label="Next station">→</a><button id="nearby">Browse ' +
      districts[stage] +
      "</button></div>";
    const fields = Object.keys(fieldNames)
      .filter((k) => raw[k] != null && String(raw[k]) !== "")
      .map(
        (k) =>
          "<dt>" +
          fieldNames[k] +
          '</dt><dd data-field="' +
          k +
          '">' +
          field(k, raw[k]) +
          "</dd>",
      )
      .join("");
    const related = entries
      .filter((x) => x !== e)
      .map((other) => ({ other, score: affinity(e, other) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
    panel(
      title,
      '<article class="entry" style="--tone:' +
        tone +
        '">' +
        ring +
        '<div class="stamp">' +
        esc(stamp) +
        "</div><h2>" +
        esc(raw.name) +
        '</h2><p class="intro">' +
        esc(raw.mechanism || raw.tagline) +
        '</p><div id="nodeActions"><a class="button" href="' +
        componentLink(e) +
        '">Fly to ' +
        (stage ? stages[stage][0] : "stack") +
        " ↗</a></div><dl>" +
        fields +
        '</dl><a class="source" target="_blank" rel="noopener" href="' +
        esc(raw.sourceUrl) +
        '">' +
        esc(raw.sourceLabel) +
        ' ↗</a><h3>Related stations</h3><div id="related">' +
        related.map(({ other }) => link(other)).join("") +
        '</div><details id="source-record"><summary>Original record</summary><pre>' +
        esc(JSON.stringify(raw)) +
        "</pre></details></article>",
    );
    $("#nearby").onclick = () => search(stage);
    for (const el of document.querySelectorAll("[data-tag]"))
      el.onclick = () => search(-1, el.dataset.tag);
  }
  return { open, search };
}
