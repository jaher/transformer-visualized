const assert = require("node:assert/strict");
require("./district.cjs")("7/2", async ({ p, proof, index, fold }) => {
  const { decode, strongest } = await import("../decoder.mjs");
  const { chamberBase, chamberCells } = await import("../reactor.mjs");
  const prompt = await p.inputValue("#prompt");
  let taps = 0;
  for (const [width, mlp, l] of [
    [1360, "SwiGLU", 0],
    [344, "MoE", 2],
  ]) {
    if (width === 344) await fold();
    const m = decode(prompt, { mlp }),
      r = m.layers[l].rows.at(-1),
      n = strongest(r);
    const base = "#flight/7/" + (l + 1) + "?view=1&mlp=" + mlp;
    const height = p.viewportSize().height;
    async function show(hash) {
      return p.evaluate(async (hash) => {
        await new Promise((resolve) => {
          addEventListener(
            "hashchange",
            () => requestAnimationFrame(() => requestAnimationFrame(resolve)),
            { once: true },
          );
          location.hash = hash;
        });
        const world = document.getElementById("world");
        world.dispatchEvent(
          new PointerEvent("pointermove", {
            clientX: innerWidth * 0.5,
            clientY: innerHeight * 0.5,
          }),
        );
        return document.getElementById("tip").textContent;
      }, hash);
    }
    await show(base);
    await proof("cylinders-" + width);
    const center = -4.7 + 7 * l;
    for (let b = 0; b < 4; b++) {
      const set = chamberCells(r, b, b === 3 ? 0 : n);
      for (const junction of [false, true]) {
        const c = junction
          ? set.find((c) => c.active)
          : set.find((c) => c.value < 0 && !c.active) || set[0];
        const pose = [
          center + c.x,
          chamberBase + (junction ? 3.97 : c.tip),
          c.z,
          0,
          1.28,
          0.001,
        ];
        const info = await show(
          base + "&pose=" + pose.map((v) => Number(v.toFixed(6))).join(","),
        );
        assert.equal(info, c.caption + " · Inspect block " + (l + 1));
        if (width === 344) await p.touchscreen.tap(width / 2, height / 2);
        else await p.mouse.click(width / 2, height / 2);
        await p.waitForSelector("#routedTerm", { timeout: 4000 });
        const neuron = junction ? n : b < 3 ? c.d : strongest(r, c.d),
          output = b === 3 ? c.d : 0;
        assert.equal(await index("neuron"), neuron);
        assert.equal(await index("channel"), output);
        assert.equal(await index("layer"), l);
        assert.equal(await index("token"), m.tokens.length - 1);
        const value = Number(await p.getAttribute("#routedTerm", "title"));
        assert(
          Math.abs(
            value -
              r.product[neuron] *
                r.downWeights[output][neuron] *
                r.routing[r.expert],
          ) < 1e-10,
        );
        await p.click("#close");
        taps++;
      }
    }
  }
  console.log(
    taps +
      " direct upper-deck taps on signed caps and wire junctions matched the layer, hidden index, output and router-weighted contribution",
  );
});
