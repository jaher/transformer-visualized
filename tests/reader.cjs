const assert = require("node:assert/strict");
require("./district.cjs")("0", async ({ p, proof, fold }) => {
  await p.click("#search");
  await p.fill("#query", "GQA");
  const results = await p
    .locator("#matches a")
    .evaluateAll((els) => els.map((el) => el.hash));
  assert.deepEqual(results.slice(0, 2), [
    "#node/attention-gqa",
    "#node/cache-gqa",
  ]);
  await p.keyboard.press("ArrowDown");
  await p.keyboard.press("ArrowDown");
  assert.equal(await p.evaluate(() => document.activeElement.hash), results[1]);
  await p.keyboard.press("Enter");
  await p.waitForSelector("#source-record");
  assert((await p.innerText("#heading")).includes("Block 1"));
  const href = await p.locator("#related a").first().getAttribute("href");
  assert.equal(href, "#node/attention-gqa");
  await p.locator("#related a").first().click();
  await p.waitForURL(/attention-gqa$/);
  await p.waitForSelector('[data-field="formula"]');
  await proof("reader-gqa");
  await p.click('[data-tag="kv-sharing"]');
  assert.equal(await p.inputValue("#query"), "kv-sharing");
  assert((await p.locator("#matches a").count()) >= 2);
  await p.fill("#query", "nOt_a_trAnsf0rmer_93687498");
  await p.click("#resetFilter");
  assert.equal(await p.locator("#matches a").count(), 256);
  await p.fill("#query", "Kimi K3 Stack");
  await p.keyboard.press("Enter");
  await p.waitForSelector(".portion");
  assert.deepEqual(await p.locator(".portion b").allTextContents(), [
    "69",
    "24",
  ]);
  await p.click("#nodeActions a");
  await p.waitForURL(/flight\/4\/3$/);
  await p.waitForSelector("#headbar");
  assert((await p.innerText("#meta")).includes("BLOCK 3"));
  await p.goBack();
  await p.waitForSelector(".portion");
  await p.keyboard.press("]");
  await p.waitForURL(/deepseek-v4-stack$/);
  await p.keyboard.press("[");
  await p.waitForURL(/kimi-k3-stack$/);
  await fold();
  await p.locator(".portion").first().scrollIntoViewIfNeeded();
  await proof("reader-fold");
  await p.tap("#nearby");
  assert.equal(await p.locator("#matches a").count(), 107);
  await p.selectOption("#district", "-1");
  await p.fill("#query", "Rotary embeddings");
  await p.keyboard.press("Enter");
  await p.waitForURL(/node\/attention-rope$/);
  await p.tap(".try");
  await p.waitForURL(/flight\/2$/);
  assert.equal(
    await p.innerText('#gatebar button[aria-pressed="true"]'),
    "RoPE",
  );
  console.log(
    "Ranked search, keyboard selection, tags, links across districts, proportions, component and fold round trip passed",
  );
});
