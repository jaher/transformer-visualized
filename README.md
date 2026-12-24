# Transformer, Visualized

An interactive, visually rich website for learning how transformer models work —
every attention mechanism, embedding scheme, normalization layer, FFN/MoE
variant, and KV-cache optimization, presented as a navigable, searchable,
comparable catalog with interactive visualizations.

**Live site:** GitHub Pages (enabled from `main`).

## Planned coverage

- **Attention mechanisms** (3 seed entries): scaled dot-product, MHA/MQA/GQA/MLA,
  sliding-window, sparse (Longformer, BigBird, NSA, MoBA), linear attention
  (Performer, Linformer, RWKV, RetNet, Mamba/SSM hybrids), FlashAttention
  1/2/3, PagedAttention, cross-attention, relative-position variants, and more —
  grouped into families with formula, complexity, KV-state size, adopters,
  tradeoffs, and kernel notes.
- **Transformer techniques** (1 seed entry): positional embeddings (sinusoidal, learned,
  RoPE, ALiBi, NoPE, xPos…), normalization (LayerNorm, RMSNorm, QK-norm,
  DeepNorm…), FFN/MoE (SwiGLU, GEGLU, top-k routing, shared experts…),
  activations, residual variants, embeddings/tokenization, training techniques,
  inference techniques.
- **KV-cache optimizations** (1 seed entry): compression, quantization, eviction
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

Static site, no backend. Plain HTML/CSS/JS (or a tiny build step if justified),
data as JSON under `data/`, deployable on GitHub Pages from `main`.
Every entry: name, family, year, formula, complexity, one-line intuition,
detailed explanation, tradeoffs, adopters, paper/source link.

See [SPEC.md](SPEC.md) for the full build specification.
