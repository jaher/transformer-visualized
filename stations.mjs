export const districts = [
  "Architecture",
  "Embedding",
  "Position",
  "Normalization",
  "Attention",
  "KV cache",
  "Residual",
  "Feed-forward",
  "Output",
  "Training",
  "Quantization",
];
function district(key, x) {
  if (key === "architectures") return 0;
  if (key === "cache") return 5;
  if (x.family === "positional") return 2;
  if (key === "attention") return 4;
  if (["fp8", "gptq", "awq"].includes(x.slug)) return 10;
  return {
    "embeddings-tokenization": 1,
    normalization: 3,
    "residual-depth": 6,
    activations: 7,
    "ffn-moe": 7,
    inference: 8,
    training: 9,
  }[x.family];
}
// Each district has a rack anchored at its corresponding physical component.
// Three repeated banks distribute the larger collections across the layers.
const racks = [
  [-12.68, -2.5, 4.13, 6],
  [-12.68, -1.45, 4.13, 5],
  [-11.42, 3.43, -4.04, 7],
  [-9.57, 3.26, 3.95, 4, 3],
  [-8, 3.74, -4.04, 6, 3],
  [-8, -3.68, 4.42, 8, 3],
  [-6.18, -1.04, 3.95, 3, 3],
  [-4.6, 3.86, -4.04, 6, 3],
  [14, -1.49, 4.07, 5],
  [2.65, -3.68, 4.42, 5],
  [10.5, -3.82, 4, 3],
];
export const files = {
  attention: "attention",
  techniques: "techniques",
  cache: "kv-cache",
  architectures: "architectures",
};
export function stations(data) {
  const counts = districts.map(() => 0),
    totals = [...counts];
  for (const [key, records] of Object.entries(data))
    for (const record of records) totals[district(key, record)]++;
  return Object.entries(data).flatMap(([key, records]) =>
    records.map((raw) => {
      const stage = district(key, raw),
        id = key + "-" + (raw.slug || raw.id);
      const [x, y, z, cols, banks = 1] = racks[stage],
        k = counts[stage]++,
        perBank = Math.ceil(totals[stage] / banks),
        bank = Math.floor(k / perBank),
        j = k % perBank,
        side = z < 0 ? -1 : 1,
        count = Math.min(perBank, totals[stage] - perBank * bank),
        rows = Math.ceil(count / cols);
      const point = [
        x + 7 * bank + side * ((j % cols) - (cols - 1) / 2) * 0.38,
        y + 0.36 * (rows - 1 - Math.floor(j / cols)),
        z,
      ];
      return {
        id,
        stage,
        bank,
        point,
        index: k,
        total: totals[stage],
        banks,
        side,
        rack: { center: [x + 7 * bank, y + 0.18 * (rows - 1), z], cols, rows },
        raw,
        search: (
          districts[stage] +
          " " +
          key +
          " " +
          Object.values(raw).join(" ")
        ).toLowerCase(),
      };
    }),
  );
}

const sizes = { attention: 120, techniques: 76, cache: 48, architectures: 12 };

// A failed or truncated request affects only that file. A second read
// bypasses a bad cache entry. No partial bank may reach the pick tables.
async function catalog(key, name) {
  for (let attempt = 0; attempt < 2; attempt++) {
    const timer = new AbortController();
    const limit = setTimeout(() => timer.abort(), 6000);
    try {
      const response = await fetch("./data/" + name + ".json", {
        signal: timer.signal,
        cache: attempt ? "reload" : "default",
      });
      if (!response.ok) throw Error(name + " returned HTTP " + response.status);
      const rows = await response.json();
      if (
        !Array.isArray(rows) ||
        rows.length !== sizes[key] ||
        rows.some((r) => !r?.name || !(r.slug || r.id)) ||
        new Set(rows.map((r) => String(r.slug || r.id))).size !== rows.length
      )
        throw Error("Incomplete " + name + " catalog");
      return rows;
    } catch (error) {
      if (attempt) throw error;
    } finally {
      clearTimeout(limit);
    }
    await new Promise((resolve) => setTimeout(resolve, 240));
  }
}
export async function load(report = () => {}) {
  let loaded = 0,
    stopped = false;
  report(0);
  const tables = await Promise.all(
    Object.entries(files).map(async ([key, name]) => {
      const rows = await catalog(key, name);
      loaded += rows.length;
      if (!stopped) report(loaded);
      return [key, rows];
    }),
  ).catch((error) => {
    stopped = true;
    throw error;
  });
  const entries = stations(Object.fromEntries(tables));
  if (entries.length !== 256 || new Set(entries.map((e) => e.id)).size !== 256)
    throw Error("Incomplete atlas");
  return entries;
}
