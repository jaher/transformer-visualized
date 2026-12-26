const assert = require("node:assert/strict");
require("./district.cjs")("0", async ({ p, fold, index, proof }) => {
  const { decode } = await import("../decoder.mjs");
  let count = 0;
  for (const [width, prompt, position] of [
    [1360, "The future of intelligence is", "RoPE"],
    [
      344,
      "This is a full length input with exactly sixteen token cases made for examining narrow positions",
      "Sinusoidal",
    ],
  ]) {
    if (width === 344) await fold();
    const model = decode(prompt, { position });
    const n = model.tokens.length;
    const height = p.viewportSize().height;
    for (let k = 0; k < 8; k++) {
      const d = 2 * k + Number(width === 344),
        token = k === 7 ? n - 1 : k % n;
      const z =
        (token - (n - 1) / 2) * Math.min(0.94, 6 / n) +
        (d >= 8 ? 0.192 : -0.192) * Math.min(0.65, 4.8 / n);
      const pose = [
        -14.373,
        0.136 * (3.5 - (d % 8)),
        z,
        -(width === 344 ? 1.12 : 1.66),
        0.082,
        0.116,
      ]
        .map((x) => Number(x.toFixed(6)))
        .join(",");
      const path =
        "#flight/0?view=1&pose=" +
        pose +
        "&position=" +
        position +
        "&prompt=" +
        encodeURIComponent(prompt);
      const caption = await p.evaluate(async (hash) => {
        await new Promise((resolve) => {
          addEventListener(
            "hashchange",
            () =>
              requestAnimationFrame(() =>
                requestAnimationFrame(() => resolve()),
              ),
            { once: true },
          );
          location.hash = hash;
        });
        document
          .getElementById("world")
          .dispatchEvent(
            new PointerEvent("pointermove", {
              clientX: innerWidth / 2,
              clientY: innerHeight / 2,
            }),
          );
        const tip = document.getElementById("tip");
        return tip.hidden ? "" : tip.textContent;
      }, path);
      const v = model.embeddings[token][d],
        offset = model.offsets[token][d];
      assert.equal(
        caption,
        model.tokens[token] +
          " · E" +
          (d + 1) +
          " · " +
          v.toFixed(5) +
          " · Inspect token " +
          (token + 1),
      );
      if (k === 5)
        await p.screenshot({ path: "/tmp/proof/case-" + width + ".png" });
      if (width === 344) await p.touchscreen.tap(width / 2, height / 2);
      else await p.mouse.click(width / 2, height / 2);
      await p.waitForSelector("#lookup", { timeout: 3500 });
      assert.equal(await p.inputValue("#section"), "Input");
      assert.equal(await index("token"), token);
      assert.equal(await index("channel"), d);
      assert.equal(
        await p.innerText("#lookup"),
        "E " +
          v.toFixed(6) +
          " + P (" +
          offset.toFixed(6) +
          ") = " +
          (v + offset).toFixed(6),
      );
      count++;
      if (k === 5) await proof("case-detail-" + width);
      await p.click("#close");
      await p.waitForSelector("aside", { state: "hidden" });
    }
  }
  console.log(
    count,
    "channel taps on the entrance matched raw embeddings, position offsets and input values. Tested both case widths.",
  );
});
