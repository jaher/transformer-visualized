const assert = require("node:assert/strict");
require("./district.cjs")("0", async ({ p, proof, index, fold }) => {
  const { decode } = await import("../decoder.mjs");
  const { gateLamps } = await import("../gate-lamps.mjs");
  let clicks = 0;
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
    const model = decode(await p.inputValue("#prompt"), cfg);
    for (let layer = 0; layer < 3; layer++)
      for (const site of [0, 1]) {
        const surfaces = gateLamps(model, layer, site);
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
          if (normal.x) offset.y = 0.059;
          else offset.x = -0.224;
          const pose = [...lamp.center.toArray(), ...offset.toArray()].join(
            ",",
          );
          const hash =
            "#flight/dual?" + new URLSearchParams({ view: 1, ...cfg, pose });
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
            JSON.stringify([w, layer, site, direction, lamp.key.channel, read]),
          );
          if (direction === 2 && layer === 1 && site === 1)
            await proof("gate-plate-" + w);
          if (w === 344) await p.touchscreen.tap(w / 2, y);
          else await p.mouse.click(w / 2, y);
          await p.waitForSelector("#normEquation", { timeout: 4000 });
          assert.equal(await index("normSite"), site);
          assert.equal(await index("token"), lamp.token);
          assert.equal(await index("channel"), lamp.key.channel);
          assert.equal(await index("layer"), layer);
          const terms = await p
            .locator("#normEquation span")
            .evaluateAll((s) => s.map((e) => +e.title));
          assert(Math.abs(terms[0] - lamp.before) < 1e-12);
          assert(Math.abs(terms[3] - lamp.after) < 1e-12);
          await p.click("#close");
          clicks++;
        }
      }
  }
  console.log(
    clicks,
    "gate face, reverse and roof taps, exact signed inputs and outputs on all decoder gates passed",
  );
});
