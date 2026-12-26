const assert = require("node:assert/strict");
require("./district.cjs")("4/2", async ({ p, proof, index, fold }) => {
  const { decode } = await import("../decoder.mjs");
  const { scoreRow } = await import("../score-row.mjs");
  let picks = 0,
    values = 0;
  for (const width of [1360, 344]) {
    if (width === 344) await fold();
    const cfg = {
      architecture: "Encoder–decoder",
      attention: width === 344 ? "MLA" : "GQA",
      mask: "Window 4",
      precision: "INT4",
      source: "We see the sky",
    };
    const prompt =
      width === 344
        ? Array.from({ length: 16 }, (_, i) => "q" + i).join(" ")
        : "We can see a distant light";
    const m = decode(prompt, cfg);
    const hash =
      "#flight/4/2?" + new URLSearchParams({ ...cfg, prompt, view: 1, h: 3 });
    await p.evaluate(
      (hash) =>
        new Promise((done) => {
          window.addEventListener(
            "hashchange",
            () =>
              requestAnimationFrame(() => requestAnimationFrame(() => done())),
            { once: true },
          );
          location.hash = hash;
        }),
      hash,
    );
    await p.keyboard.press("i");
    await p.waitForSelector("#scoreNote");
    assert.equal(await index("head"), 2);
    assert.equal(await index("layer"), 1);
    const select = (id, i) => p.selectOption("#" + id, { index: i });
    for (const mode of ["Attention", "Encoder", "Cross-attention"]) {
      await p.selectOption("#section", { label: mode });
      const q = mode === "Encoder" ? 1 : m.tokens.length - 2;
      await select(mode === "Encoder" ? "sourceToken" : "token", q);
      const expected = scoreRow(m, 1, 2, q, mode);
      const buttons = p.locator("#scoreNote button");
      assert.equal(await buttons.count(), expected.terms.length);
      for (const t of expected.terms) {
        const key = buttons.nth(t.k);
        await key.scrollIntoViewIfNeeded();
        // Place the small key buttons away from the sticky title.
        await key.evaluate((e) =>
          e.scrollIntoView({ block: "center", behavior: "instant" }),
        );
        await key.tap();
        assert.equal(await key.getAttribute("aria-pressed"), "true");
        if (mode === "Attention") {
          const heat = await p.evaluate(() =>
            [...document.querySelectorAll(".heat button")].indexOf(
              document.querySelector(".heat .chosen"),
            ),
          );
          assert.equal(heat, q * m.tokens.length + t.k);
        } else
          assert.equal(
            await index(mode === "Encoder" ? "originKey" : "sourceToken"),
            t.k,
          );
        const sample = await p.locator("#scoreNote").evaluate((e) => ({
          read: [...e.querySelectorAll("[data-n]")].map((x) => +x.dataset.n),
          mask: e.querySelector(".mask-step")?.textContent || "",
          active: document.activeElement.dataset.key,
          overflow: [...e.querySelectorAll("span,button,.score-strip")]
            .filter((n) => n.scrollWidth > n.clientWidth + 1 && n.clientWidth)
            .map((n) => n.outerHTML),
        }));
        assert.deepEqual(sample.overflow, []);
        assert.equal(+sample.active, t.k);
        assert.equal(sample.mask, t.mask ? t.mask + " · score becomes −∞" : "");
        const reference = [
          ...t.products,
          t.dot,
          t.raw,
          expected.max,
          t.shift,
          t.exp,
          expected.sum,
          t.weight,
          ...t.V,
          ...t.contribution,
          ...expected.value,
        ];
        assert.equal(sample.read.length, reference.length);
        sample.read.forEach((x, i) =>
          assert(
            x === reference[i] || Math.abs(x - reference[i]) < 1e-12,
            x + " vs " + reference[i],
          ),
        );
        values += sample.read.length;
        if (mode === "Attention" && [0, q].includes(t.k))
          await proof("score-" + width + "-" + (t.k ? "selected" : "masked"));
        picks++;
      }
    }
    await p.click("#close");
  }
  console.log(
    picks,
    "key picks,",
    values,
    "precise products, stable softmax operands, probabilities, value contributions and totals at two widths",
  );
});
