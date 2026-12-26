const assert = require("node:assert/strict");
const { Vector3 } = require("three");
require("./district.cjs")("dual", async ({ p, proof, fold, index }) => {
  const { decode } = await import("../decoder.mjs");
  const { sourceLane } = await import("../source-rack.mjs");
  const { encoderArc } = await import("../exchange.mjs");
  const { gateLamps } = await import("../gate-lamps.mjs");
  const words = Array.from({ length: 16 }, (_, i) => "term" + i).join(" ");
  const cfg = {
    architecture: "Encoder–decoder",
    norm: "LayerNorm",
    mlp: "MoE",
    attention: "MLA",
    precision: "INT4",
  };
  async function aim(settings, position, offset) {
    const pose = [...position.toArray(), ...offset.toArray()].join(",");
    const hash =
      "#flight/dual?" + new URLSearchParams({ view: 1, ...settings, pose });
    return p.evaluate(async (hash) => {
      await new Promise((resolve) => {
        addEventListener(
          "hashchange",
          () => requestAnimationFrame(() => requestAnimationFrame(resolve)),
          { once: true },
        );
        location.hash = hash;
      });
      const el = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
      el.dispatchEvent(
        new PointerEvent("pointermove", {
          clientX: innerWidth / 2,
          clientY: innerHeight / 2,
        }),
      );
      return document.getElementById("tip").textContent;
    }, hash);
  }
  let count = 0;
  for (const width of [1360, 344]) {
    if (width === 344) await fold();
    const y = p.viewportSize().height / 2;
    const activate = () =>
      width === 344
        ? p.touchscreen.tap(width / 2, y)
        : p.mouse.click(width / 2, y);
    // With a dense prompt, the line of sight through Q16/K13 intersects
    // a real decoder ribbon 0.44 units from the eye, before the gate at 0.88.
    const dense = { ...cfg, source: words, prompt: words };
    const gate = gateLamps(decode(words, dense), 0, 0)[3].lamps[5];
    for (const dy of [0.059, 0.51]) {
      const hit = await aim(dense, gate.center, new Vector3(0.874, dy, 0.072));
      const visible = dy > 0.1;
      assert(
        hit.startsWith(
          visible ? gate.caption : "Head 1 · term15 → term12 · 5.76%",
        ),
        [width, dy, hit].join(" "),
      );
      await activate();
      await p.waitForSelector(visible ? "#normEquation" : "#scoreNote");
      assert.equal(await index("token"), 15);
      if (visible) assert.equal(await index("channel"), 13);
      else {
        assert.equal(await index("head"), 0);
        assert.equal(await p.inputValue("#section"), "Attention");
      }
      await p.click("#close");
    }
    const n = width === 344 ? 16 : 5;
    const source = words.split(" ").slice(0, n).join(" ");
    const settings = { ...cfg, prompt: "the", source };
    const model = decode(settings.prompt, settings);
    for (let l = 0; l < 3; l++)
      for (let h = 0; h < 4; h++) {
        const q = (l + h) % 2 ? n - 1 : 0,
          k = n - 1 - q;
        const curve = encoderArc(
          -9.6 + 7 * l + 0.626 + h * 0.645,
          sourceLane(k, n),
          sourceLane(q, n),
        );
        const point = curve(0.25);
        const offset = new Vector3(-0.662, 0.253, 0.131);
        const hit = await aim(settings, point, offset);
        const weight = model.encoder.layers[l].rows[q].heads[h].weights[k];
        const caption =
          "H" + (h + 1) + " · Q" + (q + 1) + " → K" + (k + 1) + " · ";
        assert(
          hit.includes(caption + (weight * 100).toFixed(2) + "%"),
          JSON.stringify([width, l, h, q, k, caption, hit]),
        );
        await activate();
        await p.waitForSelector("#scoreNote");
        assert.equal(await p.inputValue("#section"), "Encoder");
        assert.equal(await index("layer"), l);
        assert.equal(await index("head"), h);
        assert.equal(await index("originKey"), k);
        assert.equal(await index("sourceToken"), q);
        assert.equal(
          await p.textContent("#sourceRead"),
          caption + (weight * 100).toFixed(3) + "%",
        );
        if (h === 1 && l === 1) await proof("encoder-key-" + width);
        await p.click("#close");
        count++;
      }
  }
  console.log(
    count,
    "first/last source edges, 4 near/occluded contacts and exact key selections passed",
  );
});
