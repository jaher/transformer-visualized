const assert = require("node:assert/strict");
const ids = new Set(),
  sources = new Set();
for (const [section, count, families] of [
  ["attention", 125, 9],
  ["techniques", 78, 8],
  ["cache", 52, 8],
]) {
  const entries = require("../data/" + section + ".json");
  assert.equal(entries.length, count);
  assert.equal(new Set(entries.map((e) => e.family)).size, families);
  for (const entry of entries) {
    assert(!ids.has(entry.id), entry.id);
    ids.add(entry.id);
    assert(Number.isInteger(entry.year));
    assert(entry.adopters.length && entry.adopters.every(Boolean));
    for (const k of [
      "name",
      "family",
      "intuition",
      "tradeoff",
      "notes",
      "formula",
      "complexity",
      "state",
    ])
      assert(entry[k].trim(), entry.id + " " + k);
    assert.equal(new URL(entry.source).protocol, "https:");
    sources.add(entry.source);
  }
  console.log(section, count, families + " families");
}
console.log(ids.size + " entries, " + sources.size + " distinct source links");
