// GitHub Pages serves these files at stable paths. Only change an asset's
// URL when its bytes change, so a returning tab can fetch a matching pair.
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export function versionedPage(html, js, css) {
  function link(file, bytes) {
    const prefix = '"' + file + "?v=";
    const start = html.indexOf(prefix);
    const end = html.indexOf('"', start + prefix.length);
    if (start < 0 || end < 0 || html.indexOf(prefix, end) !== -1)
      throw Error("Expected one versioned URL for " + file);
    const tag = createHash("sha256").update(bytes).digest("hex").slice(0, 16);
    html = html.slice(0, start + prefix.length) + tag + html.slice(end);
  }
  link("assets/flight.js", js);
  link("flight.css", css);
  return html;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const html = await readFile("index.html", "utf8");
  const next = versionedPage(
    html,
    await readFile("assets/flight.js"),
    await readFile("flight.css"),
  );
  if (next !== html) await writeFile("index.html", next);
}
