# Transformer, Visualized

An interactive, visually rich website for learning how transformer models work —
attention mechanisms, embedding schemes, normalization layers, FFN/MoE
variants, and KV-cache optimizations, presented as a navigable, searchable,
comparable catalog with interactive visualizations.

**GitHub Pages:** [Transformer, Visualized](https://jaher.github.io/transformer-visualized/) · deployment target is the repository root on `main`.

## What it covers

- **Attention mechanisms** (125): scaled dot-product, MHA/MQA/GQA/MLA,
  sliding-window, sparse (Longformer, BigBird, NSA, MoBA), linear attention
  (Performer, Linformer, RWKV, RetNet, Mamba/SSM hybrids), FlashAttention
  1/2/3, PagedAttention, cross-attention, relative-position variants, and more —
  grouped into families with formula, complexity, KV-state size, adopters,
  tradeoffs, and kernel notes.
- **Transformer techniques** (78): positional embeddings (sinusoidal, learned,
  RoPE, ALiBi, NoPE, xPos…), normalization (LayerNorm, RMSNorm, QK-norm,
  DeepNorm…), FFN/MoE (SwiGLU, GEGLU, top-k routing, shared experts…),
  activations, residual variants, embeddings/tokenization, training techniques,
  inference techniques.
- **KV-cache optimizations** (52): compression, quantization, eviction
  (H2O, SnapKV, StreamingLLM), token merging, layer/head sharing, paging,
  prefix caching, offloading, speculative-decoding interactions, and more.

## Design goals

- **Very aesthetic**: dark, editorial, generous whitespace, beautiful
  typography, smooth motion, color-coded families.
- **Easy to navigate**: global search, family filters, sidebar taxonomy,
  breadcrumbs, deep links per technique.
- **Learning-oriented**: guided learning paths (beginner → advanced),
  "start here" tour, prerequisites/related links, compare up to 4 techniques
  side by side, interactive visualizations (attention matrix/mask explorer,
  RoPE rotation visual, KV-cache growth calculator, block-diagram explorer
  where clicking a block filters techniques).

## Tech

Static site with no backend or build step. Plain HTML, CSS and JavaScript,
data as JSON under `data/`, deployable on GitHub Pages from `main`.
Every entry: name, family, year, formula, complexity, one-line intuition,
detailed explanation, tradeoffs, adopters, paper/source link.

See [SPEC.md](SPEC.md) for the full build specification.

## Run locally

Serve the repository root with `python3 -m http.server 8080` and open
[the local site](http://localhost:8080/). Opening index.html directly can block
JSON loading. Routes use URL fragments, so detail links work on GitHub Pages
without redirects. Fonts are bundled locally. Comparison selections use local
storage.

## Verify

- Run `node tests/data.cjs` for counts, unique IDs, required fields and URL
  format. The 255 entries reference 164 distinct source links. Counts include
  named variants and implementation techniques. See [the schema](data/SCHEMA.md)
  for cost assumptions and notation.
- With the local server running, install the test-only dependency using
  `npm install --no-save --package-lock=false playwright-core` and run
  `node tests/browser.cjs`. Set `CHROMIUM` to the browser executable if it
  differs from `/usr/bin/chromium`. The test covers navigation, queries,
  filters, comparison, interactive tools, learning paths, responsive layouts
  and browser errors.
- After publishing, run
  `node tests/browser.cjs https://jaher.github.io/transformer-visualized/`
  to check the deployed version. A successful HTTP status alone can also
  indicate a rendered README.
