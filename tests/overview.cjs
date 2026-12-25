// The screen layout and the world labels must clear the station centers.
// Project the actual catalog points independently with the default pose.
const { chromium } = require("playwright");
const { readFileSync } = require("node:fs");
const { PerspectiveCamera, Vector3 } = require("three");
const assert = require("node:assert/strict");
(async () => {
  const { overview } = await import("../overview.mjs");
  const { files, stations } = await import("../stations.mjs");
  const data = Object.fromEntries(
    Object.entries(files).map(([k, f]) => [
      k,
      JSON.parse(readFileSync("data/" + f + ".json")),
    ]),
  );
  const points = stations(data).map((e) => ({
    name: e.id,
    point: new Vector3(...e.point),
  }));
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await browser.newPage({
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    const issues = [];
    p.on("pageerror", (e) => issues.push(e.message));
    await p.goto(process.argv[2] || "http://localhost:8080/");
    await p.waitForSelector("#boot", { state: "hidden" });
    for (const [w, h] of [
      [1360, 850],
      [1536, 864],
      [1280, 720],
      [344, 790],
      [320, 568],
      [390, 844],
      [812, 375],
      [1366, 768],
      [1024, 768],
      [850, 750],
      [1920, 1080],
      [784, 853],
      [768, 924],
    ]) {
      await p.setViewportSize({ width: w, height: h });
      await p.click("#home");
      await p.mouse.move(4, 4);
      await p.evaluate(
        () =>
          new Promise((ok) =>
            requestAnimationFrame(() => requestAnimationFrame(() => ok())),
          ),
      );
      const rects = await p.evaluate(() =>
        Array.from(
          document.querySelectorAll(
            "#labels button,#map,#hud,#mini,#camera,footer,header",
          ),
          (e) => ({
            id: e.id || e.textContent.trim().slice(0, 18) || e.nodeName,
            box: e.getBoundingClientRect().toJSON(),
          }),
        ).filter((r) => r.box.width > 0),
      );
      const view = overview(w, h);
      const camera = new PerspectiveCamera(42, w / h, 0.09, 180);
      camera.position.set(...view.target).add(new Vector3(...view.offset));
      camera.lookAt(...view.target);
      camera.updateMatrixWorld();
      const hits = new Map();
      for (const { name, point } of points) {
        const clip = point.clone().project(camera),
          x = w * (clip.x + 1) * 0.5,
          y = h * (1 - clip.y) * 0.5;
        const blocked = rects.find(
          ({ box: r }) =>
            x > r.left - 2 &&
            x < r.right + 2 &&
            y > r.top - 2 &&
            y < r.bottom + 2,
        );
        const offender =
          blocked?.id || (x < 0 || x > w || y < 0 || y > h ? "edge" : "");
        if (offender && !hits.has(offender))
          hits.set(offender, [name, Math.round(x), Math.round(y)]);
      }
      if (hits.size) {
        console.log(w, h, Object.fromEntries(hits));
        issues.push(w + "×" + h);
      }
    }
    assert.deepEqual(issues, []);
    console.log(
      "256 projected catalog markers clear the interface at 13 viewport sizes",
    );
  } finally {
    await browser.close();
  }
})();
