const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [];
    p.on("pageerror", (e) => {
      errors.push(e.message);
      console.log(e.message);
    });
    p.setDefaultTimeout(12000);
    await p.goto(process.argv[2] || "http://localhost:8080/");
    await p.click("#search");
    assert.equal(await p.locator("#matches a").count(), 256);
    const count = await p.evaluate(async () => {
      const anchors = [...document.querySelectorAll("#matches a")].map(
        (x) => x.hash,
      );
      const rows = await Promise.all(
        ["attention", "techniques", "kv-cache", "architectures"].map((file) =>
          fetch("data/" + file + ".json").then((r) => r.json()),
        ),
      );
      const ids = new Set(anchors);
      for (const [i, group] of rows.entries())
        for (const row of group) {
          const id =
            "#node/" +
            ["attention", "techniques", "cache", "architectures"][i] +
            "-" +
            (row.slug || row.id);
          if (!ids.has(id)) throw Error(id);
          history.replaceState(null, "", id);
          window.onhashchange();
          const panel = document.querySelector("#content");
          if (
            panel.querySelector("h2")?.textContent !== row.name ||
            panel.querySelector("a[target]")?.getAttribute("href") !==
              row.sourceUrl
          )
            throw Error("Bad record " + id);
          const raw = panel.querySelector("#source-record pre");
          if (
            !raw ||
            JSON.stringify(JSON.parse(raw.textContent)) !== JSON.stringify(row)
          )
            throw Error("Source mismatch " + id);
          const formatted = panel.querySelector(".entry").cloneNode(true);
          formatted
            .querySelectorAll("#source-record,#related")
            .forEach((el) => el.remove());
          for (const [key, val] of Object.entries(row)) {
            if (
              val == null ||
              String(val) === "" ||
              key === "id" ||
              key === "slug" ||
              key === "sourceUrl"
            )
              continue;
            const field =
              formatted.querySelector('[data-field="' + key + '"]') ||
              formatted;
            const expected = Array.isArray(val)
              ? val.flatMap((v) =>
                  typeof v === "string" ? [v] : [v.label, String(v.share)],
                )
              : [typeof val === "boolean" ? (val ? "Yes" : "No") : String(val)];
            if (expected.some((x) => !field.textContent.includes(x)))
              throw Error("Missing from formatted panel " + id + " " + key);
          }
          for (const [key, value] of Object.entries(row))
            if (
              key !== "sourceUrl" &&
              value != null &&
              String(value) &&
              !panel.textContent.includes(
                typeof value === "object"
                  ? JSON.stringify(value)
                  : String(value),
              )
            )
              throw Error(id + " " + key);
        }
      return ids.size;
    });
    console.log(count, "full 3D records matched");
    await p.click("#search");
    await p.fill("#query", "rotary position");
    await p.locator(".result").first().click();
    await p.waitForTimeout(1400);
    await p.screenshot({ path: "/tmp/station.png" });
    await p.reload();
    await p.waitForSelector("#content h2");
    await p.click("#close");
    await p.setViewportSize({ width: 344, height: 790 });
    await p.click("#search");
    await p.selectOption("#district", "5");
    assert.equal(await p.locator(".result").count(), 48);
    await p.locator(".result").first().click();
    await p.waitForTimeout(1450);
    await p.screenshot({ path: "/tmp/stationfold.png" });
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
