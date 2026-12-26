const assert = require("node:assert/strict");
require("./district.cjs")("dual", async ({ p, proof, index }) => {
  const next = () =>
    p.evaluate(
      () =>
        new Promise((done) =>
          requestAnimationFrame(() => requestAnimationFrame(done)),
        ),
    );
  const mini = p.locator("#mini svg");
  const sizes = [
    [1360, 850],
    [344, 790],
    [320, 568],
    [280, 530],
    [310, 505],
    [280, 620],
    [320, 601],
    [360, 640],
    [480, 611],
    [530, 620],
    [280, 461],
    [280, 741],
    [561, 500],
    [700, 741],
    [900, 895],
    [1090, 940],
    [1199, 1134],
    [1600, 1700],
    [1190, 1328],
    [1236, 1610],
    [768, 1024],
    [812, 375],
    [1024, 768],
    [944, 740],
    [1920, 1080],
    [820, 630],
    [900, 660],
    [1280, 720],
    [390, 844],
    [540, 720],
  ];
  let jumps = 0;
  for (const [width, height] of sizes) {
    await p.setViewportSize({ width, height });
    await next();
    const state = await p.evaluate(() => {
      const root = document.querySelector("#twins");
      const boxes = [
        ...document.querySelectorAll(
          "header,#map,#mini,#hud,#camera,footer,#twins button",
        ),
      ].filter((el) => el.offsetWidth);
      const hits = [];
      const spots = [];
      for (const a of root.querySelectorAll("button")) {
        if (!a.offsetWidth) continue;
        const u = a.getBoundingClientRect();
        spots.push(a.textContent.trim());
        if (
          u.left < 0 ||
          u.right > innerWidth ||
          u.top < 0 ||
          u.bottom > innerHeight
        )
          hits.push("offscreen");
        for (const b of boxes)
          if (a !== b) {
            const v = b.getBoundingClientRect();
            if (
              v.left < u.right &&
              v.right > u.left &&
              v.top < u.bottom &&
              v.bottom > u.top
            )
              hits.push([a.textContent, b.id]);
          }
      }
      return { hits, spots };
    });
    console.log(width, state.spots.join(","), state.hits);
    assert.deepEqual(state.hits, []);
    assert.equal(state.spots.length, 3, "Incomplete dual labels at " + width);
    if (width !== 1360 && width !== 344) continue;
    await proof("compass-" + width);
    const touch = width === 344;
    const click = (locator) => (touch ? locator.tap() : locator.click());
    for (const [part, goal] of [
      ["encoder", "encoder/2"],
      ["cross", "cross/2"],
      ["decoder", "4"],
    ]) {
      await click(p.locator('#twins [data-route="' + part + '"]'));
      await next();
      assert(p.url().endsWith("#flight/" + goal), p.url());
      assert((await p.locator("#twins button:visible").count()) === 0);
      await click(p.locator("#home"));
      await next();
      jumps++;
    }
    for (const l of [0, 1, 2]) {
      for (const [section, dy] of [
        ["encoder", 11],
        ["cross", 24],
        ["4", 38],
      ]) {
        const { x, y, width: w, height: h } = await mini.boundingBox();
        const point = [x + ((39 + l * 35) * w) / 160, y + (dy * h) / 50];
        if (touch) await p.touchscreen.tap(...point);
        else await p.mouse.click(...point);
        await next();
        const goal = "#flight/" + section + "/" + (l + 1);
        assert(p.url().endsWith(goal), p.url() + " expected " + goal);
        const { e, f } = await p.evaluate(() => {
          const tx = document
            .getElementById("cursor")
            .transform.baseVal.consolidate().matrix;
          return { e: tx.e, f: tx.f };
        });
        assert(
          Math.abs(e - (40 + l * 35)) < 4 && Math.abs(f - dy) < 2.8,
          [section, l, e, f].join(" / "),
        );
        jumps++;
      }
    }
    await click(p.locator("#home"));
    await next();
    await click(p.locator("#plus"));
    await next();
    assert((await p.locator("#twins button:visible").count()) === 0);
    await click(p.locator("#home"));
    await p.locator("#mini").focus();
    await p.keyboard.press("Enter");
    await p.waitForSelector("#destinations");
    await p.keyboard.press("Escape");
    await p.waitForSelector("#twins button");
  }
  assert.equal(jumps, 24);
  console.log("Dual minimap and labels reached all 24 destinations");
});
