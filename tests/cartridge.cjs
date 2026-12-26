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
  ])
    for (const raised of [false, true]) {
      if (width === 344) await fold();
      const model = raised
        ? decode("the", {
            architecture: "Encoder–decoder",
            source: prompt,
            position,
          }).encoder
        : decode(prompt, { position });
      const n = model.tokens.length;
      const height = p.viewportSize().height;
      for (let k = 0; k < 8; k++) {
        const d = 2 * k + Number(width === 344),
          token = k === 7 ? n - 1 : k % n;
        const z =
          (raised ? -11 : 0) +
          (token - (n - 1) / 2) *
            (raised ? Math.min(0.86, 5 / n) : Math.min(0.94, 6 / n)) +
          (d >= 8 ? 0.192 : -0.192) *
            (raised ? Math.min(0.713, 4.05 / n) : Math.min(0.65, 4.8 / n));
        const pose = [
          -14.373,
          (raised ? 2.399 : 0) + 0.136 * (3.5 - (d % 8)),
          z,
          -(width === 344 ? 1.12 : 1.66),
          0.082,
          0.116,
        ]
          .map((x) => Number(x.toFixed(6)))
          .join(",");
        const path = raised
          ? "#flight/dual?" +
            new URLSearchParams({
              view: 1,
              pose,
              position,
              architecture: "Encoder–decoder",
              prompt: "the",
              source: prompt,
            })
          : "#flight/0?view=1&pose=" +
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
          document.getElementById("world").dispatchEvent(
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
          (raised ? "Source " + (token + 1) + " · " : "") +
            model.tokens[token] +
            " · E" +
            (d + 1) +
            " · " +
            v.toFixed(5) +
            (raised ? " · Inspect block 1" : " · Inspect token " + (token + 1)),
        );
        if (k === 5)
          await p.screenshot({
            path:
              "/tmp/proof/" +
              (raised ? "source-" : "") +
              "case-" +
              width +
              ".png",
          });
        if (width === 344) await p.touchscreen.tap(width / 2, height / 2);
        else await p.mouse.click(width / 2, height / 2);
        await p.waitForSelector("#lookup", { timeout: 3500 });
        assert.equal(
          await p.inputValue("#section"),
          raised ? "Source input" : "Input",
        );
        assert.equal(await index(raised ? "sourceToken" : "token"), token);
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
        if (raised) {
          await p.selectOption("#layer", { index: 2 });
          const block = await p
            .locator("#data .tensor")
            .last()
            .locator("span.term")
            .getAttribute("title");
          assert(
            Math.abs(
              Number(block.split("] ")[1]) -
                model.layers[1].rows[token].output[d],
            ) < 1e-12,
          );
        }
        if (k === 5)
          await proof((raised ? "source-" : "") + "case-detail-" + width);
        await p.click("#close");
        await p.waitForSelector("aside", { state: "hidden" });
      }
    }
  console.log(
    count,
    "encoder and decoder channel taps matched raw embeddings, position offsets and input values. Tested both case widths.",
  );
});
