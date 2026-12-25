const assert = require("node:assert/strict");
require("./district.cjs")("8", async ({ p, fold, proof }) => {
  const { decode } = await import("../decoder.mjs");
  const check = async (name) => {
    const text = await p.inputValue("#prompt");
    const initial = decode(text, { checkpoint: "Initial" }),
      trained = decode(text);
    assert.equal(await p.textContent("#bases [aria-pressed=true]"), name);
    const rows = await p.locator("#odds button").evaluateAll((list) =>
      list.map((b) => [
        b.firstChild.textContent,
        ...Array.from(b.children)
          .slice(1)
          .map((s) => Number(s.title)),
      ]),
    );
    assert.equal(new Set(rows.map((r) => r[0])).size, 19);
    for (const [word, a, b] of rows) {
      const i = initial.vocab.indexOf(word);
      assert(i >= 0 && Math.abs(initial.probabilities[i] - a) < 1e-10);
      assert(Math.abs(trained.probabilities[i] - b) < 1e-10);
    }
    assert.equal(
      rows[0][0],
      [initial, trained].sort((a, b) => b.ranking[0].p - a.ranking[0].p)[0]
        .ranking[0].token,
    );
    const model = name === "Trained" ? trained : initial;
    assert.deepEqual(
      await p.locator("#leaders button").allTextContents(),
      model.ranking
        .slice(0, 3)
        .map((r) => r.token + " " + (100 * r.p).toFixed(1) + "%"),
    );
    assert(
      await p.evaluate(
        () =>
          document.querySelector("aside").scrollWidth <=
          document.querySelector("aside").clientWidth + 1,
      ),
    );
  };
  await p.click("#contrast");
  await check("Trained");
  await proof("compare");
  await p.click("#bases button:first-child");
  await check("Initial");
  await p.click("#moreWords");
  assert.equal(await p.locator("#odds button:visible").count(), 19);
  await p.locator("#odds button").last().click();
  assert.equal(await p.inputValue("#section"), "Output");
  await p.click("#close");
  await p.click("#settings");
  assert.equal(await p.inputValue("#checkpoint"), "Initial");
  await p.selectOption("#checkpoint", "Trained");
  await p.click("#compareLink");
  await p.fill("#prompt", "hello 🌐");
  await p.waitForFunction(() =>
    document.querySelector("#basisInfo")?.textContent.includes("2 unseen"),
  );
  await check("Trained");
  await fold();
  await p.tap("#examples button:first-child");
  assert.equal(await p.inputValue("#prompt"), "we learn to");
  await check("Trained");
  await proof("compare-fold");
  await p.tap("#bases button:first-child");
  await check("Initial");
  await p.tap("#bases button:last-child");
  await check("Trained");
  await p.tap("#compare summary");
  await p.locator("#benchmarks").scrollIntoViewIfNeeded();
  await proof("benchmark-fold");
  await p.tap("#close");
  await p.tap("#inspect");
  assert.match(await p.textContent("#content"), /Trained decoder/);
  console.log(
    "All 19 posterior pairs, top 3 towers, switching checkpoints, held-out metrics, tap and unseen inputs passed",
  );
});
