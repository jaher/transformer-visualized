// Run against the checked-in bundle, just as GitHub Pages serves it.
// No files are rebuilt in place. Screenshots stay outside the repository.
import { versionedPage } from "../assets-version.mjs";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname } from "node:path";
import { parseArgs } from "node:util";
import { build } from "esbuild";
import { chromium } from "playwright";

const { values, positionals } = parseArgs({
  options: {
    jobs: { type: "string", default: "1" },
    live: { type: "boolean" },
    list: { type: "boolean" },
  },
  allowPositionals: true,
});
const jobs = Number(values.jobs);
if (!Number.isInteger(jobs) || jobs < 1 || jobs > 4)
  throw Error("Choose one to four workers with --jobs.");
const helpers = new Set([
  "data",
  "district",
  "burst-probe",
  "packet-probe",
  "centers",
]);
const benchmarks = new Set(["profile", "settle", "throughput", "timing"]);
const scripts = (await readdir("tests"))
  .filter((f) => f.endsWith(".cjs"))
  .map((f) => f.slice(0, -4))
  .filter((f) => !helpers.has(f) && !benchmarks.has(f))
  .sort();
if (values.list) {
  console.log(scripts.join("\n"));
  console.log(scripts.length + " browser checks");
  process.exit(0);
}
const queue = positionals.length ? [...new Set(positionals)] : scripts.slice();
for (const name of queue) {
  if (!scripts.includes(name))
    throw Error("Unknown browser case " + name + ". Use --list.");
}

const source = new Map();
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".json": "application/json",
};
for (const path of [
  "index.html",
  "flight.css",
  "assets/flight.js",
  "assets/logo.svg",
  "reference.html",
  "architecture.js",
  "app.js",
  "visuals.js",
  "style.css",
  ...(await readdir("assets"))
    .filter((f) => f.endsWith(".woff2"))
    .map((f) => "assets/" + f),
  ...(await readdir("data"))
    .filter((f) => f.endsWith(".json"))
    .map((f) => "data/" + f),
])
  source.set("/" + path, await readFile(path));

async function verifyBundle() {
  const html = source.get("/index.html").toString("utf8");
  if (
    versionedPage(
      html,
      source.get("/assets/flight.js"),
      source.get("/flight.css"),
    ) !== html
  )
    throw Error("Stale bundle or stylesheet URL. Run npm run build.");
  const result = await build({
    entryPoints: ["flight.js"],
    bundle: true,
    minify: true,
    format: "esm",
    write: false,
  });
  if (!source.get("/assets/flight.js").equals(result.outputFiles[0].contents))
    throw Error(
      "The deployed bundle differs from the source. Run npm run build.",
    );
}

async function run(cmd, args) {
  const child = spawn(cmd, args, { stdio: "inherit" });
  const [code, signal] = await once(child, "exit");
  if (code !== 0)
    throw Error(args.join(" ") + " failed with " + (signal || code));
}
async function site() {
  if (values.live)
    return {
      url: new URL("https://jaher.github.io/transformer-visualized/"),
      stop() {},
    };
  // Keep filesystem access in the allowlist above. This server only
  // answers loopback requests for the public site files.
  const server = createServer((req, res) => {
    const path = req.url.split("?")[0];
    const name = path === "/" ? "/index.html" : path;
    if (!["GET", "HEAD"].includes(req.method) || !source.has(name)) {
      res.writeHead(404);
      res.end();
      return;
    }
    const body = source.get(name);
    res.writeHead(200, {
      "Content-Type": types[extname(name)],
      "Content-Length": body.length,
    });
    res.end(body);
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return {
    url: new URL("http://127.0.0.1:" + server.address().port + "/"),
    stop() {
      server.close();
    },
  };
}

async function checkFiles(url, version) {
  for (const [name, expected] of source) {
    const path = new URL(name.slice(1), url);
    path.search = version;
    const r = await fetch(path, { signal: AbortSignal.timeout(30000) });
    if (!r.ok || !expected.equals(Buffer.from(await r.arrayBuffer())))
      throw Error("Missing or stale " + name + " at " + url);
    console.log(name.slice(1), expected.length);
  }
  console.log(source.size + " site files match");
}

const browser =
  process.env.CHROMIUM ||
  ["/usr/bin/chromium", chromium.executablePath()].find((f) => existsSync(f));
if (!browser)
  throw Error(
    "Set CHROMIUM or install a browser with npx playwright install chromium.",
  );
process.env.CHROMIUM = browser;
await verifyBundle();
if (!positionals.length) {
  const entry = process.env.npm_execpath;
  await run(
    entry ? process.execPath : "npm",
    entry ? [entry, "test"] : ["test"],
  );
}
const { url, stop } = await site();
try {
  const version = "?verify=" + Date.now();
  await checkFiles(url, version);
  const total = queue.length,
    failures = [];
  let passed = 0;
  async function worker() {
    while (queue.length) {
      const name = queue.shift();
      const path = new URL(name === "browser" ? "reference.html" : "", url);
      path.search = version;
      const start = Date.now();
      try {
        console.log("Testing " + name);
        await run(process.execPath, ["tests/" + name + ".cjs", path.href]);
        console.log(
          "Passed " +
            ++passed +
            "/" +
            total +
            " · " +
            name +
            " · " +
            ((Date.now() - start) / 1000).toFixed(1) +
            " s",
        );
      } catch (e) {
        failures.push(name);
        console.error(e.message);
      }
    }
  }
  await Promise.all(Array.from({ length: jobs }, worker));
  if (failures.length)
    throw Error(
      "These browser checks failed. Rerun " +
        "npm run verify -- " +
        (values.live ? "--live " : "") +
        failures.join(" "),
    );
  console.log(
    passed +
      (passed === 1
        ? " browser case passed at "
        : " browser cases passed at ") +
      url,
  );
} finally {
  stop();
}
