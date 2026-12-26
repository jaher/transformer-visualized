const assert = require("node:assert/strict");
require("./district.cjs")("8", async ({ p, proof, fold, index }) => {
  const { cellY, columnZ, wallX, projectionColumn } =
    await import("../projection.mjs");
  const { decode } = await import("../decoder.mjs");
  let hits = 0,
    terms = 0,
    probabilities = 0;
  for (const [width, checkpoint, temperature, prompt] of [
    [1360, "Trained", 0.8, "The future of intelligence is"],
    [344, "Initial", 2.1, "The glowing city"],
  ]) {
    if (width === 344) await fold();
    const { height } = p.viewportSize();
    const m = decode(prompt, { checkpoint, temperature });
    const base =
      "#flight/0?view=1&checkpoint=" +
      checkpoint +
      "&temperature=" +
      temperature +
      "&prompt=" +
      encodeURIComponent(prompt) +
      "&pose=";
    for (let i = 0; i < m.ranking.length; i += 3) {
      const c = projectionColumn(m, i);
      const d = (width + i * 5) % 16;
      const pose = [wallX, cellY(d), columnZ(i, 19), -0.8, 0, 0];
      const hash = base + pose.map((n) => Number(n.toFixed(6))).join(",");
      const label = await p.evaluate(async (hash) => {
        await new Promise((resolve) => {
          addEventListener(
            "hashchange",
            () => requestAnimationFrame(() => requestAnimationFrame(resolve)),
            { once: true },
          );
          location.hash = hash;
        });
        document
          .querySelector("#world")
          .dispatchEvent(
            new PointerEvent("pointermove", {
              clientX: innerWidth / 2,
              clientY: innerHeight / 2,
            }),
          );
        const tip = document.getElementById("tip");
        return tip.hidden ? "" : tip.textContent;
      }, hash);
      assert.equal(
        label,
        c.item.token +
          " · C" +
          (d + 1) +
          " · " +
          c.products[d].toFixed(5) +
          " · logit " +
          c.item.logit.toFixed(3),
        JSON.stringify({ width, i, d, pose, label }),
      );
      if (i === 6)
        await p.screenshot({ path: "/tmp/proof/product-" + width + ".png" });
      if (width === 344) await p.touchscreen.tap(width / 2, height / 2);
      else await p.mouse.click(width / 2, height / 2);
      await p.waitForSelector("#projectionFactor", { timeout: 3500 });
      assert.equal(await index("candidate"), i);
      assert.equal(await index("channel"), d);
      assert.equal(await p.inputValue("#section"), "Output");
      hits++;
      const read = async (j) => {
        const { a, b, active } = await p.evaluate(() => ({
          a: document.getElementById("projectionFactor").title,
          b: document.getElementById("posterior").title,
          active: [
            ...document.querySelectorAll("#logitTerms button"),
          ].findIndex((b) => b.getAttribute("aria-pressed") === "true"),
        }));
        assert.equal(active, j);
        a.split(/ [×=] /).forEach((v, k) => {
          assert(
            Math.abs(+v - [c.weights[j], c.state[j], c.products[j]][k]) < 1e-10,
            a,
          );
        });
        b.split(/ [\/=] /).forEach((v, k) => {
          assert(Math.abs(+v - [c.numerator, c.total, c.item.p][k]) < 1e-10, b);
        });
        terms++;
      };
      await read(d);
      if (i === 6) {
        for (let j = 0; j < 16; j++) {
          const key = p.locator("#logitTerms button").nth(j);
          if (width === 344) await key.tap();
          else await key.click();
          await read(j);
        }
        await p
          .locator("#logitTerms")
          .evaluate((e) =>
            e.scrollIntoView({ block: "center", behavior: "instant" }),
          );
        await proof("product-check-" + width);
        for (let rank = 0; rank < 19; rank++) {
          await p.selectOption("#candidate", { index: rank });
          assert.equal(await index("channel"), 15);
          const prob = (await p.getAttribute("#posterior", "title")).split(
            " = ",
          )[1];
          assert(Math.abs(+prob - m.ranking[rank].p) < 1e-11);
          probabilities++;
        }
      }
      await p.click("#close");
    }
  }
  console.log(
    hits +
      " physical logit contacts, " +
      terms +
      " factors, " +
      probabilities +
      " probabilities with two prompts, checkpoints, temperatures and screen sizes passed",
  );
});
