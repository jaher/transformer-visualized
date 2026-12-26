const assert = require("node:assert/strict");
require("./district.cjs")("0", async ({ p, proof, index, fold }) => {
  const { phasePoint } = await import("../position.mjs");
  const { decode, rotate } = await import("../decoder.mjs");
  let hits = 0,
    rows = 0;
  const close = (x, y) => assert(Math.abs(x - y) < 1e-10, x + " vs " + y);
  const text = "The future of intelligence is";
  for (const w of [1360, 344]) {
    if (w === 344) await fold();
    const { height } = p.viewportSize();
    for (const position of ["RoPE", "Sinusoidal"]) {
      const m = position === "RoPE" ? 2 : 8;
      const cfg = {
        position,
        precision: "INT4",
        attention: w === 344 ? "MLA" : "GQA",
      };
      const model = decode(text, cfg);
      for (const j of m === 2 ? [0, 1] : [0, 2, 5, 7]) {
        const token = m === 2 ? j + 2 : (j + 2) % 5;
        const phase = token / 10000 ** (j / m);
        const angle = phasePoint(m, token, j, (token - 2) * 0.94);
        const pose = [
          ...angle.toArray(),
          (w === 344 ? -1 : 1) * 0.62,
          0.145,
          0.473,
        ]
          .map((n) => Number(n.toFixed(6)))
          .join(",");
        const hash =
          "#flight/0?" +
          new URLSearchParams({ view: "1", ...cfg, prompt: text, pose });
        const tip = await p.evaluate(async (hash) => {
          await new Promise((r) => {
            addEventListener(
              "hashchange",
              () => requestAnimationFrame(() => requestAnimationFrame(r)),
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
        }, hash);
        const wanted =
          model.tokens[token] +
          " · Pair " +
          (j + 1) +
          " · " +
          phase.toFixed(5) +
          " rad";
        assert(
          tip.startsWith(wanted),
          JSON.stringify({ w, m, pose, tip, wanted }),
        );
        if (w === 344) await p.touchscreen.tap(w / 2, height / 2);
        else await p.mouse.click(w / 2, height / 2);
        await p.waitForSelector("#pairPlane", { timeout: 3700 });
        assert.equal(await index("pairPlane"), j);
        assert.equal(await index("token"), token);
        assert.equal(await p.inputValue("#section"), "Position");
        hits++;
        const t = async (layer, h, k) => {
          close(
            Number(await p.getAttribute("#phaseValue", "title")),
            token / 10000 ** (k / m),
          );
          const data = await p.evaluate(() =>
            [...document.querySelectorAll("#data dd[title]")].map((x) =>
              x.title.split(" ").map(Number),
            ),
          );
          const a = 2 * k;
          const split = (v) => v.slice(a, a + 2);
          let candidate = [];
          if (m === 2) {
            const l = model.layers[layer],
              cache = l.cache[token],
              group = l.rows[token].heads[h].group;
            const key = split(rotate(cache.k0[group], token));
            candidate = [
              [...split(cache.q0[h]), ...split(cache.Q[h])],
              [...split(cache.k0[group]), ...key],
            ];
            if (!cache.latent)
              candidate.push(split(cache.K[group]).map((v, i) => v - key[i]));
          } else
            candidate = [
              split(model.embeddings[token]),
              split(model.offsets[token]),
              split(model.input[token]),
            ];
          for (const [r, row] of candidate.entries()) {
            row.forEach((x, i) => close(data[2 + r][i], x));
            rows++;
          }
        };
        await t(0, 0, j);
        if (j === 0) {
          await p.selectOption("#layer", { index: 2 });
          await p.selectOption("#head", { index: 3 });
          for (let k = 0; k < m; k++) {
            await p.selectOption("#pairPlane", { index: k });
            await t(2, 3, k);
          }
          await proof("phase-" + w + "-" + m);
        }
        await p.click("#close");
      }
    }
  }
  console.log(
    hits,
    "front and back dial contacts,",
    rows,
    "full precision rows, sinusoidal offsets, GQA cache rounding, MLA reconstruction and head/layer switches passed",
  );
});
