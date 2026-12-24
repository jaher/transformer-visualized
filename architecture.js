// Each example links back to a record in the architecture export.
const explorerHref = "#visuals?tool=Architecture%20explorer";
const layouts = [
  [
    "decoder-only",
    "Decoder-only",
    "Causal",
    "Each position reads itself and earlier tokens in a single stream.",
  ],
  [
    "encoder-only",
    "Encoder-only",
    "Bidirectional",
    "Every input reads every input. The encoder has no autoregressive output stream.",
  ],
  [
    "encoder-decoder",
    "Encoder–decoder",
    "Full + cross + causal",
    "Source tokens read one another. Each target reads all sources and its own prefix.",
  ],
  [
    "looped-recurrent-depth",
    "Looped",
    "Causal on each pass",
    "A shared block refines hidden states repeatedly. Here each pass uses the same causal mask.",
  ],
];
const palette = {
  causal: "#ff906e",
  full: "#b89cff",
  cross: "#63d6bc",
  blocked: "#313239",
};
function stackFlow(kind, n, t, k) {
  const both = kind === "encoder-decoder",
    encoder = kind === "encoder-only",
    repeat = kind === "looped-recurrent-depth";
  const box = (x, y, w, text, color) =>
    `<rect x="${x}" y="${y}" rx="6" width="${w}" height="27" stroke="${color}" fill="${color}" fill-opacity=".12"/><text x="${x + w / 2}" y="${y + 18}" fill="${color}">${text}</text>`;
  const arrow = (d, color = "#9295a2") =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="1.4" marker-end="url(#arrow-${kind})"/>`;
  const label = (x, y, text) =>
    `<text x="${x}" y="${y}" fill="#e3e3e6">${text}</text>`;
  const defs = `<defs><marker id="arrow-${kind}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#cacbd4"/></marker></defs>`;
  const diagram = both
    ? label(48, 14, n + " source") +
      label(170, 14, t + " target") +
      arrow("M48 21V35") +
      arrow("M170 21V35") +
      box(4, 38, 88, "Encoder", palette.full) +
      box(126, 38, 88, "Self-attn", palette.causal) +
      arrow("M48 65V94H117", palette.cross) +
      arrow("M170 65V78") +
      box(120, 81, 100, "Cross-attn", palette.cross) +
      arrow("M170 108V124") +
      label(170, 140, "Next token") +
      label(48, 86, "Keys + values")
    : label(
        110,
        14,
        encoder ? n + " inputs" : n + " prompt + " + t + " decoded",
      ) +
      arrow("M110 21V51") +
      box(
        45,
        54,
        130,
        repeat ? "Shared block" : encoder ? "Encoder" : "Decoder",
        encoder ? palette.full : palette.causal,
      ) +
      (repeat && k > 1
        ? arrow("M175 68H202V34H152V51", "#eebf71") + label(180, 27, "×" + k)
        : "") +
      arrow("M110 81V122") +
      label(110, 140, encoder ? "Token representations" : "Next token");
  return svg(
    220,
    148,
    defs + `<g text-anchor="middle" font-size="12">${diagram}</g>`,
    both
      ? "Encoder keys and values feed decoder cross-attention"
      : encoder
        ? "Encode all input positions together"
        : repeat
          ? "Reuse the decoder block " + k + " times before prediction"
          : "Decode the prompt and target prefix to predict the next token",
  );
}
function stackMask(kind, n, t) {
  const both = kind === "encoder-decoder",
    encoder = kind === "encoder-only";
  const size = encoder ? n : n + t;
  // For seq2seq, join the two streams to show all three attention operations.
  const cells = seq(size, (i) =>
    seq(size, (j) => {
      const mode = encoder
        ? "full"
        : both && i < n
          ? j < n
            ? "full"
            : "blocked"
          : both && j < n
            ? "cross"
            : j <= i
              ? "causal"
              : "blocked";
      return `<rect data-mode="${mode}" x="${j * 10}" y="${i * 10}" width="8.6" height="8.6" rx="1" fill="${palette[mode]}"/>`;
    }),
  );
  return svg(
    size * 10,
    size * 10,
    cells,
    encoder
      ? "Full input mask"
      : both
        ? "Source first, then target. Full encoder, cross-attention and causal decoder."
        : "Causal lower triangle",
  );
}
function cacheExample(kind, n, t, k) {
  const total = n + t;
  switch (kind) {
    case "encoder-only":
      return [
        0,
        "No persistent decode cache. Keys and values are temporary during encoding.",
      ];
    case "encoder-decoder":
      return [
        total,
        `${n} fixed cross-attention pairs from the source and ${t} growing self-attention pairs from the target.`,
      ];
    case "looped-recurrent-depth":
      return [
        k * total,
        `${k} passes × ${total} positions. Weights are shared, but hidden states and cached projections can differ by pass.`,
      ];
    default:
      return [
        total,
        `${n} prompt + ${t} decoded positions. Each new processed token adds one pair.`,
      ];
  }
}
function architectureExplorer(lab) {
  lab.classList.add("architectureLab", "architectures");
  const controls = [
    ["Source / prompt", 6, 12],
    ["Decoded tokens", 4, 10],
    ["Loop passes", 3, 8],
  ];
  lab.innerHTML = `
 <p>Follow the arrows from input to output. Adjust the sequence lengths to see which tokens can interact and what stays in memory.</p>
 <div class="stackControls">${render(controls, ([name, v, max], i) => `<div><label for="stack${i}">${name}</label><output for="stack${i}">${v}</output><input id="stack${i}" type="range" min="1" max="${max}" value="${v}"></div>`)}</div>
 <div class="tags maskKey">${render(["Causal", "Full", "Cross", "Blocked"], (label) => `<span><i style="background:${palette[label.toLowerCase()]}"></i>${label}</span>`)}<span>Rows are queries, columns are keys. Source tokens come first.</span></div>
 <label class="stackChoice">Architecture <select>${render(layouts, ([kind, name]) => `<option value="${kind}">${name}</option>`)}</select></label>
 <div class="stackGrid"></div>
 <p class="assumption"><strong>Counting KV pairs</strong> · One key and one value per stored position, per KV head, for one layer at each effective depth. The encoder–decoder example includes cross-attention projections. The looped example caches each pass separately. Other designs may recompute or share state.</p>
 <div class="tags"><a class="link" href="#visuals?tool=KV%20calculator">Calculate cache size →</a><a href="#architectures">All architectures ↗</a></div>`;
  function update() {
    const [n, t, k] = [...lab.querySelectorAll("input")].map((el) => {
      el.previousElementSibling.value = el.value;
      return Number(el.value);
    });
    lab.querySelector(".stackGrid").innerHTML = render(
      layouts,
      ([kind, name, mask, description]) => {
        const record = find("architectures-" + kind);
        const [pairs, note] = cacheExample(kind, n, t, k);
        return `<section class="panel stack" data-selected="${kind === lab.querySelector("select").value}" data-kind="${kind}"><small>${record.prominence === "primary" ? "Featured" : mask}</small>
 <h3><a href="#${record.id}">${name} ↗</a></h3>
 <div class="stackDiagram">${stackFlow(kind, n, t, k)}</div>
 <div class="stackMask">${stackMask(kind, n, t)}</div>
 <div class="maskText"><strong>${mask}</strong><p>${description}</p></div>
 <div class="stackMemory"><b>${pairs}</b> KV pair${pairs === 1 ? "" : "s"}<p>${note}</p></div></section>`;
      },
    );
  }
  lab.oninput = update;
  update();
}
