const assert = require("node:assert/strict");
require("./district.cjs")("7/2", async ({ p, proof, index, fold }) => {
  const { decode } = await import("../decoder.mjs");
  const { chamberBase } = await import("../reactor.mjs");
  const { levelRails, routedColumn } = await import("../contribution.mjs");
  const prompt = await p.inputValue("#prompt");
  let taps = 0,
    values = 0,
    jumps = 0;
  for (const [width, mlp, l] of [
    [1360, "SwiGLU", 0],
    [344, "MoE", 2],
  ]) {
    if (width === 344) await fold();
    const m = decode(prompt, { mlp }),
      r = m.layers[l].rows.at(-1);
    const base = "#flight/7/" + (l + 1) + "?view=1&mlp=" + mlp;
    const h = p.viewportSize().height;
    const show = async (hash) =>
      p.evaluate(async (hash) => {
        await new Promise((resolve) => {
          addEventListener(
            "hashchange",
            () => requestAnimationFrame(() => requestAnimationFrame(resolve)),
            { once: true },
          );
          location.hash = hash;
        });
        const w = document.getElementById("world");
        w.dispatchEvent(
          new PointerEvent("pointermove", {
            clientX: innerWidth / 2,
            clientY: innerHeight / 2,
          }),
        );
        return document.getElementById("tip").textContent;
      }, hash);
    await show(base);
    await proof("sums-" + width);
    await p.keyboard.press("i");
    const view = async () =>
      p
        .locator("#summation")
        .evaluate((e) =>
          e.scrollIntoView({ block: "center", behavior: "instant" }),
        );
    for (const d of [0, 7, 15]) {
      await p.selectOption("#channel", { index: d });
      await view();
      const data = await p.evaluate(() => {
        const header = document
          .querySelector("aside .row")
          .getBoundingClientRect();
        const group = document.querySelector("#summation");
        const drawer = document.querySelector("aside");
        const bounds = group.querySelector(".balance").getBoundingClientRect();
        const cells = Array.from(group.querySelectorAll("button"));
        return {
          summary: Array.from(group.querySelectorAll(".balanceValues>*"), (n) =>
            Number(n.title),
          ),
          values: cells.map((b) => Number(b.title.split(" · ")[1])),
          clear:
            bounds.top >= header.bottom &&
            cells.every((b) => {
              const r = b.getBoundingClientRect();
              const center = document.elementFromPoint(
                r.x + r.width / 2,
                r.y + r.height / 2,
              );
              return b.contains(center) && r.left >= 0 && r.right <= innerWidth;
            }),
          width: drawer.scrollWidth - drawer.clientWidth,
        };
      });
      const expected = routedColumn(r, d);
      assert(data.clear, JSON.stringify({ width, d, data }));
      assert.equal(data.width, 0);
      const samples = [...data.values, ...data.summary];
      const targets = [
        ...expected.terms,
        expected.minus,
        expected.net,
        expected.plus,
      ];
      assert.equal(samples.length, 35);
      samples.forEach((s, i) => {
        assert(Math.abs(s - targets[i]) < 1e-10);
        values++;
      });
      for (const n of [0, 13, 31]) {
        const button = p.locator(".weights32 button").nth(n);
        const top = await button.evaluate(
          (el) => el.getBoundingClientRect().top,
        );
        if (width === 344) await button.tap();
        else await button.click();
        const restored = await button.evaluate((el) => ({
          top: el.getBoundingClientRect().top,
          focus: document.activeElement === el,
        }));
        assert(restored.focus, "The chosen term should stay focused");
        assert(
          Math.abs(top - restored.top) <= 1,
          JSON.stringify({ n, d, top, restored }),
        );
        assert.equal(await index("neuron"), n);
        assert.equal(await index("channel"), d);
        assert.equal(await button.getAttribute("aria-pressed"), "true");
        const routed = Number(await p.getAttribute("#routedTerm", "title"));
        assert(Math.abs(routed - expected.terms[n]) < 1e-10);
        assert.equal(
          routed,
          Number(await p.getAttribute("#summation output", "title")),
        );
        jumps++;
      }
      if (d === 7) await proof("sums-" + width + "-chart");
    }
    await p.click("#close");
    const center = -4.7 + 7 * l;
    for (const rail of levelRails(r, 1.71 * 1.5)) {
      if (![0, 7, 15].includes(rail.channel)) continue;
      const { x, y, z, h: height, channel, neuron, side, sum } = rail;
      const pose = [
        center + x,
        chamberBase + y + height * 0.5,
        z,
        0,
        0.88,
        0.001,
      ];
      const info = await show(
        base + "&pose=" + pose.map((v) => Number(v.toFixed(6))).join(","),
      );
      assert(info.startsWith(side > 0 ? "Positive" : "Negative"), info);
      assert(info.includes(sum.toFixed(4)));
      if (width === 344) await p.touchscreen.tap(width / 2, h / 2);
      else await p.mouse.click(width / 2, h / 2);
      await p.waitForSelector("#summation", { timeout: 4000 });
      assert.equal(await index("neuron"), neuron);
      assert.equal(await index("channel"), channel);
      assert.equal(await index("layer"), l);
      await p.click("#close");
      taps++;
    }
  }
  assert.equal(taps, 12);
  console.log(
    values +
      " signed terms and totals, " +
      jumps +
      " chart selections, " +
      taps +
      " rail taps in both modes and widths passed",
  );
});
