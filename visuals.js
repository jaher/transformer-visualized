const labNames = [
  "Transformer block",
  "Attention matrix",
  "RoPE rotation",
  "KV calculator",
  "Timeline",
  "Architecture explorer",
];
const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const svg = (w, h, content, title) =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}">${content}</svg>`;
const blockLinks = [
  "techniques?family=ffn-moe",
  "techniques?family=normalization",
  "attention",
  "techniques?family=embeddings-tokenization",
];
function tower() {
  const diamond = "M-180 0 0 -68 180 0 0 68Z";
  const pos = (x, y) => [90 * (x - y), 34 * (x + y)];
  const tile = (x, y, w, h) =>
    [pos(x, y), pos(x + w, y), pos(x + w, y + h), pos(x, y + h)].join(" ");
  const random = (i) => Math.abs(Math.sin(i * 39.3 + 8) * 439.82) % 1;
  const defs = `<defs>
 <linearGradient id="surface" x2="1" y2=".45"><stop stop-color="#672d29"/><stop offset=".55" stop-color="#311d21"/><stop offset="1" stop-color="#8a4538"/></linearGradient>
 <linearGradient id="edge"><stop stop-color="#ff7557"/><stop offset=".45" stop-color="#622824"/><stop offset=".5" stop-color="#ff9879"/><stop offset=".6" stop-color="#c64f35"/><stop offset="1" stop-color="#4c241f"/></linearGradient>
 <radialGradient id="haze"><stop stop-color="#ff592d" stop-opacity=".2"/><stop offset="1" stop-color="#ff582c" stop-opacity="0"/></radialGradient>
 <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="#d1a695" opacity=".34"/></pattern>
 </defs><ellipse cx="277" cy="246" rx="302" ry="245" fill="url(#haze)"/><path fill="url(#dots)" d="M20 25H578V474H20Z" opacity=".55"/>`;
  const layers = ["Feed-forward", "Normalization", "Attention", "Embeddings"];
  function plate(i) {
    const y = [102, 195, 291, 391][i],
      thin = i === 1;
    const art = [
      () =>
        seq(10, (j) =>
          seq(10, (k) => {
            const [x, z] = pos((j - 4.5) / 5, (k - 4.5) / 5);
            const h = 3 + random(11 * j + k) * 22;
            return `<path d="M${x} ${z}v-${h}" stroke="#ff9c7c" opacity=".68"/><circle cx="${x}" cy="${z - h}" r="2" fill="#ffd9ad"/>`;
          }),
        ),
      () =>
        seq(
          30,
          (j) =>
            `<polygon points="${tile(-0.96 + j * 0.064, -0.96, 0.027, 1.92)}" opacity=".8" fill="#ffad8a"/>`,
        ),
      () =>
        seq(12, (j) =>
          seq(
            12,
            (k) =>
              `<polygon points="${tile(-0.98 + j * 0.163, -0.98 + k * 0.163, 0.145, 0.145)}" fill="#ff8762" opacity="${j === k ? 0.95 : random(j * 12 + k) ** 3 * 0.9 + 0.08}"/>`,
          ),
        ),
      () =>
        seq(8, (j) =>
          seq(
            8,
            (k) =>
              `<polygon points="${tile(-0.97 + j * 0.245, -0.97 + k * 0.245, 0.209, 0.209)}" stroke="#f99573" stroke-width=".7" fill="#ff825c" fill-opacity="${random(j * 8 + k) * 0.55}"/>`,
          ),
        ),
    ][i]();
    return `<a href="#${blockLinks[i]}" aria-label="Explore ${layers[i]}"><g transform="translate(256 ${y})" class="plate">
 <path d="M-180 0 0 68 180 0v${thin ? 5 : 10}L0 ${thin ? 73 : 78} -180 ${thin ? 5 : 10}Z" fill="url(#edge)" stroke="#fa8666"/>
 <path d="${diamond}" stroke="#ffb297" stroke-width="1.3" fill="url(#surface)" fill-opacity=".9"/>
 ${art}
 <path d="M121 -22h45l27 -27h14" stroke="#bb8271" fill="none"/><circle cx="121" cy="-22" r="3" fill="#ffd4ba"/>
 <text x="215" y="-44" fill="#e2c8bd" font-size="14">${layers[i]}</text></g></a>`;
  }
  function threads(i) {
    const y = [102, 195, 291][i],
      h = [93, 96, 100][i];
    return `<g transform="translate(256 ${y})">${seq(39, (j) => {
      const x = (j - 19) * 8,
        z = 64 - Math.abs(x) * 0.378;
      const line =
        i === 2
          ? `M${x} ${z} C${x} ${z + 45},${-x} ${z + h - 45},${-x} ${z + h}`
          : `M${x} ${z}v${h}`;
      return `<path d="${line}" fill="none" stroke="#ff805d" opacity="${0.12 + random(j) * 0.42}"/><path class="signal" style="animation-delay:-${random(j + i) * 4}s" d="${line}" fill="none" stroke="#ffca9b" stroke-width="1.8" stroke-dasharray="3 165"/>`;
    })}</g>`;
  }
  return `<div class="tower"><svg viewBox="0 0 600 500" aria-label="Interactive transformer layers">${defs}${plate(3) + threads(2) + plate(2) + threads(1) + plate(1) + threads(0) + plate(0)}</svg></div>`;
}
function visuals() {
  const i = Math.max(0, labNames.indexOf(params.get("tool")));
  main.innerHTML = `<div class="eyebrow">Interactive tools</div><h1>Visualizations</h1><div class="tags">${render(labNames, (name, j) => `<a class="btn ${j === i ? "active" : ""}" href="#visuals?tool=${encodeURIComponent(name)}">${name}</a>`)}</div><div class="lab"></div>`;
  const lab = $(".lab");
  if (!i) {
    lab.innerHTML = `<div><h2>Inside a transformer</h2><p>Read from the bottom up. Embeddings turn IDs into vectors. Attention exchanges information between tokens. Normalization stabilizes activations, and feed-forward layers update each token independently.</p><p>Select any layer to open its catalog. This simplified view omits skip connections and repeated norms.</p></div>${tower()}`;
    return;
  }
  if (i === 4) return timeline(lab);
  if (i === 5) {
    main.innerHTML = `<div class="eyebrow"><a href="#visuals">Visualizations</a> / <a href="#architectures">Architecture</a></div><h1>Architecture explorer</h1><div class="lab"></div>`;
    return architectureExplorer($(".lab"));
  }
  const controls = [
    [],
    [
      ["Pattern", ["Causal", "Sliding window", "Strided sparse", "Full"]],
      ["Sequence length", 16, 4, 64],
      ["Window / stride", 4, 1, 32],
    ],
    [
      ["Position", 12, 0, 256],
      ["Head width", [64, 128, 256]],
      ["Dimension pair", 4, 0, 31],
    ],
    [
      ["Model width", 4096],
      ["Layers", 32],
      ["Query heads", 32],
      ["KV heads", 8],
      ["Tokens", 8192],
      ["Data type", ["BF16", "FP16", "FP32"]],
      ["Latent width", 512],
      ["Rotary width", 64],
      ["Quantized bits", [4, 8, 2]],
    ],
  ][i];
  lab.innerHTML = `<div><h2>${labNames[i]}</h2><div class="controls">${render(controls, ([name, v, min, max]) => `<label>${name} ${Array.isArray(v) ? `<select>${render(v, (o) => "<option>" + o + "</option>")}</select>` : min ? `<output>${v}</output><input type="range" value="${v}" min="${min}" max="${max}">` : min === 0 ? `<output>${v}</output><input type="range" value="${v}" min="0" max="${max}">` : `<input type="number" min="1" max="10000000" value="${v}">`}</label>`)}</div></div><div id="plot" aria-live="polite"></div>`;
  const inputs = [...lab.querySelectorAll("input,select")];
  if (i === 1 && controls[0][1].includes(params.get("pattern")))
    inputs[0].value = params.get("pattern");
  function update() {
    if (i === 1) {
      const [pattern, length, width] = inputs;
      width.parentElement.hidden = ["Full", "Causal"].includes(pattern.value);
      width.max = length.value;
      width.parentElement.firstChild.textContent =
        pattern.value === "Sliding window" ? "Window size " : "Stride ";
    }
    if (i === 2) inputs[2].max = inputs[1].value / 2 - 1;
    const vals = inputs.map((el) => {
      if (el.type === "range") el.previousElementSibling.value = el.value;
      return Number(el.value) || el.value;
    });
    $("#plot").innerHTML = [null, matrix, rotation, calculator][i](...vals);
  }
  lab.oninput = () => {
    if (i === 1) {
      const query = new URLSearchParams({
        tool: labNames[1],
        pattern: inputs[0].value,
      });
      history.replaceState(null, "", "#visuals?" + query);
    }
    update();
  };
  update();
}
function matrix(pattern, n, w) {
  const cell = 420 / n;
  let count = 0;
  const squares = seq(n, (row) =>
    seq(n, (col) => {
      const d = row - col,
        ok =
          pattern === "Full" ||
          (d >= 0 &&
            (pattern === "Causal" ||
              (pattern === "Sliding window" ? d < w : d % w === 0)));
      if (ok) count++;
      return `<rect x="${col * cell}" y="${row * cell}" width="${cell - 1}" height="${cell - 1}" rx="1" fill="${ok ? "#ff896c" : "#26272e"}"/>`;
    }),
  );
  return (
    svg(420, 420, squares, pattern + " mask") +
    `<p>${count} / ${n * n} allowed pairs (${((100 * count) / (n * n)).toFixed(1)}%). Rows are queries, columns are keys. Highlighted cells can exchange information.</p>`
  );
}
function rotation(t, d, j) {
  const theta = t * 10000 ** ((-2 * j) / d);
  const x = 200 + 150 * Math.cos(theta),
    y = 200 - 150 * Math.sin(theta);
  return (
    svg(
      400,
      400,
      `<circle cx="200" cy="200" r="150" stroke="#777580" fill="none"/><path d="M20 200H380M200 20V380" stroke="#555"/><path d="M200 200H350" stroke="#ab91f7" stroke-width="4"/><path d="M200 200L${x} ${y}" stroke="#ff896c" stroke-width="5"/><circle cx="${x}" cy="${y}" r="9" fill="#ff896c"/>`,
      "Rotated unit vector",
    ) +
    `<p>θ = position × 10000<sup>−2j/d</sup> = ${theta.toFixed(5)} radians. Channels ${2 * j} and ${2 * j + 1} rotate ${(((theta * 180) / Math.PI) % 360).toFixed(2)}° from the purple reference, modulo one turn.</p>`
  );
}
function calculator(d, l, h, g, n, type, r, p, bits) {
  if (
    [d, l, h, g, n, r, p].some(
      (x) => !Number.isInteger(x) || x < 1 || x > 1e7,
    ) ||
    d % h ||
    h % g
  )
    return "<p>Enter positive integers up to 10 million. Heads must divide width, and KV heads must divide query heads.</p>";
  const b = type === "FP32" ? 4 : 2,
    values = [
      2 * d * b,
      ((2 * d * g) / h) * b,
      (r + p) * b,
      (((2 * d * g) / h) * bits) / 8,
    ];
  return (
    render(
      values,
      (v, j) =>
        `<div class="bar">${["MHA", "GQA", "MLA", bits + "-bit GQA"][j]} <strong>${((v * l * n) / 1e9).toLocaleString("en", { maximumSignificantDigits: 5 })} GB</strong><i style="width:${(100 * v) / Math.max(...values)}%"></i></div>`,
    ) +
    `<p>One sequence, decimal GB. Multiply layers × tokens by bytes per position. MHA stores two full widths. GQA stores ${g} pairs of ${d / h} channels. MLA stores latent + rotary width. Excludes scales, paging and workspace.</p>`
  );
}
function timeline(lab) {
  lab.classList.add("timeline");
  lab.innerHTML = `<h2>Timeline</h2><p>Filter by section, then open a year to explore its entries.</p>
 <div class="tags" role="group" aria-label="Filter timeline">${render(["all", ...keys], (k) => `<button data-section="${k}" class="${k}" aria-pressed="${k === "all"}">${sections[k] || "All entries"}</button>`)}</div><div id="years"></div>`;
  function show(key) {
    const list = items.filter((x) => key === "all" || x.key === key);
    const years = unique(list.map((x) => x.year)).sort();
    const rows = years.map((y) => list.filter((x) => x.year === y));
    const peak = Math.max(...rows.map((row) => row.length));
    $("#years").innerHTML =
      `<p aria-live="polite">${list.length} entries · ${years[0]}–${years.at(-1)}</p>` +
      render(rows, (row) => {
        const groups = keys
          .map((k) => row.filter((x) => x.key === k))
          .filter((g) => g.length);
        const bars = render(
          groups,
          (g) =>
            `<i class="${g[0].key}" style="width:${(100 * g.length) / peak}%" title="${sections[g[0].key]} · ${g.length}"></i>`,
        );
        return `<details><summary>${row[0].year}<span class="yearBars" aria-hidden="true">${bars}</span>${row.length}</summary>
 ${render(groups, (g) => `<div class="${g[0].key} yearGroup"><small>${sections[g[0].key]} · ${g.length}</small><div class="tags">${render(g, anchor)}</div></div>`)}</details>`;
      });
  }
  lab.onclick = (e) => {
    const button = e.target.closest("[data-section]");
    if (!button) return;
    lab
      .querySelectorAll("button")
      .forEach((b) => b.setAttribute("aria-pressed", b === button));
    show(button.dataset.section);
  };
  show("all");
}
function toolLink(x) {
  if (x.key === "architectures")
    return `<a class="btn" href="${explorerHref}">Architecture explorer ↗</a>`;
  const mask = {
    "sliding-window": "Sliding window",
    "sparse-transformer": "Strided sparse",
    "decoder-only": "Causal",
    "encoder-only": "Full",
  };
  let index;
  if (["rope", "partial-rope", "yarn", "ntk-scaling"].includes(x.slug))
    index = 2;
  else if (
    [
      "mha",
      "mqa",
      "gqa",
      "mla",
      "kivi",
      "kvquant",
      "scaled-dot-product-mha",
    ].includes(x.slug)
  )
    index = 3;
  else if (mask[x.slug]) index = 1;
  else if (
    [
      "layernorm",
      "ffn",
      "tied-embeddings",
      "residual",
      "parallel-block",
      "pre-post-ln",
    ].includes(x.slug)
  )
    index = 0;
  else return "";
  const query = new URLSearchParams({ tool: labNames[index] });
  if (index === 1) query.set("pattern", mask[x.slug]);
  return `<a class="btn" href="#visuals?${query}">${labNames[index]} ↗</a>`;
}
