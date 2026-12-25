# The decoder behind the scene

The browser evaluates three blocks using an 8,304-parameter checkpoint. The weights, token lists and evaluation counts live in [weights.mjs](../weights.mjs). There is no model fetch or remote inference. This is a tiny demonstration of next-word prediction. The sentences and vocabulary are deliberately narrow, so text can repeat, especially in long loops. It has no learned stop symbol.

## Reproduce the checkpoint

From the repository root run the following commands. Training uses one CPU process and no network. The reference environment used Python 3.11 and NumPy 1.24.2 on Linux arm64. Last digits can vary between math libraries.

```sh
python3 model/train.py
node tests/checkpoint.mjs
npm run build
```

The script checks one high-magnitude derivative in each of 23 parameter arrays by centered finite differences. It writes the rounded matrices and an independent [NumPy fixture](../tests/numpy.json) for five positions. The test compares that fixture to the JavaScript decoder and reruns every scored prefix in both splits with both checkpoints. The browser uses float32 for its default KV cache. Python computes in float64. Their scores agree within a tolerance of 0.000001.

## What was learned

[Training](train.txt) and [held-out](heldout.txt) contain 76 and 8 distinct hand-written English sentences. Each line is one sequence, with no padding loss, stop marker or transitions between lines. The first position receives the first word, the second receives the second word, and so on. At every position except the last the model predicts the next word in the same line. The 20th input word, “intelligence”, can condition predictions but is absent from the 19-way output vocabulary. The loss ignores it as a target. Unknown spellings use a deterministic embedding outside this table. Recognized words ignore case.

Each residual stream has 16 values. The three blocks have four width-four query, key and value heads, causal attention with RoPE, two pre-RMSNorms with fixed unit scales, and a 32-channel SwiGLU. There is one more RMSNorm before the output. No layer has a bias. The table counts trainable scalars.

| Part | Shape or calculation | Parameters |
|---|---|---:|
| Word embeddings | 20 × 16 | 320 |
| Q, K, V and attention output | 3 × 4 × 16 × 16 | 3,072 |
| Gate, up and down | 3 × 3 × 16 × 32 | 4,608 |
| Unembedding | 19 × 16 | 304 |
| Total | | 8,304 |

The initial model uses the same deterministic random matrices in Python and JavaScript. Training runs 360 AdamW steps with a batch of 24 sentences, a cosine learning rate from 0.005 to 0.001, weight decay of 0.01, and 6% uniform label smoothing. The optimizer uses the training split only. The scores below use the unmodified checkpoints, temperature 1 and hard targets. Loss is the mean negative natural log probability of the correct next word. Each prediction sees the correct preceding words, including the earlier positions in the held-out sentences.

| Split | Targets | Initial loss | Trained loss | Initial top choice correct | Trained top choice correct |
|---|---:|---:|---:|---:|---:|
| Training | 502 | 3.434 | 0.413 | 14 | 412 |
| Held out | 53 | 3.414 | 1.174 | 0 | 31 |

The small evaluation set shares words and phrases with training. It measures this exercise only. The opening prompt is a prefix in the training set. Its output is drawn from the resulting probabilities, so consecutive runs can differ.

## Change the experiment

**Initial** returns to the seeded initialization. **Trained** applies the optimized matrices to the same computation. GQA and MQA take the first two or first key and value projections, respectively. The alternate positional schemes, masking and normalization rules reuse the same weights. Extra parameters for the encoder, cross-attention, latent KV projections, expert routing and the three additional experts start at their deterministic initial values. These alternate architectures have no separate training run. The weights are separate from the 256 reference entries, which retain their original text.

The Training district supports additional output-only updates. They stay in memory separately for each checkpoint and appear in the comparison for the current prompt. Reset restores the selected output projection. Reload clears all local steps.
