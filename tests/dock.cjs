const assert = require("node:assert/strict");
const { PerspectiveCamera, Vector3 } = require("three");
const centers = require("./centers.cjs");
require("./district.cjs")("0", async ({ p, proof }) => {
  const { guideFrame, sideSheet } = await import("../guide-view.mjs");
  const { hull, headView, deck } = await import("../head-view.mjs");
  let rows = 0,
    targets = 0,
    deckPoints = 0,
    reading = Infinity;
  // In a narrow landscape, the whole lifted head should fit alongside
  // a panel, including the curvature of the longest arc.
  for (const [width, height] of [
    [480, 340],
    [568, 320],
    [653, 280],
    [760, 375],
    [844, 390],
    [1024, 480],
    [900, 500],
  ]) {
    const w = sideSheet(width, height);
    assert(w > 0);
    await p.setViewportSize({ width, height });
    const project = await centers(width, height);
    const paths = Object.keys(project);
    for (const n of [1, 5, 16]) {
      const { position, offset } = headView(n, 1, width, height);
      const { scale, dx, dy } = guideFrame(width, height, false, n);
      const cam = new PerspectiveCamera(42, width / height, 0.09, 180);
      cam.position.copy(position).add(offset);
      cam.lookAt(position);
      cam.setViewOffset(
        width * scale,
        height * scale,
        ((scale - 1) * width) / 2 + dx,
        ((scale - 1) * height) / 2 + dy,
        width,
        height,
      );
      cam.updateMatrixWorld();
      const { rise } = deck(n, false);
      for (const v of hull(n, false)) {
        v.add(new Vector3(-0.97, 0.62 + rise, 0)).project(cam);
        const x = width * (1 + v.x) * 0.5,
          y = height * (1 - v.y) * 0.5;
        assert(
          x > 6 && y > 57 && x < width * 0.98 - w - 6 && y < height - 6,
          JSON.stringify({ width, height, n, x, y }),
        );
        deckPoints++;
      }
    }
    for (const key of paths) {
      const { clientX: x, clientY: y } = project[key];
      assert(x > 36 && x < width * 0.98 - w - 36 && y > 94 && y < height - 36);
      targets++;
    }
    const details = await p.evaluate(
      async ({ project, paths, w }) => {
        const inspect = () => {
          const panel = document.querySelector("aside");
          const r = panel.getBoundingClientRect();
          const header = document
            .querySelector("aside .row")
            .getBoundingClientRect();
          if (
            Math.abs(r.width - w) > 1 ||
            r.bottom > innerHeight ||
            r.top < 0 ||
            panel.scrollWidth > panel.clientWidth + 1
          )
            throw Error(
              [
                innerWidth,
                innerHeight,
                r.width,
                w,
                r.top,
                r.bottom,
                panel.scrollWidth,
                panel.clientWidth,
              ].join(" "),
            );
          const x = document.getElementById("close").getBoundingClientRect();
          if (
            document.elementFromPoint(x.x + x.width / 2, x.y + x.height / 2)
              ?.id !== "close"
          )
            throw Error("Covered close");
          return r.bottom - header.bottom;
        };
        const distances = [];
        for (const [i, path] of paths.entries()) {
          history.replaceState(null, "", path);
          window.onhashchange();
          document.getElementById("source-record").open = true;
          distances.push(inspect());
          if (i % 34) continue;
          await new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(r)),
          );
          const pt = project[path],
            canvas = document.getElementById("world");
          if (document.elementFromPoint(pt.clientX, pt.clientY) !== canvas)
            throw Error("A control hides " + path);
          canvas.dispatchEvent(new PointerEvent("pointermove", pt));
          const tip = document.getElementById("tip");
          if (
            tip.hidden ||
            tip.textContent !==
              document.querySelector("#content h2").textContent
          )
            throw Error("Station " + path + " gave " + tip.textContent);
        }
        return distances;
      },
      { project, paths, w },
    );
    rows += details.length;
    reading = Math.min(reading, ...details);
    assert(reading >= 184, JSON.stringify({ width, height, reading }));
    await p.tap("#close");
    await p.tap("#search");
    assert.equal(await p.locator("#matches a").count(), 256);
    await p.fill("#query", "GQA");
    await p.locator("#matches a").first().tap();
    await p.waitForSelector("#source-record", { state: "attached" });
    if (width === 653 || width === 568) await proof("reading-" + width);
    await p.tap("#close");
    await p.evaluate(() => (location.hash = "flight/4/2"));
    await p.waitForSelector("#headbar");
    await p.keyboard.press("i");
    await p.waitForSelector("#section");
    const layout = await p
      .locator("aside")
      .evaluate((x) => [x.clientWidth, x.scrollWidth, x.clientHeight]);
    assert(
      layout[1] <= layout[0] + 1 && layout[2] > height - 24,
      JSON.stringify(layout),
    );
    if (width === 653 || width === 568) await proof("deck-side-" + width);
    await p.tap("#close");
  }
  await p.tap("#search");
  await p.setViewportSize({ width: 344, height: 790 });
  const small = await p.locator("aside").boundingBox();
  assert(small.y > 315 && small.height < 460);
  await p.fill("#query", "RoPE");
  await p.setViewportSize({ width: 790, height: 344 });
  const rotated = await p.locator("aside").boundingBox();
  assert(rotated.y < 12 && rotated.x > 385);
  assert.equal(await p.inputValue("#query"), "RoPE");
  await p.tap("#close");
  console.log(
    rows +
      " full records, " +
      targets +
      " station projections, " +
      deckPoints +
      " clear head points and " +
      Math.round(reading) +
      " px minimum reading height, including rotation",
  );
});
