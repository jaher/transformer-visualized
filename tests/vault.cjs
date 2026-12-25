const assert = require("node:assert/strict");
require("./district.cjs")(
  "5/2",
  async ({ p, proof, choose, fold, target, index }) => {
    const mode = (attention) => p.selectOption("#vault-attention", attention);
    const bits = (precision) => p.selectOption("#vault-precision", precision);
    await proof("memory");
    const probe = await target("Token 2 · KV 3", [635, 900, 271, 440]);
    assert(probe.includes("128 B / token"));
    assert.equal(await index("layer"), 1);
    assert.equal(await index("head"), 2);
    assert.equal(await index("token"), 1);
    assert.equal(
      await p.innerText("#occupancy"),
      "5 / 5 slots · 640 B used · 0 B padding",
    );
    await p.selectOption("#layer", { index: 2 });
    assert(p.url().endsWith("#flight/5/3"));
    await p.click("#close");
    await choose("Paged");
    await proof("paged");
    await mode("GQA");
    await bits("INT8");
    await proof("groups");
    await target("Head 4 · group 2", [802, 1000, 118, 270]);
    assert.equal(await index("head"), 3);
    assert.match(await p.innerText("#data"), /Head 4 reads KV group 2/);
    assert.equal(
      await p.innerText("#occupancy"),
      "5 / 8 slots · 100 B used · 60 B padding",
    );
    await p.click("#close");
    await mode("MQA");
    await p.click("#inspect");
    assert.equal(
      await p.innerText("#occupancy"),
      "5 / 8 slots · 60 B used · 36 B padding",
    );
    await p.click("#close");
    await mode("MLA");
    await bits("INT4");
    await proof("latent");
    await fold();
    await proof("latent-fold");
    await target("Token 4 · latent", [138, 236, 320, 440, 3], true);
    assert.equal(await index("layer"), 2);
    assert.equal(await index("token"), 3);
    assert.equal(
      await p.innerText("#occupancy"),
      "5 / 8 slots · 30 B used · 18 B padding",
    );
    await p.tap("#close");
    await mode("MHA");
    await p.fill(
      "#prompt",
      "one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen",
    );
    await p.waitForFunction(() =>
      document.querySelector("#meta").textContent.includes("16 tokens"),
    );
    await proof("full-vault-fold");
    await p.tap("#inspect");
    assert.equal(
      await p.innerText("#occupancy"),
      "16 / 16 slots · 320 B used · 0 B padding",
    );
    console.log(
      "KV drawers, four head-to-group layouts, 3 precisions, page padding, deep-linked block and fold touch passed",
    );
  },
);
