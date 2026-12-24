# Build Specification — Transformer, Visualized

You are Codex, building this site end to end in this repo. Commit and push as
each piece finishes. Verify the site renders (serve locally, check pages load,
no console errors, data counts match) before calling anything done.

## Goal

A visually stunning, easy-to-navigate learning website covering ALL transformer
techniques: attention mechanisms, embeddings, KV-cache optimizations, and
everything around them. A reader should be able to go from "what is attention?"
to comparing MLA vs GQA vs sliding-window with formulas and adopters, in a few
clicks, and enjoy looking at it.

## Content catalog (comprehensive — aim for these counts or more)

1. **Attention mechanisms (~120, ~9 families)**
   Families e.g.: dense/full, KV-sharing (MQA/GQA/MLA/CLA), sparse/local
   (sliding window, Longformer, BigBird, dilated, NSA, MoBA, Infini-attention),
   linear/recurrent (Performer, Linformer, Nyströmformer, RWKV, RetNet,
   GLA, DeltaNet, Mamba-1/2 hybrids), IO-aware kernels (FlashAttention 1/2/3,
   FlashDecoding, PagedAttention, FlashInfer), position-aware variants,
   cross-attention & encoder-decoder, multimodal attention, exotic
   (differential attention, gated attention, sink tokens, softmax variants).
   Each: formula, time/memory complexity, KV-state per token, adopters
   (which real models use it), tradeoffs, kernel/implementation notes, source.
2. **Transformer techniques (~76, 8 families)**
   - Positional embeddings (13+): sinusoidal, learned absolute, RoPE (+YaRN,
     NTK scaling), ALiBi, NoPE, xPos, FIRE, T5 relative bias, Shaw relative…
   - Normalization (11+): LayerNorm, RMSNorm, pre/post-norm, QK-norm,
     DeepNorm, DyT, Peri-LN…
   - FFN / MoE (10+): ReLU/GELU/SwiGLU/GEGLU FFN, MoE top-k, shared experts,
     fine-grained experts, expert-choice, auxiliary-loss-free balancing…
   - Activations (6+), Residual (9+: parallel blocks, DeepNorm, LayerScale…),
     Embeddings & tokenization (9+: BPE, Unigram, tied embeddings, μP…),
     Training (10+: AdamW, Muon, WSD schedule, z-loss, QK-clip…),
     Inference (8+: speculative decoding, Medusa, EAGLE, chunked prefill,
     continuous batching, prefix caching…).
3. **KV-cache optimizations (~48)**
   Compression (KIVI, KVQuant, GEAR…), eviction (H2O, SnapKV, StreamingLLM,
   PyramidKV…), token merging, layer/head sharing (CLA, YOCO), paging &
   memory management (PagedAttention, vAttention), prefix/radix caching
   (SGLang RadixAttention), offloading (FlexGen, LMCache), MLA latent cache,
   cross-layer attention, retrieval-based (Quest, SparQ), and more.
   Each: what it saves (memory/compute/latency), quality impact, adopters, source.

Data lives in `data/*.json`, one file per section, schema documented in
`data/SCHEMA.md`. Every entry needs a real source/paper link — no invented
citations. Counts shown on the site must match the data files.

## Site structure

- **Home**: hero with animated transformer block diagram; section cards with
  live counts; learning paths; search front and center.
- **Catalog pages** per section: family-grouped cards, search + filters
  (family, year, adopters), sort.
- **Detail view** per technique (deep-linkable): intuition first, then formula
  (rendered math), complexity, tradeoffs, adopters, related techniques,
  prev/next within family.
- **Compare**: pick up to 4 techniques, side-by-side table.
- **Visualizations** (interactive, canvas/SVG):
  - Attention mask/matrix explorer (causal, sliding window, sparse patterns;
    adjustable sequence length/window).
  - RoPE rotation visual (position → rotation angle per dimension pair).
  - KV-cache calculator (model dims, layers, heads, seq len, dtype →
    GB, compare MHA vs GQA vs MLA vs quantized).
  - Transformer block explorer: clickable block diagram; clicking attention /
    norm / FFN / embedding filters the catalog to that component.
  - Timeline of techniques by year.
- **Learning paths**: Beginner (embeddings → attention → block → training),
  Inference engineer (KV cache → paging → speculative), Architecture nerd
  (attention zoo → MoE → hybrids). Each step links into detail views.

## Design

- Dark editorial aesthetic, one accent color per section, beautiful serif/
  sans pairing, generous whitespace, subtle motion (respect
  prefers-reduced-motion), fully responsive (phone-first check), keyboard
  navigable, accessible contrast.
- No heavy framework requirement: static HTML/CSS/JS is fine; a small build
  step only if it clearly pays off. Must deploy on GitHub Pages from `main`
  (relative paths, no server rewrites — use hash routing or per-page files).

## Process

1. Scaffold + data schema + seed data (all three sections).
2. Catalog + detail + search/filter/compare.
3. Visualizations.
4. Learning paths + polish + responsive/accessibility pass.
5. Enable GitHub Pages, verify live URL renders, update README with it.
Commit + push after each step with a descriptive message. Keep counts in
README honest as data grows.
