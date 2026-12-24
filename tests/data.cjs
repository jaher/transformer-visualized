const assert = require("node:assert/strict");
const catalogs = [
  [
    "architectures",
    12,
    {
      "causal-lm": 1,
      bidirectional: 1,
      seq2seq: 1,
      "hybrid-mask": 2,
      looped: 2,
      "adaptive-depth": 2,
      hybrid: 1,
      "cross-modal": 1,
      generative: 1,
    },
    ["slug", "formula", "mechanism", "tradeoff", "usedIn", "prominence"],
  ],
  [
    "attention",
    120,
    {
      core: 16,
      positional: 13,
      sparse: 18,
      linear: 19,
      compact: 19,
      hardware: 12,
      hybrid: 12,
      domain: 8,
      depth: 3,
    },
    [
      "id",
      "formula",
      "complexity",
      "stateNote",
      "adopters",
      "tradeoff",
      "kernelNote",
      "tagline",
    ],
  ],
  [
    "techniques",
    76,
    {
      positional: 13,
      normalization: 11,
      "ffn-moe": 10,
      training: 10,
      "residual-depth": 9,
      "embeddings-tokenization": 9,
      inference: 8,
      activations: 6,
    },
    ["slug", "formula", "mechanism", "tradeoff", "usedIn"],
  ],
  [
    "kv-cache",
    48,
    {
      architecture: 8,
      eviction: 11,
      lowrank: 5,
      quantization: 12,
      systems: 12,
    },
    ["slug", "mechanism", "shrinks", "claim", "risk", "impl"],
  ],
];
for (const [key, total, families, fields] of catalogs) {
  const rows = require("../data/" + key + ".json");
  assert.equal(rows.length, total, key);
  assert.equal(
    new Set(rows.map((r) => r.slug || r.id)).size,
    total,
    key + " route IDs",
  );
  const counts = {};
  for (const r of rows) {
    counts[r.family] = (counts[r.family] || 0) + 1;
    for (const f of ["name", "sourceLabel", "sourceUrl", ...fields])
      assert(r[f]?.trim(), key + " " + r.id + " " + f);
    assert(["http:", "https:"].includes(new URL(r.sourceUrl).protocol));
    assert(Number.isInteger(r.year));
  }
  assert.deepEqual(counts, families);
  console.log(key, total, Object.keys(counts).length + " families");
}
const architectureRows = require("../data/architectures.json");
assert.equal(architectureRows[0].slug, "decoder-only");
assert.deepEqual(
  architectureRows.filter((x) => x.prominence === "primary").map((x) => x.slug),
  ["decoder-only"],
);
const sizes = catalogs.map(
  ([file]) => require("../data/" + file + ".json").length,
);
assert.equal(
  sizes.slice(1).reduce((a, b) => a + b),
  244,
);
assert.equal(
  sizes.reduce((a, b) => a + b),
  256,
);
console.log("244 techniques + 12 architectures = 256 entries");
