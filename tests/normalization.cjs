const assert = require("node:assert/strict");
require("./district.cjs")("0", async ({ p, index, proof, fold }) => {
  const { decode } = await import("../decoder.mjs");
  const { gateResult, gateX } = await import("../normalization.mjs");
  let clicks = 0,
    channels = 0;
  for (const width of [1360, 344]) {
    if (width === 344) await fold();
    const cfg = {
      architecture: "Encoder–decoder",
      norm: width === 344 ? "RMSNorm" : "LayerNorm",
      mlp: "MoE",
      attention: "GQA",
      source: "The sky",
    };
    const prompt = "we see the clear sky";
    const model = decode(prompt, cfg);
    const y = p.viewportSize().height / 2;
    const near = (a, b) => assert(Math.abs(a - b) < 1e-12, a + " vs " + b);
    async function verify(l, t, s, d) {
      assert.equal(await index("layer"), l);
      assert.equal(await index("token"), t);
      assert.equal(await index("normSite"), s);
      assert.equal(await index("channel"), d);
      const gate = gateResult(model, l, t, s);
      const read = await p.evaluate(() => {
        const vals = (id) =>
          Array.from(document.querySelectorAll(id + " span"), (x) => +x.title);
        const tensors = [...document.querySelectorAll("#data .tensor")].map(
          (node) => [...node.children].map((v) => +v.title.split("] ")[1]),
        );
        const panel = document.querySelector("aside");
        return {
          v: vals("#normEquation"),
          base: vals("#normScale"),
          tensors,
          excess: panel.scrollWidth - panel.clientWidth,
        };
      });
      assert.equal(read.v.length, 4);
      assert.equal(read.excess, 0);
      [gate.input[d], gate.center, gate.divisor, gate.stat.output[d]].forEach(
        (x, i) => near(x, read.v[i]),
      );
      near(read.base[0], cfg.norm === "RMSNorm" ? gate.ms : gate.stat.variance);
      for (let j = 0; j < 16; j++) {
        near(read.tensors[0][j], gate.input[j]);
        near(read.tensors.at(-2)[j], gate.stat.output[j]);
        near(read.tensors.at(-1)[j], (gate.input[j] - gate.center) ** 2);
        channels += 3;
      }
    }
    for (let l = 0; l < 3; l++)
      for (const site of [0, 1]) {
        const pose = [gateX(l, site), 1.554, 2.836, -0.812, 0, 0].join(",");
        const hash =
          "#flight/dual?" +
          new URLSearchParams({ ...cfg, prompt, view: 1, pose });
        await p.evaluate(
          (hash) =>
            new Promise((res) => {
              addEventListener(
                "hashchange",
                () => requestAnimationFrame(() => requestAnimationFrame(res)),
                { once: true },
              );
              location.hash = hash;
            }),
          hash,
        );
        await p.mouse.move(width / 2, y);
        assert(
          (await p.textContent("#tip")).includes(
            gateResult(model, l, 4, site).name,
          ),
          [width, l, site, await p.textContent("#tip")].join(" "),
        );
        if (width === 344) await p.touchscreen.tap(width / 2, y);
        else await p.mouse.click(width / 2, y);
        await p.waitForSelector("#normEquation");
        await verify(l, 4, site, 0);
        clicks++;
        await p.selectOption("#channel", { index: 13 });
        await p.selectOption("#token", { index: 1 });
        await verify(l, 1, site, 13);
        if (l === 1 && site === 1) await proof("norm-mlp-" + width);
        await p.selectOption("#normSite", { index: 2 });
        await verify(l, 1, 2, 13);
        await p.click("#close");
      }
  }
  console.log(
    clicks,
    "gate clicks,",
    channels,
    "input, normalized and square terms, residual and cross-gate switches verified",
  );
});
