import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { files, stations, districts } from "../stations.mjs";
const entries = stations(
  Object.fromEntries(
    Object.entries(files).map(([k, v]) => [
      k,
      JSON.parse(readFileSync("data/" + v + ".json")),
    ]),
  ),
);
assert.equal(entries.length, 256);
for (const key of ["point", "id"])
  assert.equal(new Set(entries.map((x) => String(x[key]))).size, 256);
for (const { point } of entries) assert(point.every(Number.isFinite));
districts.forEach((d, i) =>
  console.log(d, entries.filter((x) => x.stage === i).length),
);
