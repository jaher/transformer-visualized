const assert = require("node:assert/strict");
require("./district.cjs")(
  "10",
  async ({ p, proof, choose, fold, target, index }) => {
    const { decode } = await import("../decoder.mjs");
    const { precisionTrace } = await import("../cache.mjs");
    const model = (precision) =>
      decode("The future of intelligence is", { precision });
    const check = async (precision, l, t, d) => {
      const expected = precisionTrace(model(precision).layers[l], t, d);
      const binary = (await p.locator("#bits button").allTextContents()).join(
        "",
      );
      assert.equal(binary, expected.binary);
      assert(
        (await p.innerText("#quantEquation")).includes(
          expected.packet.values[expected.d].toPrecision(7),
        ),
      );
      const desc = await p.innerText("#bitDetail");
      assert(desc.includes("byte offset " + expected.pageByte));
      return expected;
    };
    await proof("binary32");
    await target("Sign bit 31", [470, 559, 195, 299, 4]);
    assert.equal(await p.inputValue("#section"), "Quantization");
    await check("FP32", 2, 4, -1);
    assert.equal(await p.getAttribute("#bits", "data-bit"), "0");
    await p.locator("#bits button").nth(15).click();
    assert.match(await p.innerText("#bitDetail"), /Fraction · bit 16/);
    await p.click("#close");
    await choose("FP8");
    await proof("binary8");
    const cap = await target("Value ", [870, 1060, 222, 500, 4]);
    const d = 15 + parseInt(cap.split(" ")[1]);
    assert.equal(await index("scalar"), d + 1);
    await check("FP8", 2, 4, d);
    await p.selectOption("#layer", { index: 0 });
    assert(p.url().endsWith("#flight/10/1"));
    await p.selectOption("#token", { index: 1 });
    await p.selectOption("#scalar", { index: 7 });
    await p.locator("#bits button").nth(3).click();
    await check("FP8", 0, 1, 6);
    assert.match(await p.innerText("#bitDetail"), /Exponent · bit 4/);
    await proof("float8-compare");
    await p.click("#close");
    await choose("INT8");
    await p.click("#inspect");
    await check("INT8", 0, 4, -1);
    await p.click("#close");
    await choose("INT4");
    await fold();
    await proof("binary4-fold");
    await target("Integer bit ", [53, 179, 350, 452, 4], true);
    await p.selectOption("#scalar", { index: 2 });
    const { raw } = await check("INT4", 0, 4, 1);
    assert(
      (await p.innerText("#bitDetail")).includes(
        "upper half of 0x" + raw.toString(16).padStart(2, "0"),
      ),
    );
    await proof("nibble-fold");
    await p.evaluate(() => (location.hash = "node/techniques-fp8"));
    await p.getByText("Try FP8", { exact: true }).click();
    assert.equal(
      await p.locator('#gatebar [aria-pressed="true"]').textContent(),
      "FP8",
    );
    console.log(
      "All four KV formats, physical bit and scalar picking, exponent and fraction lanes, packed upper nibble and FP8 shortcut passed",
    );
  },
);
