const assert = require("node:assert/strict");
require("./district.cjs")(
  "cross/3",
  async ({ p, index, target, proof, fold }) => {
    const { decode } = await import("../decoder.mjs");
    const { link } = await import("../links.mjs");
    const prompt = await p.inputValue("#prompt");
    let model = decode(prompt, { architecture: "Encoder–decoder" });
    const select = (id, i) => p.selectOption("#" + id, { index: i });
    async function verify(cross, l, q, h, k) {
      const edge = link(model, cross, l, q, h, k);
      const text =
        "H" +
        (h + 1) +
        " · Q" +
        (q + 1) +
        " → K" +
        (k + 1) +
        " · " +
        (edge.weights[k] * 100).toFixed(3) +
        "%";
      assert.equal(await p.textContent("#sourceRead"), text);
      for (const [control, expected] of [
        ["sourceKey", k],
        ["sourceLayer", l],
        ["sourceHead", h],
        ["sourceLane", q],
        ["layer", l],
        ["head", h],
      ]) {
        assert.equal(await index(control), expected, control);
      }
      const vectors = await p.evaluate(() =>
        Array.from(document.querySelectorAll("#data .tensor"), (node) =>
          Array.from(node.children, (x) => Number(x.title.split("] ")[1])),
        ),
      );
      [
        edge.Q,
        edge.K,
        edge.V,
        edge.scaled,
        edge.scores,
        edge.weights,
        edge.contribution,
        edge.value,
      ].forEach((row, i) => {
        assert.equal(vectors[i].length, row.length);
        row.forEach((v, j) => assert(Math.abs(vectors[i][j] - v) < 1e-10));
      });
    }
    assert.equal(await index("sourceLayer"), 2);
    await select("sourceLayer", 1);
    await proof("bridge");
    const incoming = await target("H1 · Q5 → K3", [500, 802, 210, 500, 3]);
    assert(incoming.includes("signal"));
    await verify(true, 1, 4, 0, 2);
    await select("layer", 0);
    await select("head", 3);
    await select("sourceToken", 1);
    await select("token", 1);
    await verify(true, 0, 1, 3, 1);
    await proof("bridge-details");
    await p.click("#close");
    await p.click("#sourceNav");
    assert(p.url().endsWith("#flight/encoder/1"));
    await select("sourceLane", 0);
    await select("sourceKey", 2);
    await select("sourceHead", 2);
    await p.click("#inspect");
    await verify(false, 0, 0, 2, 2);
    await select("originKey", 1);
    await select("sourceToken", 2);
    await select("layer", 2);
    await verify(false, 2, 2, 2, 1);
    assert(p.url().endsWith("#flight/encoder/3"));
    await fold();
    await p.waitForTimeout(580);
    await verify(false, 2, 2, 2, 1);
    await p.click("#close");
    await proof("bridge-fold");
    await target("Head 4 ·", [230, 300, 370, 511, 3], true);
    await verify(false, 2, 2, 3, link(model, false, 2, 2, 3).best);
    await p.click("#close");
    for (const length of [1, 16]) {
      await p.click("#settings");
      const source = Array.from({ length }, (_, j) => "z" + j).join(" ");
      await p.fill("#sourceText", source);
      await p.click("#applySource");
      model = decode(prompt, { architecture: "Encoder–decoder", source });
      await p.waitForTimeout(240);
      await select("sourceLane", 0);
      await select("sourceKey", length - 1);
      await proof("source-" + length + "-fold");
      await p.click("#inspect");
      await verify(false, 1, 0, await index("head"), length - 1);
      assert(
        await p.evaluate(
          () =>
            document.getElementById("content").scrollWidth <=
            document.getElementById("content").clientWidth,
        ),
      );
      await p.click("#close");
    }
    await p.click("#sourceNav");
    await proof("cross-16-fold");
    console.log(
      "Source and cross projection picks, links, layer changes and 1/3/16 token controls passed",
    );
  },
);
