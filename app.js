const $ = (s) => document.querySelector(s),
  main = $("main");
const sections = {
  attention: "Attention mechanisms",
  techniques: "Transformer techniques",
  cache: "KV-cache optimizations",
};

const keys = Object.keys(sections);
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
const anchor = (x) => `<a class="link" href="#${x.id}">${x.name}</a>`;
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
          `<a href="#${x.id}" ${add ? 'data-pick="' + x.id + '"' : ""}>${x.name}<small>${x.family}</small></a>`,
      ) || "<p>No matches found</p>";
    if (!add)
      box.innerHTML += `<a href="#catalog?q=${encodeURIComponent(input.value)}">See all results →</a>`;
    box.hidden = false;
  }
  input.oninput = input.onfocus = show;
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
      "Token embeddings",
      "Sinusoidal encoding",
      "Scaled dot-product attention",
      "Multi-head attention (MHA)",
      "Sequential blocks",
      "LayerNorm",
      "ReLU FFN",
      "Adam",
    ],
  ],
  [
    "Inference engineer",
    "Reduce cache traffic, reuse work and decode more tokens per step.",
    [
      "KV caching",
      "Grouped-query attention (GQA)",
      "PagedAttention",
      "RadixAttention",
      "KIVI",
      "Speculative decoding",
    ],
  ],
  [
    "Architecture nerd",
    "Explore alternative patterns, sparse experts and recurrent hybrids.",
    [
      "Sliding window attention",
      "Multi-head latent attention (MLA)",
      "Native sparse attention (NSA)",
      "Top-k MoE",
      "Shared experts",
      "Mamba selective scan",
      "Mamba–attention hybrid",
    ],
  ],
];
function lessons(i) {
  return paths[i][2].map((name) => items.find((x) => x.name === name));
}
function pathPage() {
  const i = Number(params.get("path") || 0);
  if (!Number.isInteger(i) || !paths[i]) return home();
  main.innerHTML = `<div class="eyebrow">Learning paths</div><h1>${paths[i][0]}</h1><div class="tags">${render(paths, (p, j) => `<a class="btn ${i === j ? "active" : ""}" href="#paths?path=${j}">${p[0]}</a>`)}</div><p class="lead">${paths[i][1]}</p>${render(lessons(i), (x, j) => `<a class="lesson row ${x.key}" href="#${x.id}?path=${i}"><small>0${j + 1}</small><div><h3>${x.name}</h3><p>${x.intuition}</p></div>→</a>`)}`;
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
  main.innerHTML = `<section class="hero"><div class="intro">
 <div class="eyebrow">Interactive field guide</div>
 <h1>Transformer,<br><em>Visualized.</em></h1>
 <p>Explore the building blocks of modern language models through interactive diagrams and ${items.length} techniques.</p>
 <div class="lookup">${search("Search techniques and models…")}<div id="results" hidden></div></div>
 <div class="popular">Try ${render(["FlashAttention", "RoPE", "GQA", "MLA"], (q) => `<a href="#${items.find((x) => x.name === q || x.name.includes("(" + q + ")")).id}">${q}</a>`)}</div>
 </div>${tower()}</section>${collections()}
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
  return `<section class="collections"><div class="row heading"><h2>Explore the catalog</h2><a href="#catalog">View all ${items.length} →</a></div><div class="grid">${render(keys, (k, i) => `<a class="panel ${k}" href="#${k}"><div class="row">${badge(i)}<span>↗</span></div><h3>${sections[k]}</h3><p>${descriptions[i]}</p><small>${items.filter((x) => x.key === k).length} entries · ${unique(items.filter((x) => x.key === k).map((x) => x.family)).length} families</small></a>`)}</div></section>`;
}
function catalog() {
  const data = items.filter((x) => route === "catalog" || x.key === route);
  function select(id, title, values) {
    return `<select aria-label="${title}" id="${id}"><option value="">${title}</option>${render(values, (v) => `<option ${params.get(id) === String(v) ? "selected" : ""}>${v}</option>`)}</select>`;
  }
  const families = unique(data.map((x) => x.family));
  main.innerHTML = `<div class="eyebrow"><a href="#home">Home</a> / <a href="#catalog">Catalog</a></div>
 <h1>${sections[route] || "All techniques"}</h1>
 <div class="filters">${search("Search this catalog…", params.get("q") || "")}
 ${select("family", "All families", families)}${select(
   "year",
   "All years",
   unique(data.map((x) => x.year))
     .sort()
     .reverse(),
 )}
 ${select("model", "All adopters", unique(data.flatMap((x) => x.adopters)).sort())}${select("sort", "Default order", ["Newest", "Oldest", "A–Z"])}
 <a href="#${route}">Reset</a></div><p id="total" aria-live="polite"></p>
 <div class="layout"><aside><a href="#catalog">All techniques</a>${render(keys, (k) => `<a class="${k} link" href="#${k}">${sections[k]}</a>`)}</aside><div id="cards"></div></div>`;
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
        (!model || x.adopters.includes(model)),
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
        unique(list.map((x) => x.family)),
        (f) =>
          `<h2>${f}</h2><div class="grid two">${render(
            list.filter((x) => x.family === f),
            card,
          )}</div>`,
      ) || "<h2>No matches</h2><p>Try fewer filters or a shorter search.</p>";
  }
  $(".filters").oninput = update;
  update();
}
function pick(x) {
  const active = chosen.includes(x.id);
  return `<button data-pick="${x.id}" aria-pressed="${active}" ${!active && chosen.length === 4 ? "disabled" : ""}>${active ? "✓ Added" : chosen.length === 4 ? "Compare full" : "+ Compare"}</button>`;
}
function card(x) {
  return `<article class="panel ${x.key}"><small>${x.year} · ${x.adopters.join(", ")}</small><h3><a href="#${x.id}">${x.name}</a></h3><p>${x.intuition}</p>${pick(x)}</article>`;
}
const fields = {
  intuition: "Intuition",
  formula: "Formula",
  complexity: "Time & memory",
  state: "KV state / token",
  tradeoff: "Tradeoff",
  adopters: "Adopters & implementations",
  notes: "Implementation",
  source: "Source",
};
function field(x, k) {
  if (k === "source")
    return `<a class="link" href="${x.source}" target="_blank" rel="noopener">Read source ↗</a>`;
  if (k === "formula") {
    const tokens = x.formula
      .split(/(\^\(d\/\(d−2\)\)|\^\([^)]+\)|\^α|[=+−·⊙≈∪])/)
      .filter(Boolean);
    const math = [];
    for (const token of tokens) {
      if (token.startsWith("^"))
        math.push(
          `<msup>${math.pop()}<mtext>${esc(token.slice(1))}</mtext></msup>`,
        );
      else if (/^[=+−·⊙≈∪]$/.test(token)) math.push(`<mo>${token}</mo>`);
      else math.push(`<mtext>${esc(token)}</mtext>`);
    }
    return `<math display="block"><mrow>${math.join("")}</mrow></math>`;
  }
  return k === "adopters" ? x.adopters.join(", ") : x[k];
}
function detail(x) {
  const group = items.filter((i) => i.key === x.key && i.family === x.family),
    index = group.indexOf(x);
  const related = unique([
    ...items.filter(
      (i) => i.key !== x.key && i.adopters.some((a) => x.adopters.includes(a)),
    ),
    ...group.filter((i) => i !== x),
  ]).slice(0, 3);
  main.innerHTML = `<div class="eyebrow"><a href="#${x.key}">${sections[x.key]}</a> / <a href="#${x.key}?family=${encodeURIComponent(x.family)}">${x.family}</a> / ${x.year}</div>
 <h1>${x.name}</h1><p class="lead">${x.intuition}</p>${pick(x)}
 ${x.explanation ? `<p class="example">${x.explanation}</p>` : ""}<div class="detail">${render(Object.keys(fields).slice(1), (k) => `<section class="${k}"><h3>${fields[k]}</h3>${field(x, k)}</section>`)}</div>
 <details><summary>Notation and assumptions</summary><p>n tokens, d model width, h heads, g KV groups, dₖ head width, w window or visited keys, r rank, B block size, b bytes per element, L layers. Costs describe the main operation. KV counts are elements per layer per token unless marked otherwise. Dense scores assume explicit storage. Adopters include reference implementations.</p></details>
 <h2>Related techniques</h2><div class="tags">${render(related, anchor)}</div>
 <div class="row heading">${index ? "<span>← " + anchor(group[index - 1]) + "</span>" : "<span></span>"}${index < group.length - 1 ? "<span>" + anchor(group[index + 1]) + " →</span>" : ""}</div>`;
}
function compare() {
  const list = chosen.map(find);
  main.innerHTML = `<div class="eyebrow">Side by side · ${list.length} / 4</div><h1>Compare techniques</h1>
 ${list.length < 4 ? `<div class="lookup">${search("Find a technique to add…")}<div id="results" hidden></div></div>` : ""}
 ${list.length ? `<div class="scroll" tabindex="0"><table><thead><tr><th>Technique</th>${render(list, (x) => `<th class="${x.key}">${anchor(x)} · ${x.year}<br><button data-pick="${x.id}">Remove</button></th>`)}</tr></thead><tbody>${render(Object.keys(fields), (k) => `<tr><th>${fields[k]}</th>${render(list, (x) => `<td>${field(x, k)}</td>`)}</tr>`)}</tbody></table></div>` : '<p>Try comparing <button id="example">MLA, GQA and sliding window →</button></p>'}`;
  if (list.length < 4) suggest(true);
  if (!list.length)
    $("#example").onclick = () => {
      chosen = items
        .filter((x) => /\(MLA\)|\(GQA\)|^Sliding window/.test(x.name))
        .map((x) => x.id);
      sync();
    };
}
function sync() {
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
    document.querySelector('[data-pick="' + id + '"]')?.focus();
});
document.onkeydown = (e) => {
  if (e.key === "Escape" && $("#results")) $("#results").hidden = true;
  if (e.key === "/" && !e.target.matches("input,select")) {
    e.preventDefault();
    if ($(".search input")) $(".search input").focus();
    else location.hash = "catalog";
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
  document
    .querySelectorAll("nav a")
    .forEach((el) =>
      el.classList.toggle(
        "active",
        el.hash === "#" + (isCatalog || x ? "catalog" : route),
      ),
    );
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
Promise.all(
  keys.map(async (key) =>
    (await (await fetch("./data/" + key + ".json")).json()).map((x) => ({
      ...x,
      key,
      search: [x.name, x.family, x.intuition, ...x.adopters]
        .join(" ")
        .toLowerCase(),
    })),
  ),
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
