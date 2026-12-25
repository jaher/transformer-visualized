const assert = require("node:assert/strict");
require("./district.cjs")("4/2", async ({ p, proof, target, fold, index }) => {
  const { decode } = await import("../decoder.mjs");
  await p.selectOption("#deck-attention", "GQA");
  await p.locator("#headbar button").nth(3).click();
  await p.waitForTimeout(420);
  const example = decode(await p.inputValue("#prompt"), { attention: "GQA" });
  const a = example.layers[1].rows[4].heads[2];
  const start = "Q5 → K1 · " + (a.weights[0] * 100).toFixed(2) + "%";
  const area = [790, 1040, 308, 547, 5];
  await target(start, area);
  await p.waitForSelector(".heat .chosen");
  assert.equal(await index("layer"), 1);
  assert.equal(await index("head"), 2);
  assert.equal(await index("token"), 4);
  assert((await p.innerText("#edge")).includes(a.scores[0].toFixed(4)));
  assert(
    (await p.innerText("#edge")).includes(
      (a.weights[0] * 100).toFixed(3) + "%",
    ),
  );
  await proof("deck-key");
  await p.click("#close");
  await p.selectOption("#deck-mask", "Window 4");
  await p.waitForTimeout(340);
  await target("Q5 → K1 · Masked", area);
  assert((await p.innerText("#edge")).includes("masked to −∞"));
  await p.click("#close");
  await p.waitForTimeout(330);
  await target("Q2 · future · KV 2", [375, 584, 512, 610, 4]);
  assert.equal(await index("token"), 1);
  assert((await p.innerText("#data")).includes("KV GROUP 2"));
  await p.click("#close");
  for (const name of ["MQA", "MLA", "MHA"]) {
    await p.selectOption("#deck-attention", name);
    assert((await p.innerText("#meta")).includes(name));
  }
  await proof("deck-window");
  await fold();
  await p.waitForTimeout(650);
  await target("Q5 → K1 · Masked", [92, 252, 478, 608, 3], true);
  assert((await p.innerText("#edge")).includes("0.000%"));
  assert.equal(await index("token"), 4);
  assert((await p.innerText("#edge")).includes("K1 “The”"));
  await p.tap("#close");
  await p.fill(
    "#prompt",
    Array.from({ length: 16 }, (_, i) => "t" + i).join(" "),
  );
  await p.waitForFunction(() =>
    document.querySelector("#meta").textContent.includes("Q16"),
  );
  await proof("deck-long-fold");
  await target("Q16 → K16 ·", [174, 247, 548, 622, 2], true);
  assert.equal(await index("token"), 15);
  assert((await p.innerText("#edge")).includes("K16 “t15”"));
  await p.tap("#close");
  await p.fill("#prompt", "hello");
  await p.waitForFunction(() =>
    document.querySelector("#meta").textContent.includes("1 token"),
  );
  await p.waitForTimeout(320);
  await target("Q1 → K1 · 100.00%", [139, 191, 421, 520], true);
  assert.equal(await p.locator(".heat button").count(), 1);
  console.log(
    "Live GQA key, window exclusion, projections, four groupings and 1/5/16-token fold mask taps passed",
  );
});
