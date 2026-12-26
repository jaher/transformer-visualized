const assert = require("node:assert/strict");
require("./district.cjs")("dual", async ({ p }) => {
  const reports = [];
  await p.evaluate(() => {
    document.querySelector("#run").click();
    let bar = document.querySelector("#scrub");
    bar.value = 354;
    bar.dispatchEvent(new Event("input"));
  });
  for (const [width, height] of [
    [1360, 850],
    [344, 790],
    [320, 568],
    [375, 667],
    [375, 596],
    [390, 844],
    [540, 720],
    [720, 680],
    [820, 630],
    [1024, 440],
    [812, 375],
    [720, 365],
    [620, 385],
    [568, 320],
    [490, 390],
    [500, 520],
    [460, 430],
    [455, 576],
    [551, 600],
    [760, 584],
    [883, 505],
    [1080, 600],
    [1210, 670],
    [1080, 670],
    [1081, 670],
    [1090, 680],
    [1199, 660],
    [1209, 670],
    [1310, 680],
    [1380, 640],
    [1210, 681],
    [1210, 547],
    [1360, 495],
    [912, 412],
    [430, 600],
    [344, 584],
    [320, 512],
  ]) {
    await p.setViewportSize({ width, height });
    const hazards = await p.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() =>
            requestAnimationFrame(() => {
              const selectors =
                "#crumb,#readout,#hold,#speed,#stepBack,#stepAhead,#scrub,#ride,#run,#loop,#prompt,#map button,#camera button,#mini";
              const controls = [...document.querySelectorAll(selectors)].filter(
                (c) => c.getBoundingClientRect().width > 0,
              );
              const out = [];
              for (const [i, el] of controls.entries()) {
                const r = el.getBoundingClientRect();
                const id = el.id || el.title || el.getAttribute("aria-label");
                for (const other of controls.slice(0, i)) {
                  const s = other.getBoundingClientRect();
                  if (
                    r.left < s.right &&
                    s.left < r.right &&
                    r.top < s.bottom &&
                    s.top < r.bottom
                  )
                    out.push([id, other.id || other.title]);
                }
                const mid = document.elementFromPoint(
                  r.left + r.width / 2,
                  r.top + r.height / 2,
                );
                if (!el.contains(mid))
                  out.push(["covered", id, mid?.id ?? mid?.tagName]);
                if (
                  r.left < 0 ||
                  r.top < 0 ||
                  r.right > innerWidth + 0.1 ||
                  r.bottom > innerHeight + 0.1
                )
                  out.push(["outside", id]);
              }
              resolve(out);
            }),
          ),
        ),
    );
    if ([1360, 344, 490, 568].includes(width))
      await p.screenshot({ path: "/tmp/proof/track-" + width + ".png" });
    if (hazards.length) reports.push({ width, height, hazards });
  }
  console.log(
    "Playback layout hazards",
    JSON.stringify(reports).slice(0, 1500),
  );
  assert.deepEqual(reports, []);
});
