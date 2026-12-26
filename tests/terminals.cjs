const assert = require("node:assert/strict");
require("./district.cjs")("0", async ({ p, fold, proof, index }) => {
  const { decode, projectionTerms } = await import("../decoder.mjs");
  const { portZ } = await import("../inlet.mjs");
  const { ringSpacing, terminalRadius } = await import("../terminals.mjs");
  let hits = 0,
    factors = 0,
    samples = 0;
  for (const width of [1360, 344]) {
    if (width === 344) await fold();
    const height = p.viewportSize().height;
    for (const [j, [attention, position]] of [
      ["MHA", "RoPE"],
      ["GQA", "Sinusoidal"],
      ["MQA", "None"],
      ["MLA", "RoPE"],
    ].entries()) {
      const prompt =
        width === 344
          ? Array.from({ length: 16 }, (_, i) => "t" + i).join(" ")
          : "The future of intelligence is";
      const model = decode(prompt, { attention, position, precision: "INT4" });
      const token = model.tokens.length - 1;
      const base =
        "#flight/0?view=1&attention=" +
        attention +
        "&position=" +
        position +
        "&precision=INT4&prompt=" +
        encodeURIComponent(prompt) +
        "&pose=";
      const l = (width + j) % 3;
      const h = width === 344 ? 3 - j : j;
      const q = model.layers[l].cache[token].Q[h];
      const z = portZ(token, token + 1);
      const x = -9.05 + 7 * l + 0.72 * h;
      const pose = [x, 0.62, z, 0, 0, 0.74].map((a) => +a.toFixed(5)).join(",");
      await p.evaluate(async (hash) => {
        await new Promise((r) => {
          addEventListener(
            "hashchange",
            () => requestAnimationFrame(() => requestAnimationFrame(r)),
            { once: true },
          );
          location.hash = hash;
        });
      }, base + pose);
      const ys = q.map((v, i) => {
        const lat = (1.5 - i) * ringSpacing;
        const depth = 0.74 - terminalRadius * Math.sqrt(1 - lat * lat);
        return Math.round(
          (height / 2) *
            (1 -
              (lat * terminalRadius) / depth / Math.tan((21 * Math.PI) / 180)),
        );
      });
      await p.waitForTimeout(530);
      // Check the composited image after reduced motion has gone idle.
      // Read a narrow strip before the pointer opens a channel tooltip.
      const first = ys[0] - 2;
      const strip = await p.screenshot({
        clip: {
          x: width / 2,
          y: first,
          width: 1,
          height: ys.at(-1) - first + 2,
        },
      });
      const presented = await p.evaluate(
        async ({ data, ys, first }) => {
          const img = new Image();
          img.src = "data:image/png;base64," + data;
          await img.decode();
          const ctx = new OffscreenCanvas(1, img.height).getContext("2d");
          ctx.drawImage(img, 0, 0);
          return ys.map((y) =>
            Array.from(ctx.getImageData(0, y - first, 1, 1).data),
          );
        },
        { data: strip.toString("base64"), ys, first },
      );
      const test = await p.evaluate(
        (ys) =>
          new Promise((r) => {
            // The WebGL drawing buffer is unpreserved. Request a draw
            // at the unchanged pose and sample it before compositing.
            dispatchEvent(new Event("resize"));
            requestAnimationFrame(() => {
              const canvas = document.getElementById("world");
              const gl = canvas.getContext("webgl2");
              const pixel = new Uint8Array(4);
              const checks = ys.map((y) => {
                gl.readPixels(
                  Math.round(canvas.width / 2),
                  Math.round(canvas.height * (1 - y / innerHeight)),
                  1,
                  1,
                  gl.RGBA,
                  gl.UNSIGNED_BYTE,
                  pixel,
                );
                canvas.dispatchEvent(
                  new PointerEvent("pointermove", {
                    clientX: innerWidth / 2,
                    clientY: y,
                  }),
                );
                const e = document.getElementById("tip");
                return [Array.from(pixel), e.hidden ? "" : e.textContent];
              });
              r([checks, gl.getError()]);
            });
          }),
        ys,
      );
      assert.equal(test[1], 0);
      for (const [d, [rgba, label]] of test[0].entries()) {
        assert(
          label.startsWith(
            "H" +
              (h + 1) +
              " · Q" +
              (token + 1) +
              " · C" +
              (d + 1) +
              " · " +
              q[d].toFixed(5),
          ),
          JSON.stringify({ label, width, l, h, d, pose, ys, test }),
        );
        for (const [red, green] of [rgba, presented[d]]) {
          assert(
            (green - red) * (q[d] >= 0 ? 1 : -1) > 3,
            JSON.stringify({ rgba, presented, width, l, h, d, pose, ys, test }),
          );
        }
        samples++;
      }
      const d = j;
      if (width === 344) await p.touchscreen.tap(width / 2, ys[d]);
      else await p.mouse.click(width / 2, ys[d]);
      await p.waitForSelector("#queryRing", { timeout: 3500 });
      assert.equal(await index("head"), h);
      assert.equal(await index("layer"), l);
      assert.equal(await index("token"), token);
      assert.equal(await p.inputValue("#section"), "Attention");
      hits++;
      for (const i of [d, (d + 1) % 4, (d + 3) % 4]) {
        const btn = p.locator("#queryChannels button").nth(i);
        if (d !== i) await btn.click();
        assert.equal(await btn.getAttribute("aria-pressed"), "true");
        assert(Math.abs(+(await btn.getAttribute("title")) - q[i]) < 1e-11);
        const report = projectionTerms(model, l, token, "Q", 4 * h + i);
        const values = await p
          .locator("#dotTerms tbody tr")
          .evaluateAll((rows) =>
            rows.map((row) =>
              Array.from(row.cells).map((c) => +c.dataset.exact),
            ),
          );
        assert.equal(values.length, 16);
        for (const [s, [idx, input, weight, product]] of values.entries()) {
          assert.equal(s + 1, idx);
          assert(Math.abs(report.terms[s] - product) < 1e-11);
          assert(Math.abs(input * weight - product) < 1e-11);
          factors++;
        }
        assert.equal(
          (await p.textContent(".dotMath")).includes("RoPE"),
          position === "RoPE",
        );
      }
      if (j === 0) await proof("terminal-panel-" + width);
      await p.click("#close");
    }
  }
  console.log(
    hits +
      " globe taps, " +
      samples +
      " channel colors and signs in the browser image and WebGL buffer, " +
      factors +
      " query factors across MHA, GQA, MQA and MLA passed",
  );
});
