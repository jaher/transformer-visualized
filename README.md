# Transformer, Visualized

An interactive, visually rich website for learning how transformer models work —
attention mechanisms, embedding schemes, normalization layers, FFN/MoE
variants, and KV-cache optimizations, presented as a navigable, searchable,
comparable catalog with interactive visualizations.

**GitHub Pages:** [Transformer, Visualized](https://jaher.github.io/transformer-visualized/) · deployment target is the repository root on `main`.

## What it covers

The three Spaces exports contain 244 techniques. A separate architecture catalog adds 12 model variants, for 256 entries in total.

- **120 attention mechanisms** across nine families, including core attention,
  positional methods, sparse and recurrent variants, kernels and hybrid stacks.
- **76 transformer techniques** across eight families, from tokenization
  and embeddings through training and inference.
- **48 KV-cache methods** across five families covering architecture,
  eviction, low-rank methods, quantization and systems.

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
  format. The test asserts 120, 76 and 48 techniques plus 12 architectures and checks all
  family totals. See [the schema](data/SCHEMA.md) for the field mappings.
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

## Architecture explorer

[Compare the four data flows](https://jaher.github.io/transformer-visualized/#visuals?tool=Architecture%20explorer).
The [Architecture section](https://jaher.github.io/transformer-visualized/#architectures)
features decoder-only first. Change the source length, decoded token count
and loop passes to compare which positions attend to one another.

For a source of S tokens and a processed target prefix of T tokens, the
examples count persistent KV pairs per KV head for one layer.

- Decoder-only stores S + T pairs.
- Encoder-only uses temporary projections with no persistent decode cache.
- Encoder–decoder retains S cross-attention pairs and T self-attention pairs.
- The causal looped example retains K × (S + T) pairs for K separate passes.
  This assumes per-pass caching. Weight sharing alone does not imply KV sharing.
