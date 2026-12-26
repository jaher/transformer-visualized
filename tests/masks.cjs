const assert = require("node:assert/strict");
require("./district.cjs")("4/2", async ({ p, proof, index, target, fold }) => {
  const { decode } = await import("../decoder.mjs");
  const change = async (hash) =>
    p.evaluate(
      (hash) =>
        new Promise((resolve) => {
          addEventListener(
            "hashchange",
            () =>
              requestAnimationFrame(() =>
                requestAnimationFrame(() => resolve()),
              ),
            { once: true },
          );
          location.hash = hash;
        }),
      hash,
    );
  let taps = 0,
    controls = 0;
  for (const width of [1360, 344]) {
    const small = width === 344;
    if (small) await fold();
    const menu = small ? "#focusMask" : "#deck-mask";
    await p.waitForSelector(menu);
    await p.selectOption(menu, "Sink + 2");
    await p.waitForTimeout(640);
    const n = 5;
    const block = 1;
    const prompt = await p.inputValue("#prompt");
    const model = decode(prompt, { mask: "Sink + 2" });
    assert.equal(model.tokens.length, n);
    const key = model.layers[block].rows[n - 1].heads[0];
    assert(key.weights[0] > 0);
    assert.equal(key.weights[1], 0);
    await proof("sink-" + width);
    for (const k of [0, 1]) {
      const caption = await target(
        "Q5 → K" + (k + 1) + " · ",
        small ? [87, 259, 464, 612, 3] : [790, 1050, 307, 550, 4],
        small,
      );
      assert(
        caption.includes(
          (k ? "Outside window" : "Sink") + " · Inspect block 2",
        ),
        caption,
      );
      await p.waitForSelector(".heat .chosen");
      assert.equal(await index("token"), 4);
      assert.equal(await index("layer"), 1);
      const edge = await p.innerText("#edge");
      assert(
        edge.includes(k ? "masked to −∞ · outside window" : "retained sink"),
        edge,
      );
      const fraction = (key.weights[k] * 100).toFixed(3) + "%";
      assert(edge.includes(fraction), edge + " vs " + fraction);
      assert.equal(await p.locator(".heat .sink-key").count(), 3);
      assert.equal(await p.locator("#scoreNote .sink-key").count(), 1);
      assert.equal(
        await p
          .locator("#scoreNote button[aria-pressed=true]")
          .getAttribute("data-key"),
        "" + k,
      );
      assert.equal(await p.locator(".mask-step").count(), k);
      if (!k) await proof("sink-panel-" + width);
      await p.click("#close");
      await p.waitForTimeout(320);
      taps++;
    }
    await p.click("#scoreEnter");
    await p.waitForSelector("#scorebar");
    await p.selectOption("#focusMask", "Sink + 4");
    await p.selectOption("#scoreQuery", { index: 4 });
    await p.selectOption("#scoreKey", { index: 0 });
    await p.click("#share");
    const hash = new URL(await p.inputValue("#snapshotUrl")).hash;
    assert.equal(
      new URLSearchParams(hash.split("?")[1]).get("mask"),
      "Sink + 4",
    );
    assert(hash.startsWith("#flight/scores/2?"));
    await p.keyboard.press("Escape");
    await p.waitForSelector("#snapshot", { state: "hidden" });
    await p.selectOption("#focusMask", "Window 2");
    await change(hash);
    assert.equal(await p.inputValue("#focusMask"), "Sink + 4");
    assert.equal(await index("scoreKey"), 0);
    await p.click("#scoreReturn");
    await p.selectOption(menu, "Window 8");
    assert.equal(await p.inputValue("#deck-mask"), "Window 8");
  }
  for (const [w, h] of [
    [1360, 850],
    [640, 820],
    [568, 320],
    [558, 711],
    [480, 308],
    [430, 932],
    [390, 844],
    [344, 790],
    [320, 568],
    [280, 653],
  ]) {
    await p.setViewportSize({ width: w, height: h });
    for (const id of ["#scoreEnter", "#scoreReturn"]) {
      await p.click(id);
      const selector =
        id === "#scoreEnter" || w <= 558 ? "#focusMask" : "#deck-mask";
      const rect = await p.locator(selector).evaluate((el) => {
        const {
          left: x,
          top: y,
          width: w,
          height: h,
        } = el.getBoundingClientRect();
        const misses = [];
        for (const i of [0.16, 0.5, 0.84])
          for (const j of [0.25, 0.5, 0.75])
            if (document.elementFromPoint(x + w * i, y + h * j) !== el)
              misses.push([i, j]);
        return { x, y, w, h, misses };
      });
      assert(
        rect.w > 65 &&
          rect.h >= 25 &&
          rect.x >= 0 &&
          rect.x + rect.w <= w &&
          rect.y + rect.h <= h,
        JSON.stringify({ w, rect }),
      );
      assert.deepEqual(rect.misses, [], JSON.stringify({ w, rect }));
      controls++;
    }
  }
  for (const [slug, name] of [
    ["attention-attention-sinks", "Sink + 2"],
    ["attention-streamingllm", "Sink + 2"],
    ["cache-streamingllm", "Sink + 2"],
    ["attention-sliding-window", "Window 4"],
  ]) {
    await change("#node/" + slug);
    const tryIt = p.locator("#nodeActions .try");
    assert.equal(await tryIt.innerText(), "Try " + name);
    await tryIt.click();
    await p.waitForSelector("#headbar");
    assert.equal(await p.inputValue("#deck-mask"), name);
    assert(new URL(p.url()).hash.startsWith("#flight/4/"));
  }
  console.log(
    taps,
    "mask taps,",
    controls,
    "unobstructed controls, 4 station shortcuts and 2 shared score selections passed",
  );
});
