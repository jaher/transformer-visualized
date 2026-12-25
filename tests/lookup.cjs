const assert = require("node:assert/strict");
require("./district.cjs")(
  "1",
  async ({ p, proof, choose, fold, target, index }) => {
    const { decode } = await import("../decoder.mjs");
    const initial = await p.inputValue("#prompt");
    const check = async (m, t, d) => {
      assert.equal(await p.inputValue("#section"), "Input");
      assert.equal(await index("token"), t);
      assert.equal(await index("channel"), d);
      const [e, offset, input] = [m.embeddings[t], m.offsets[t], m.input[t]];
      const labels = await p
        .locator("#data .tensor")
        .evaluateAll((list) =>
          list.map((el) =>
            Array.from(el.children, (item) =>
              Number(item.title.split("] ")[1]),
            ),
          ),
        );
      assert.deepEqual(labels[0], e);
      // The backends for Math.sin may differ in the final binary digits.
      assert.equal(labels[1].length, 16);
      assert.equal(labels[2].length, 16);
      for (let j = 0; j < 16; j++) {
        assert(Math.abs(labels[1][j] - offset[j]) < 1e-14);
        assert.equal(labels[0][j] + labels[1][j], labels[2][j]);
        assert(Math.abs(labels[2][j] - input[j]) < 1e-14);
      }
      const sum =
        "E " +
        e[d].toFixed(6) +
        " + P (" +
        offset[d].toFixed(6) +
        ") = " +
        input[d].toFixed(6);
      assert.equal(await p.innerText("#lookup"), sum);
    };
    await p.waitForSelector("#lane");
    await proof("embedding");
    await target("E2 · C7 ·", [438, 890, 215, 505, 5]);
    await check(decode(initial), 1, 6);
    await p.click("#close");
    assert.equal(await index("lane"), 1);
    assert.equal(await index("component"), 6);
    await choose("Sinusoidal");
    await p.selectOption("#lane", { index: 2 });
    await p.selectOption("#component", { index: 14 });
    await p.click("#inspect");
    await check(decode(initial, { position: "Sinusoidal" }), 2, 14);
    await proof("embedding-sine");
    await p.fill("#prompt", "雪 🌱 ! 雪");
    await p.waitForFunction(
      () => document.querySelector("#token")?.options.length === 4,
    );
    await check(decode("雪 🌱 ! 雪", { position: "Sinusoidal" }), 2, 14);
    await p.click("#close");
    const long = Array.from({ length: 20 }, (_, i) => "t" + (i + 1)).join(" ");
    await p.fill("#prompt", long);
    await p.waitForFunction(
      () => document.querySelector("#lane")?.options.length === 16,
    );
    await p.selectOption("#lane", { index: 15 });
    await p.selectOption("#component", { index: 15 });
    await proof("embedding-long");
    await p.click("#inspect");
    await check(decode(long, { position: "Sinusoidal" }), 15, 15);
    assert.match(await p.innerText("#data"), /4 earlier tokens omitted/i);
    await p.click("#close");
    await fold();
    await p.selectOption("#embeddingMode", "None");
    await p.selectOption("#lane", { index: 0 });
    await p.selectOption("#component", { index: 0 });
    await proof("embedding-long-fold");
    await p.fill("#prompt", "light");
    await p.waitForFunction(
      () => document.querySelector("#lane")?.options.length === 1,
    );
    await p.locator("#prompt").blur();
    await target("E1 · C12 ·", [104, 229, 345, 469, 3], true);
    await check(decode("light", { position: "None" }), 0, 11);
    await proof("embedding-tap-fold");
    await p.click("#close");
    await p.fill("#prompt", "");
    await p.waitForFunction(() =>
      document.querySelector("#lane")?.textContent.includes("∅"),
    );
    await p.click("#inspect");
    assert.match(await p.innerText("#data"), /Empty prompt/i);
    console.log(
      "Live E + P, Unicode tokens, 16 × 16 context, empty input, channel controls and fold tap passed",
    );
  },
);
