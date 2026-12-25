const assert = require("node:assert/strict");
const { Vector3, PerspectiveCamera } = require("three");

require("./district.cjs")("4/2", async ({ p, proof, index }) => {
  const { headView, deck } = await import("../head-view.mjs");
  const { decode } = await import("../decoder.mjs");
  const sizes = [
    [1360, 850],
    [344, 790],
    [768, 1024],
    [812, 375],
    [320, 568],
  ];
  const nextPose = () =>
    p.evaluate(
      () =>
        new Promise((ok) =>
          requestAnimationFrame(() => requestAnimationFrame(ok)),
        ),
    );
  let hits = 0,
    compared = 0;
  for (const [width, height] of sizes) {
    await p.setViewportSize({ width, height });
    const touch = width <= 344;
    const narrow = width / height < 0.76;
    const visible = await p.locator("#deck-attention").boundingBox();
    assert(
      visible && visible.x >= 0 && visible.x + visible.width <= width,
      "Grouping selector is visible",
    );
    for (const count of [5, 1, 16]) {
      const text = Array.from({ length: count }, (_, i) => "w" + (i + 1)).join(
        " ",
      );
      await p.fill("#prompt", text);
      await p.locator("#prompt").blur();
      await p.waitForFunction(
        (n) =>
          document.querySelector("#meta").textContent.includes(n + " token"),
        count,
      );
      const { span, rise, panelX, mid, center, size } = deck(count, narrow);
      const { position, offset } = headView(count, 1, width, height);
      const camera = new PerspectiveCamera(42, width / height, 0.09, 180);
      camera.position.copy(position).add(offset);
      camera.lookAt(position);
      camera.updateMatrixWorld();
      function project(x, y, z) {
        const q = new Vector3(x - 0.97, y + 0.62 + rise, z).project(camera);
        return [
          Math.round((q.x + 1) * 0.5 * width),
          Math.round((1 - q.y) * 0.5 * height),
        ];
      }
      const title = project(panelX - 0.101, mid + size * 0.5 + 0.214, center);
      const click = ([x, y]) =>
        touch ? p.touchscreen.tap(x, y) : p.mouse.click(x, y);
      const check = async (points) => {
        const info = await p.evaluate(
          (pts) => {
            const tip = document.querySelector("#tip");
            return pts.map(([x, y]) => {
              const el = document.elementFromPoint(x, y);
              if (el?.id !== "world")
                return "Blocked by " + el?.outerHTML.slice(0, 80);
              el.dispatchEvent(
                new PointerEvent("pointermove", { clientX: x, clientY: y }),
              );
              return tip.hidden ? "No surface" : tip.textContent;
            });
          },
          points.map(({ xy }) => xy),
        );
        info.forEach((actual, i) => {
          assert(
            actual.startsWith(points[i].prefix),
            [width, height, count, points[i].xy, points[i].prefix, actual].join(
              " / ",
            ),
          );
          hits++;
        });
      };
      for (const [name, groups] of Object.entries({
        MHA: 4,
        GQA: 2,
        MQA: 1,
        MLA: 1,
      })) {
        if (count !== 5 && name !== "MLA") continue;
        await p.selectOption("#deck-attention", name);
        await nextPose();
        const banks = Array.from({ length: groups }, (_, g) => ({
          xy: project(-1.655, -2.065, span * ((g + 0.5) / groups - 0.5)),
          prefix:
            (name === "MLA"
              ? "Latent KV"
              : groups === 1
                ? "SHARED KV"
                : "KV " + (g + 1)) +
            " · w" +
            count +
            " · " +
            (name === "MLA" ? 4 : 8) +
            " channels",
        }));
        const heads = Array.from({ length: 4 }, (_, h) => ({
          xy: project(-1.63, -1.035, span * ((h + 0.5) / 4 - 0.5)),
          prefix:
            "H" +
            (h + 1) +
            " · " +
            (name === "MLA"
              ? "Latent KV"
              : "KV " + (1 + Math.floor((h * groups) / 4))),
        }));
        await check([
          ...banks,
          ...heads,
          { xy: title, prefix: "Switch to Window 4" },
        ]);
        if (count !== 5 || (width > 344 && width !== 1360)) continue;
        const data = decode(text, { attention: name });
        const entry = data.layers[1].cache[4];
        const chosen = groups - 1;
        await click(banks[chosen].xy);
        await p.waitForSelector("#section");
        assert.equal(await p.inputValue("#section"), "KV cache");
        assert.equal(await index("token"), 4);
        assert.equal(await index("head"), (chosen * 4) / groups);
        const labels = await p
          .locator("#data dd.tensor")
          .evaluateAll((els) =>
            els
              .slice(-2)
              .flatMap((el) =>
                [...el.children].map((c) => Number(c.title.split(" ")[1])),
              ),
          );
        assert.deepEqual(labels, [...entry.K[chosen], ...entry.V[chosen]]);
        compared += labels.length;
        await p.click("#close");
        // Wait for the side panel to return the camera to the whole viewport.
        await nextPose();
        if (name === "GQA") await proof("fan-" + width);
      }
      if (count === 5) {
        await click(title);
        await p.waitForFunction(
          () => document.querySelector("#deck-mask").value === "Window 4",
        );
        await check([
          { xy: title, prefix: "Switch to Causal" },
          {
            xy: project(panelX - 0.04, mid - 0.4 * size, center - 0.4 * size),
            prefix: "Q5 → K1 · Masked",
          },
        ]);
        await click(title);
        await p.waitForFunction(
          () => document.querySelector("#deck-mask").value === "Causal",
        );
      }
    }
  }
  console.log(
    hits,
    "head, bank and mask hits across",
    sizes.length,
    "viewports.",
    compared,
    "key/value channels matched the selected bank.",
  );
});
