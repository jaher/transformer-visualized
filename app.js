const $ = (s) => document.querySelector(s),
  main = $("main");
const sections = {
  attention: "Attention mechanisms",
  techniques: "Transformer techniques",
  cache: "KV-cache optimizations",
  architectures: "Model architectures",
};

const keys = Object.keys(sections);
const techniqueKeys = keys.filter((k) => k !== "architectures");
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
const unique = (list) => [...new Set(list)];
const render = (list, fn) => list.map(fn).join("");
const find = (id) => items.find((x) => x.id === id);
let items = [],
  chosen = [],
  route,
  params;
const matches = (x, q) =>
  q
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .every((word) => x.search.includes(word));
const anchor = (x) => `<a class="link" href="#${x.id}">${esc(x.name)}</a>`;
const search = (placeholder = "Search all techniques…", value = "") =>
  `<label class="search"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="10" r="7"/><path d="M15 15L21 21"/></svg><input type="search" value="${esc(value)}" aria-label="Search" placeholder="${placeholder}"><kbd>/</kbd></label>`;
function suggest(add = false) {
  const input = $(".search input"),
    box = $("#results");
  function show() {
    const list = items
      .filter(
        (x) => matches(x, input.value) && (!add || !chosen.includes(x.id)),
      )
      .slice(0, 8);
    box.innerHTML =
      render(
        list,
        (x) =>
          `<a href="#${x.id}" ${add ? 'data-pick="' + x.id + '"' : ""}>${esc(x.name)}<small>${sections[x.key]} · ${labels[x.family]}</small></a>`,
      ) || "<p>No matches found</p>";
    if (!add)
      box.innerHTML += `<a href="#catalog?q=${encodeURIComponent(input.value)}">See all results →</a>`;
    box.hidden = false;
  }
  input.oninput = input.onfocus = show;
  box.onkeydown = (e) => {
    if (!["ArrowDown", "ArrowUp", "Escape"].includes(e.key)) return;
    e.preventDefault();
    const link =
      e.key === "ArrowDown"
        ? e.target.nextElementSibling
        : e.target.previousElementSibling;
    if (e.key === "Escape" || !link) input.focus();
    else link.focus();
  };
  input.onkeydown = (e) => {
    if (e.key === "Enter") box.querySelector("a")?.click();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      box.querySelector("a")?.focus();
    }
  };
  box.parentElement.onfocusout = (e) => {
    if (!box.parentElement.contains(e.relatedTarget)) box.hidden = true;
  };
}
const paths = [
  [
    "Beginner",
    "Follow a token from its first embedding to a training update.",
    [
      "techniques-bpe",
      "techniques-tied-embeddings",
      "techniques-sinusoidal",
      "attention-scaled-dot-product-mha",
      "techniques-residual",
      "techniques-layernorm",
      "techniques-ffn",
      "techniques-adamw",
    ],
  ],
  [
    "Inference engineer",
    "Reduce cache traffic, reuse work and decode more tokens per step.",
    [
      "cache-mqa",
      "cache-gqa",
      "cache-pagedattention",
      "cache-radixattention",
      "cache-kivi",
      "techniques-speculative-decoding",
    ],
  ],
  [
    "Architecture nerd",
    "Explore alternative patterns, sparse experts and recurrent hybrids.",
    [
      "attention-sliding-window",
      "attention-mla",
      "attention-nsa",
      "techniques-switch-moe",
      "techniques-deepseek-moe",
      "attention-mamba",
      "attention-jamba",
    ],
  ],
];
function lessons(i) {
  return paths[i][2].map(find);
}
function pathPage() {
  const i = Number(params.get("path") || 0);
  if (!Number.isInteger(i) || !paths[i]) return home();
  main.innerHTML = `<div class="eyebrow">Learning paths</div><h1>${paths[i][0]}</h1><div class="tags">${render(paths, (p, j) => `<a class="btn ${i === j ? "active" : ""}" href="#paths?path=${j}">${p[0]}</a>`)}</div><p class="lead">${paths[i][1]}</p>${render(lessons(i), (x, j) => `<a class="lesson row ${x.key}" href="#${x.id}?path=${i}"><small>0${j + 1}</small><div><h3>${esc(x.name)}</h3><p>${esc(x.intuition)}</p></div>→</a>`)}`;
}
function continuePath(x) {
  if (!params.has("path")) return;
  const i = Number(params.get("path"));
  if (!Number.isInteger(i) || !paths[i]) return;
  const list = lessons(i),
    j = list.indexOf(x),
    next = list[j + 1];
  if (j < 0) return;
  $(".detail").insertAdjacentHTML(
    "beforebegin",
    `<div class="panel row heading"><a href="#paths?path=${i}">${paths[i][0]} · ${j + 1}/${list.length}</a><a class="link" href="${next ? "#" + next.id + "?path=" + i : "#paths?path=" + i}">${next ? "Next · " + next.name : "Finish path"} →</a></div>`,
  );
}
function home() {
  const architectures = items.filter((x) => x.key === "architectures");
  const primary = architectures.find((x) => x.prominence === "primary");

  main.innerHTML = `<section class="hero"><div class="intro">
 <div class="eyebrow">Interactive field guide</div>
 <h1>Transformer,<br><em>Visualized.</em></h1>
 <p>Explore the building blocks of modern language models through interactive diagrams, ${items.length - architectures.length} techniques and ${architectures.length} architectures.</p>
 <div class="lookup">${search("Search techniques and models…")}<div id="results" hidden></div></div>
 <div class="popular">Try ${render(["FlashAttention", "RoPE", "GQA", "MLA"], (q) => `<a href="#${"attention-" + q.toLowerCase()}">${q}</a>`)}</div>
 </div>${tower()}</section>${collections()}
 <section class="architectures archIntro panel">
 <div><div class="eyebrow">Model architectures</div>
 <h2>${anchor(primary)}</h2><p>${esc(primary.mechanism)}</p>
 <div class="tags"><a class="btn" href="#${primary.id}">Explore decoder-only →</a><a href="${explorerHref}">Compare architectures</a><a href="#architectures">All ${architectures.length} architectures ↗</a></div></div>
 <a class="maskPreview" href="${explorerHref}" aria-label="Open architecture explorer">${svg(
   176,
   176,
   seq(11, (i) =>
     seq(
       11,
       (j) =>
         `<rect x="${16 * j}" y="${16 * i}" width="13" height="13" rx="2" fill="currentColor" opacity="${j <= i ? 0.9 : 0.12}"/>`,
     ),
   ),
   "Decoder causal mask",
 )}</a></section>
 <div class="row heading"><h2>Learning paths</h2><a href="#paths">Start here →</a></div>
 <div class="grid">${render(paths, ([name, desc, list], i) => `<a class="panel ${keys[i]}" href="#paths?path=${i}"><small>${list.length} steps</small><h3>${name}</h3><p>${desc}</p></a>`)}</div>`;
  suggest();
}
function badge(i) {
  if (i === 0)
    return svg(
      90,
      70,
      seq(7, (x) =>
        seq(
          7,
          (y) =>
            `<rect x="${x * 10}" y="${y * 10}" width="8" height="8" rx="1.3" fill="currentColor" opacity="${x === y ? 1 : x > y ? 0.13 : 0.25 + 0.6 * Math.sin(y * x + 2) ** 2}"/>`,
        ),
      ),
      "Attention matrix",
    );
  if (i === 1)
    return svg(
      90,
      70,
      seq(
        14,
        (j) =>
          `<path d="M1 ${45 + j} C25 ${-66 + j * 10} 57 ${120 - j * 10} 89 ${13 + j}" fill="none" stroke="currentColor" stroke-width="1.3"/>`,
      ),
      "Feature waves",
    );
  return svg(
    90,
    70,
    seq(
      4,
      (j) =>
        `<path transform="translate(2 ${j * 11})" d="M0 18 38 1 76 18 38 35Z" stroke="currentColor" fill="#193330" stroke-width="1.5"/>`,
    ),
    "Stacked cache",
  );
}
function collections() {
  const descriptions = [
    "How tokens share information, from full attention to sparse and linear variants.",
    "Embeddings, normalization, feed-forward layers, training and inference.",
    "How models store, compress and reuse context during generation.",
  ];
  return `<section class="collections"><div class="row heading"><h2>Explore the catalog</h2><a href="#catalog">View all ${items.length} →</a></div><div class="grid">${render(techniqueKeys, (k, i) => `<a class="panel ${k}" href="#${k}"><div class="row">${badge(i)}<span>↗</span></div><h3>${sections[k]}</h3><p>${descriptions[i]}</p><small>${items.filter((x) => x.key === k).length} entries · ${unique(items.filter((x) => x.key === k).map((x) => x.family)).length} families</small></a>`)}</div></section>`;
}
const labels = {
  "causal-lm": "Causal language models",
  bidirectional: "Bidirectional",
  seq2seq: "Sequence to sequence",
  "hybrid-mask": "Hybrid masks",
  looped: "Looped models",
  "adaptive-depth": "Adaptive depth",
  "cross-modal": "Cross-modal",
  generative: "Generative models",
  core: "Core attention",
  positional: "Positional methods",
  sparse: "Sparse attention",
  linear: "Linear and recurrent",
  compact: "Compact memory",
  hardware: "Hardware and kernels",
  hybrid: "Hybrid architectures",
  domain: "Domain-specific attention",
  depth: "Depth attention",
  normalization: "Normalization",
  "ffn-moe": "Feed-forward and MoE",
  training: "Training",
  "residual-depth": "Residuals and depth",
  "embeddings-tokenization": "Embeddings and tokenization",
  inference: "Inference",
  activations: "Activations",
  architecture: "Architecture",
  eviction: "Eviction",
  lowrank: "Low-rank methods",
  quantization: "Quantization",
  systems: "Systems",
};
function taxonomy() {
  return `<a href="#catalog">All entries <span>${items.length}</span></a>${render(
    keys,
    (k) => {
      const records = items.filter((x) => x.key === k);
      const links = unique(records.map((x) => x.family))
        .map(
          (f) =>
            `<a href="#${k}?family=${f}" ${route === k && params.get("family") === f ? 'aria-current="page"' : ""}>${labels[f]} <span>${records.filter((x) => x.family === f).length}</span></a>`,
        )
        .join("");
      return `<details class="${k}" ${route === k ? "open" : ""}><summary>${sections[k]}</summary><a href="#${k}">View all <span>${records.length}</span></a>${links}</details>`;
    },
  )}`;
}
function architectureFeature(data) {
  const primary = data.find((x) => x.prominence === "primary");
  return `<section class="panel feature"><div><small>Featured · ${primary.year}</small><h2>${anchor(primary)}</h2><p>${esc(primary.mechanism)}</p></div><a class="btn" href="${explorerHref}">Architecture explorer →</a></section>`;
}
function catalog() {
  const data = items.filter((x) => route === "catalog" || x.key === route);
  function select(id, title, values) {
    return `<select aria-label="${title}" id="${id}"><option value="">${title}</option>${render(values, (v) => `<option value="${esc(v)}" ${params.get(id) === String(v) ? "selected" : ""}>${id === "family" ? labels[v] : v}</option>`)}</select>`;
  }
  const families = unique(data.map((x) => x.family));
  main.innerHTML = `<div class="eyebrow"><a href="#home">Home</a> / <a href="#catalog">Catalog</a></div>
 <h1>${sections[route] || "All entries"}</h1>
 ${route === "architectures" ? architectureFeature(data) : ""}
 <div class="filters">${search("Search this catalog…", params.get("q") || "")}
 ${select("family", "All families", families)}${select(
   "year",
   "All years",
   unique(data.map((x) => x.year))
     .sort()
     .reverse(),
 )}
 <input type="search" id="model" aria-label="Adopter or implementation" placeholder="Adopter or implementation" list="models" value="${esc(params.get("model") || "")}"><datalist id="models">${render(unique(data.flatMap((x) => x.models)).sort(), (v) => `<option value="${esc(v)}"></option>`)}</datalist>${select("sort", "Default order", ["Newest", "Oldest", "A–Z"])}
 <a href="#${route}">Reset</a></div><p id="total" aria-live="polite"></p>
 <div class="layout"><aside aria-label="Catalog sections"><details class="directory" ${matchMedia("(min-width:951px)").matches ? "open" : ""}><summary>Browse sections and families</summary>${taxonomy()}</details></aside><div id="cards"></div></div>`;
  function update() {
    const q = $("input").value,
      family = $("#family").value,
      year = $("#year").value,
      model = $("#model").value,
      sort = $("#sort").value;
    const p = new URLSearchParams();
    Object.entries({ q, family, year, model, sort }).forEach(([k, v]) => {
      if (v) p.set(k, v);
    });
    history.replaceState(null, "", "#" + route + (p.size ? "?" + p : ""));
    let list = data.filter(
      (x) =>
        matches(x, q) &&
        (!family || x.family === family) &&
        (!year || x.year == year) &&
        (!model ||
          (x.adopters || x.impl)
            .toLowerCase()
            .includes(model.toLowerCase().trim())),
    );
    if (sort)
      list.sort((x, y) =>
        sort === "A–Z"
          ? x.name.localeCompare(y.name)
          : (sort === "Newest" ? -1 : 1) * (x.year - y.year),
      );
    $("#total").textContent =
      list.length + " results" + (sort ? " · sorted within families" : "");
    $("#cards").innerHTML =
      render(
        unique(list.map((x) => x.key + ":" + x.family)),
        (f) =>
          `<h2>${route === "catalog" ? sections[f.split(":")[0]] + " · " : ""}${labels[f.split(":")[1]]}</h2><div class="grid two">${render(
            list.filter((x) => x.key + ":" + x.family === f),
            card,
          )}</div>`,
      ) || "<h2>No matches</h2><p>Try fewer filters or a shorter search.</p>";
  }
  $(".filters").oninput = update;
  updateTray();
  update();
}
function pick(x) {
  const active = chosen.includes(x.id);
  return `<button data-pick="${x.id}" aria-pressed="${active}" ${!active && chosen.length === 4 ? "disabled" : ""}>${active ? "✓ Added" : chosen.length === 4 ? "Compare full" : "+ Compare"}</button>`;
}
function card(x) {
  return `<article class="panel ${x.key}"><small>${x.year} · ${esc(x.adopters || x.impl)}</small><h3><a href="#${x.id}">${esc(x.name)}</a></h3><p>${esc(x.intuition)}</p>${pick(x)}</article>`;
}
const fields = {
  intuition: "Intuition",
  formula: "Formula",
  composition: "Component ratio",
  complexity: "Time & memory",
  stateNote: "KV state",
  shrinks: "What shrinks",
  claim: "Reported result",
  phase: "Phase",
  training: "Training requirements",
  tradeoff: "Tradeoff",
  risk: "Risks",
  adopters: "Adopters",
  impl: "Implementations",
  kernelNote: "Kernel notes",
  role: "Role",
  exactness: "Exactness",
  maturity: "Maturity",
  status: "Status",
  verification: "Source verification",
  sourceUrl: "Source",
};
// Exports mix prose, Unicode operators and indexed variables. Only typeset
// unambiguous scripts. Keep the complete original expression available.
function expression(source) {
  const pieces = source.split(/(\s+)/u);
  const inline = render(pieces, (word) => {
    if (!word.trim()) return word;
    const token =
      /([A-Za-z0-9α-ωΑ-Ω]+)([_^])(\{[^{}]+\}|\([^(\s)]+\)|[A-Za-z0-9α-ωΑ-Ω]+)|[=+−·⊙≈∪]/gu;
    let result = "",
      start = 0;
    for (const match of word.matchAll(token)) {
      const [raw, base, op, script] = match;
      if (match.index > start)
        result += `<mtext>${esc(word.slice(start, match.index))}</mtext>`;
      if (base) {
        const tag = op === "_" ? "msub" : "msup";
        const label = script.startsWith("{") ? script.slice(1, -1) : script;
        result += `<${tag}><mtext>${esc(base)}</mtext><mtext>${esc(label)}</mtext></${tag}>`;
      } else result += `<mo>${esc(raw)}</mo>`;
      start = match.index + raw.length;
    }
    if (start < word.length)
      result += `<mtext>${esc(word.slice(start))}</mtext>`;
    return `<math aria-hidden="true"><mrow>${result}</mrow></math>`;
  });
  return `<div class="equation" role="math" aria-label="${esc(source)}">${inline}</div><details class="original"><summary>Original notation</summary><code>${esc(source)}</code></details>`;
}
function composition(parts) {
  return `<div class="ratio" aria-hidden="true">${render(parts, (p) => `<i style="flex:${p.share}"></i>`)}</div><div class="legend">${render(parts, (p) => `<span>${esc(p.label)} · ${p.share}</span>`)}</div>`;
}
function field(x, k) {
  if (!x[k]) return "—";
  if (k === "sourceUrl")
    return `<a class="link" href="${esc(x.sourceUrl)}" target="_blank" rel="noopener">${esc(x.sourceLabel)} ↗</a>`;
  if (k === "formula") return expression(x.formula);
  if (k === "composition") return composition(x.composition);
  return esc(x[k]);
}
function detail(x) {
  const group = items.filter((i) => i.key === x.key && i.family === x.family),
    index = group.indexOf(x);
  const related = unique([
    ...items.filter(
      (i) =>
        i.key !== x.key &&
        (i.slug === x.slug ||
          i.sourceUrl === x.sourceUrl ||
          i.models.some((a) => x.models.includes(a))),
    ),
    ...group.filter((i) => i !== x),
    ...items.filter((i) => i.key === x.key && i !== x),
  ]).slice(0, 3);
  main.innerHTML = `<div class="eyebrow"><a href="#${x.key}">${sections[x.key]}</a> / <a href="#${x.key}?family=${encodeURIComponent(x.family)}">${labels[x.family]}</a> / ${x.year}</div>
 <h1>${esc(x.name)}</h1><p class="lead">${esc(x.intuition)}</p><div class="tags">${pick(x)}${toolLink(x)}</div>
 <div class="detail">${render(
   Object.keys(fields)
     .slice(1)
     .filter((k) => x[k]),
   (k) => `<section class="${k}"><h3>${fields[k]}</h3>${field(x, k)}</section>`,
 )}</div>
 <h2>Related entries</h2><div class="tags">${render(related, anchor)}</div>
 <div class="row heading">${index ? "<span>← " + anchor(group[index - 1]) + "</span>" : "<span></span>"}${index < group.length - 1 ? "<span>" + anchor(group[index + 1]) + " →</span>" : ""}</div>`;
}
function compare() {
  const list = chosen.map(find);
  main.innerHTML = `<div class="eyebrow">Side by side · ${list.length} / 4</div><h1>Compare techniques</h1>
 ${list.length < 4 ? `<div class="lookup">${search("Find a technique to add…")}<div id="results" hidden></div></div>` : ""}
 ${
   list.length
     ? `<div class="scroll" tabindex="0" role="region" aria-label="Side-by-side comparison"><table><thead><tr><th>Technique</th>${render(list, (x) => `<th scope="col" class="${x.key}">${anchor(x)} · ${x.year}<br><button data-pick="${x.id}" aria-label="Remove ${esc(x.name)}">Remove</button></th>`)}</tr></thead><tbody>${render(
         Object.keys(fields).filter((k) => list.some((x) => x[k])),
         (k) =>
           `<tr><th scope="row">${fields[k]}</th>${render(list, (x) => `<td>${field(x, k)}</td>`)}</tr>`,
       )}</tbody></table></div>`
     : '<p>Try comparing <button id="example">MLA, GQA and sliding window →</button></p>'
 }`;
  if (list.length < 4) suggest(true);
  if (!list.length)
    $("#example").onclick = () => {
      chosen = ["attention-mla", "attention-gqa", "attention-sliding-window"];
      sync();
    };
}
function updateTray() {
  $("#tray")?.remove();
  if (!chosen.length || !$("#cards")) return;
  main.insertAdjacentHTML(
    "beforeend",
    `<div id="tray" class="row"><a href="#compare">Compare ${chosen.length} / 4 →</a><button id="clear">Clear</button></div>`,
  );
  $("#clear").onclick = () => {
    chosen = [];
    sync();
    $(".search input").focus();
  };
}
function sync() {
  updateTray();
  localStorage.setItem("comparison", JSON.stringify(chosen));
  $("#number").textContent = chosen.length || "";
  if (route === "compare") compare();
  else
    document
      .querySelectorAll("[data-pick]")
      .forEach((b) => (b.outerHTML = pick(find(b.dataset.pick))));
}
document.addEventListener("click", (e) => {
  if (e.target.matches(".skip")) {
    e.preventDefault();
    main.focus();
    return;
  }
  const b = e.target.closest("[data-pick]");
  if (!b) return;
  e.preventDefault();
  const id = b.dataset.pick;
  if (chosen.includes(id)) chosen = chosen.filter((i) => i !== id);
  else if (chosen.length < 4) chosen.push(id);
  sync();
  if (route !== "compare")
    document
      .querySelector('[data-pick="' + id + '"]')
      ?.focus({ preventScroll: true });
  else ($("#example") || $("th button"))?.focus();
});
document.onkeydown = (e) => {
  if (e.key === "Escape" && $("#results")) $("#results").hidden = true;
  if (e.key === "/" && !e.target.matches("input,select")) {
    e.preventDefault();
    if ($(".search input")) $(".search input").focus();
    else {
      window.addEventListener("hashchange", () => $(".search input")?.focus(), {
        once: true,
      });
      location.hash = "catalog";
    }
  }
};
function draw() {
  let [path, query] = location.hash.slice(1).split("?");
  route = path || "home";
  params = new URLSearchParams(query);
  const x = find(route),
    isCatalog = keys.includes(route) || route === "catalog";
  main.className =
    "wrap " + (x?.key || (isCatalog && route !== "catalog" ? route : ""));
  const activePage =
    route === "architectures" || x?.key === "architectures"
      ? "architectures"
      : isCatalog || x
        ? "catalog"
        : route;
  document.querySelectorAll("nav a").forEach((el) => {
    const active = el.hash === "#" + activePage;
    el.classList.toggle("active", active);
    if (active) el.setAttribute("aria-current", "page");
    else el.removeAttribute("aria-current");
  });
  if (x) {
    detail(x);
    continuePath(x);
  } else if (route === "paths") pathPage();
  else if (isCatalog) catalog();
  else if (route === "compare") compare();
  else if (route === "visuals") visuals();
  else home();
  document.title =
    route === "home"
      ? "Transformer, Visualized"
      : $("h1").textContent + " · Transformer, Visualized";
  main.focus({ preventScroll: true });
  scrollTo(0, 0);
}
// Keep each export intact. Prefix route IDs because slugs recur across catalogs.
function entry(raw, key) {
  const slug = raw.slug || raw.id;
  const intuition = raw.tagline || raw.mechanism;
  const adopters = raw.adopters || raw.usedIn;
  const models = (adopters || raw.impl)
    .split(/[,;]/)
    .map((s) => s.trim())
    .filter(Boolean);
  const search = [
    raw.name,
    slug,
    raw.family,
    labels[raw.family],
    intuition,
    adopters,
    raw.impl,
    ...(raw.aliases || []),
    ...(raw.tags || []),
  ]
    .join(" ")
    .toLowerCase();
  return {
    ...raw,
    composition: raw.composition?.length ? raw.composition : null,
    key,
    slug,
    id: key + "-" + slug,
    intuition,
    adopters,
    models,
    search,
    verification:
      raw.verification ?? (raw.verified ? "Verified" : "Unverified"),
  };
}
const files = {
  attention: "attention",
  techniques: "techniques",
  cache: "kv-cache",
  architectures: "architectures",
};
Promise.all(
  keys.map(async (key) => {
    const response = await fetch("./data/" + files[key] + ".json?v=52a4099");
    if (!response.ok) throw new Error("Could not load " + files[key]);
    return (await response.json()).map((raw) => entry(raw, key));
  }),
)
  .then((groups) => {
    items = groups.flat();
    chosen = JSON.parse(localStorage.getItem("comparison") || "[]")
      .filter(find)
      .slice(0, 4);
    $("#number").textContent = chosen.length || "";
    window.onhashchange = draw;
    draw();
  })
  .catch((e) => {
    main.textContent = "Could not open the catalog. Reload to try again.";
    console.error(e);
  });
