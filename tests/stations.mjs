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

// Simulate an interrupted load and a corrupt response without changing
// the data on disk. Other districts should neither refetch nor reorder.
const { load } = await import("../stations.mjs");
const realFetch = globalThis.fetch;
const realTimer = globalThis.setTimeout;
let expiries = 0;
try {
  for (const kind of [
    "fail",
    "gateway",
    "stalled",
    "invalid",
    "short",
    "duplicates",
    "permanent",
  ]) {
    const requests = [],
      progress = [];
    // Exercise the real AbortController and backoff without a six-second
    // delay. Only accelerate the request timeout for the stalled case.
    globalThis.setTimeout = (fn, ms, ...rest) =>
      realTimer(fn, kind === "stalled" && ms === 6000 ? 25 : ms, ...rest);
    globalThis.fetch = async (url, options) => {
      requests.push({ url, cache: options.cache });
      const file = url.split("/").at(-1);
      const rows = JSON.parse(readFileSync("data/" + file));
      if (
        file === "techniques.json" &&
        (kind === "permanent" || options.cache === "default")
      ) {
        if (kind === "fail") throw new TypeError("Disconnected");
        if (kind === "gateway") return new Response(null, { status: 502 });
        if (kind === "stalled") {
          return new Promise((resolve, reject) => {
            const limit = realTimer(() => reject(Error("No abort")), 500);
            options.signal.addEventListener(
              "abort",
              () => {
                clearTimeout(limit);
                expiries++;
                reject(options.signal.reason);
              },
              { once: true },
            );
          });
        }
        if (kind === "invalid") return new Response("{");
        if (kind === "duplicates") rows[0] = rows[1];
        else rows.pop();
      }
      return Response.json(rows);
    };
    const read = () => load((count) => progress.push(count));
    if (kind === "permanent") {
      await assert.rejects(read, /Incomplete techniques/);
      assert(!progress.includes(256));
    } else {
      const result = await read();
      assert.deepEqual(result, entries);
      assert.equal(progress.at(-1), 256);
      assert.deepEqual(
        progress,
        [...new Set(progress)].sort((a, b) => a - b),
      );
    }
    assert.equal(requests.length, 5);
    assert.equal(requests.filter((a) => a.cache === "reload").length, 1);
    assert.deepEqual(requests.at(-1), {
      url: "./data/techniques.json",
      cache: "reload",
    });
  }
} finally {
  globalThis.fetch = realFetch;
  globalThis.setTimeout = realTimer;
}
assert.equal(expiries, 1);
console.log(
  "Six recoverable catalog failures preserved all 256 records. Permanent truncation did not open the scene.",
);
