const assert = require("node:assert/strict");
require("./district.cjs")("0", async ({ p, proof, index, fold }) => {
  const { decode } = await import("../decoder.mjs");
  const { gateLamps } = await import("../gate-lamps.mjs");
  let clicks = 0;
  const decoderPrompt = await p.inputValue("#prompt");
  for (const w of [1360, 344]) {
    if (w === 344) await fold();
    const y = p.viewportSize().height / 2;
    const cfg = {
      norm: w === 344 ? "LayerNorm" : "RMSNorm",
      architecture: "Encoder–decoder",
      attention: "MLA",
      precision: "INT4",
      mlp: "MoE",
    };
    for (const source of [false, true]) {
      const words = Array.from({ length: 16 }, (_, i) => "term" + i).join(" ");
      cfg.source = w === 344 ? words : "sun";
      const prompt = source ? (w === 344 ? "sky" : words) : decoderPrompt;
      const model = decode(prompt, cfg);
      for (let layer = 0; layer < 3; layer++)
        for (const site of source ? [0, 1] : [0, 1, 2]) {
          const surfaces = gateLamps(model, layer, site, source);
          // Vary the camera approach and use both halves of the crossbar.
          for (const direction of [0, 1, 2]) {
            const surface =
              surfaces[direction * 2 + ((layer + site + direction) % 2)];
            const lamp =
              surface.lamps[
                (layer * 5 + site * 4 + direction * 3 + (w === 344 ? 2 : 0)) % 8
              ];
            const { normal } = surface;
            const offset = normal.clone().multiplyScalar(0.874);
            offset.z += 0.072;
            if (normal.x || normal.z) offset.y = 0.059;
            else offset.x = -0.224;
            const pose = [...lamp.center.toArray(), ...offset.toArray()].join(
              ",",
            );
            const hash =
              "#flight/dual?" +
              new URLSearchParams({ view: 1, ...cfg, prompt, pose });
            const read = await p.evaluate(async (hash) => {
              await new Promise((resolve) => {
                addEventListener(
                  "hashchange",
                  () =>
                    requestAnimationFrame(() => requestAnimationFrame(resolve)),
                  { once: true },
                );
                location.hash = hash;
              });
              const el = document.elementFromPoint(
                innerWidth / 2,
                innerHeight / 2,
              );
              el.dispatchEvent(
                new PointerEvent("pointermove", {
                  clientX: innerWidth / 2,
                  clientY: innerHeight / 2,
                }),
              );
              return [el.id, document.getElementById("tip").textContent];
            }, hash);
            assert.equal(read[0], "world");
            assert.equal(
              read[1],
              lamp.caption + " · Inspect block " + (layer + 1),
              JSON.stringify([
                w,
                source,
                layer,
                site,
                direction,
                lamp.key.channel,
                read,
              ]),
            );
            if (direction === 2 && layer === 1 && site === 2)
              await proof("cross-plate-" + w);
            if (direction === 2 && layer === 1 && site === 1)
              await proof((source ? "source-plate-" : "gate-plate-") + w);
            if (w === 344) await p.touchscreen.tap(w / 2, y);
            else await p.mouse.click(w / 2, y);
            await p.waitForSelector("#normEquation", { timeout: 4000 });
            assert.equal(await index("normSite"), site);
            assert.equal(await index("token"), lamp.token);
            if (source) {
              assert.equal(await p.inputValue("#section"), "Encoder norm");
              assert.equal(
                await index("sourceToken"),
                model.encoder.tokens.length - 1,
              );
              assert(await p.isHidden("#token"));
              assert(await p.isHidden("#head"));
              assert(await p.locator("#normSite option").nth(2).isDisabled());
            }
            assert.equal(await index("channel"), lamp.key.channel);
            assert.equal(await index("layer"), layer);
            const terms = await p
              .locator("#normEquation span")
              .evaluateAll((s) => s.map((e) => +e.title));
            assert(Math.abs(terms[0] - lamp.before) < 1e-12);
            assert(Math.abs(terms[3] - lamp.after) < 1e-12);
            if (source && layer === 1 && site === 1 && direction === 2) {
              await p.selectOption("#sourceToken", { index: 0 });
              await p.selectOption("#normSite", { index: 0 });
              await p.selectOption("#channel", { index: 9 });
              const first = await p
                .locator("#normEquation span")
                .evaluateAll((s) => s.map((e) => +e.title));
              assert(
                Math.abs(
                  first[0] - model.encoder.layers[layer - 1].rows[0].output[9],
                ) < 1e-12,
              );
              assert(
                Math.abs(
                  first[3] - model.encoder.layers[layer].cache[0].pre.output[9],
                ) < 1e-12,
              );
              await proof("source-norm-" + w);
              await p.selectOption("#section", "Normalization");
              assert(await p.isVisible("#token"));
              assert(await p.isHidden("#sourceToken"));
              assert(
                !(await p.locator("#normSite option").nth(2).isDisabled()),
              );
            }
            await p.click("#close");
            clicks++;
          }
        }
    }
  }
  console.log(
    clicks,
    "gate face, reverse and roof taps, exact signed inputs and outputs on encoder and decoder gates passed",
  );
});
