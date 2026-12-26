const assert = require("node:assert/strict");
require("./district.cjs")("dual", async ({ p, proof, index, fold }) => {
  const { decode } = await import("../decoder.mjs");
  const { records, centerX, shelf } = await import("../bookshelf.mjs");
  let taps = 0,
    channels = 0;
  for (const [width, norm, n] of [
    [1360, "RMSNorm", 3],
    [344, "LayerNorm", 16],
  ]) {
    if (width === 344) await fold();
    const { height } = p.viewportSize();
    const source = Array.from({ length: n }, (_, i) => "m" + i).join(" ");
    const cfg = { architecture: "Encoder–decoder", norm, source, mlp: "MoE" };
    const model = decode("the sky", cfg);
    const storage = records(model);
    async function aim(...v) {
      const pose = v.map((n) => Number(n.toFixed(6))).join(",");
      const hash =
        "#flight/dual?" +
        new URLSearchParams({ view: "1", prompt: "the sky", ...cfg, pose });
      return p.evaluate(async (hash) => {
        await new Promise((res) => {
          addEventListener(
            "hashchange",
            () => requestAnimationFrame(() => requestAnimationFrame(res)),
            { once: true },
          );
          location.hash = hash;
        });
        document.querySelector("#world").dispatchEvent(
          new PointerEvent("pointermove", {
            clientX: innerWidth / 2,
            clientY: innerHeight / 2,
          }),
        );
        const tip = document.querySelector("#tip");
        return tip.hidden ? "" : tip.textContent;
      }, hash);
    }
    await aim(
      centerX,
      4.66,
      -11,
      ...(width === 344 ? [4.112, 5.66, 9.13] : [2.39, 4.35, 5.71]),
    );
    await p.mouse.move(width / 2, height / 2);
    await proof("memory-shelves-" + width);
    const confirm = async (query, d) => {
      assert.equal(await index("sourceToken"), query);
      assert.equal(await index("channel"), d);
      assert.equal(await p.inputValue("#section"), "Cross-attention");
      const x = model.encoder.layers.at(-1).rows[query].output;
      const expected = model.encoder.context[query];
      const mean = norm === "LayerNorm" ? x.reduce((a, b) => a + b) / 16 : 0;
      const divisor = Math.sqrt(
        x.reduce((a, b) => a + (b - mean) ** 2, 0) / 16 + 1e-5,
      );
      const format = (n) => n.toFixed(4);
      assert.equal(
        await p.innerText("#memoryEquation"),
        "(" +
          format(x[d]) +
          " − " +
          format(mean) +
          ") / " +
          format(divisor) +
          " = " +
          format(expected[d]),
      );
      const rows = await p
        .locator("#data .tensor")
        .evaluateAll((list) =>
          list
            .slice(8, 11)
            .map((e) =>
              Array.from(e.children, (el) => Number(el.title.split("] ")[1])),
            ),
        );
      assert.equal(rows.length, 3);
      [expected, x, expected].forEach((vector, i) => {
        assert.equal(rows[i].length, 16);
        vector.forEach((v, j) => {
          assert(Math.abs(v - rows[i][j]) < 1e-10);
          channels++;
        });
      });
    };
    for (const key of [0, n - 1]) {
      const record = storage[key];
      const side = key === 0 ? -1 : 1;
      for (const [top, d] of [
        [true, 0],
        [true, 15],
        [true, 7],
        [false, 5],
        [false, 14],
      ]) {
        const c = record.cells[d];
        const caption = top
          ? await aim(...c.p.toArray(), 0, 1.37, 0.008)
          : await aim(
              centerX,
              shelf(d),
              record.z + side * 0.5 * record.depth,
              0,
              0.01,
              side * 1.722,
            );
        assert(
          caption.startsWith(c.caption + " · "),
          caption + " vs " + c.caption,
        );
        if (top && d === 7 && key === 0)
          await p.screenshot({
            path: "/tmp/proof/memory-pad-" + width + ".png",
          });
        if (width === 344) await p.touchscreen.tap(width / 2, height / 2);
        else await p.mouse.click(width / 2, height / 2);
        await p.waitForSelector("#memoryEquation", { timeout: 4000 });
        taps++;
        await confirm(key, d);
        if (!top && d === 5) {
          await p.selectOption("#sourceToken", { index: n - 1 - key });
          await p.selectOption("#channel", { index: 11 });
          await confirm(n - 1 - key, 11);
          if (key === 0) await proof("memory-equation-" + width);
        }
        await p.click("#close");
      }
    }
  }
  console.log(
    taps,
    "memory roof and wall picks and",
    channels,
    "final-state and normalized channels matched at both widths",
  );
});
