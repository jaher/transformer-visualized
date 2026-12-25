const assert = require("node:assert/strict");
const { PerspectiveCamera, Vector3 } = require("three");
require("./district.cjs")("dual", async ({ p, index, proof }) => {
  const { twinView } = await import("../duplex.mjs");
  const { decode } = await import("../decoder.mjs");
  let model = decode(await p.inputValue("#prompt"), {
    architecture: "Encoder–decoder",
  });

  // Reconstruct the camera to exercise the actual projected contacts.
  // Source and target counts are independent in the default fixture.
  let hits = 0;
  const screen = [
    [1360, 850],
    [344, 790],
    [320, 568],
    [812, 375],
    [768, 1024],
  ];
  for (const count of [3, 16, 1]) {
    if (count !== 3) {
      const words = Array.from({ length: count }, (_, j) => "z" + j).join(" ");
      await p.click("#settings");
      await p.fill("#sourceText", words);
      await p.click("#applySource");
      await p.click("#home");
      await p.fill("#prompt", words);
      await p.locator("#prompt").blur();
      await p.waitForFunction(
        (n) =>
          document
            .querySelector("#meta")
            .textContent.includes(n + " source · " + n + " target"),
        count,
      );
      model = decode(words, { architecture: "Encoder–decoder", source: words });
    }
    const query = model.tokens.length - 1;
    for (const [width, height] of screen) {
      await p.setViewportSize({ width, height });
      const { position, offset } = twinView(width, height);
      const camera = new PerspectiveCamera(42, width / height, 0.09, 180);
      camera.position.copy(position).add(offset);
      camera.lookAt(position);
      camera.updateMatrixWorld();
      function project(x, y, z) {
        const q = new Vector3(x, y, z).project(camera);
        return [
          Math.round((width * (1 + q.x)) / 2),
          Math.round((height * (1 - q.y)) / 2),
        ];
      }
      const points = [];
      const records = (n) => {
        for (let i = 0; i < n; i++) {
          const z = -11 + (i - (n - 1) / 2) * Math.min(0.86, 5 / n);
          points.push({
            name: "Source " + (i + 1) + " · ",
            xy: project(-12.84, 3.13, z),
          });
          points.push({
            name: "Memory " + (i + 1) + " · ",
            xy: project(11.3, 7.01, z),
          });
        }
      };
      records(count);
      // The bright contact is sample 15 of the 24-segment curve.
      for (let l = 0; l < 3; l++) {
        for (let h = 0; h < 4; h++) {
          const weights = model.layers[l].rows[query].cross.heads[h].weights;
          const key = weights.indexOf(Math.max(...weights));
          const t = 15 / 24,
            w = weights[key];
          const apex = [
            -9.6 +
              l * 7 +
              0.52 +
              h * 0.77 +
              (((key - (count - 1) / 2) * 0.61) / count) * (1 - t),
            4.09 - 3.39 * t + (5.04 + 0.61 * w) * Math.sin(Math.PI * t ** 1.7),
            -7.1 + 4.4 * t,
          ];
          points.push({
            name: "Cross " + (l + 1) + " · H" + (h + 1) + " → K" + (key + 1),
            xy: project(...apex),
            key,
          });
        }
      }
      const ready = () =>
        p.evaluate(
          () =>
            new Promise((done) =>
              requestAnimationFrame(() => requestAnimationFrame(done)),
            ),
        );
      async function check() {
        await ready();
        const got = await p.evaluate((pts) => {
          const c = document.querySelector("#world"),
            tip = document.querySelector("#tip");
          return pts.map(({ xy: [x, y] }) => {
            if (document.elementFromPoint(x, y) !== c)
              return "Blocked by " + document.elementFromPoint(x, y)?.id;
            c.dispatchEvent(
              new PointerEvent("pointermove", { clientX: x, clientY: y }),
            );
            return tip.hidden ? "No hit" : tip.textContent;
          });
        }, points);
        points.forEach(({ xy, name }, i) => {
          assert(
            got[i].startsWith(name),
            [count, width, xy, name, got[i]].join(" / "),
          );
          const key = points[i].key;
          if (key !== undefined) {
            const idx = i - 2 * count;
            const w =
              model.layers[Math.floor(idx / 4)].rows[query].cross.heads[idx % 4]
                .weights[key];
            assert(got[i].includes((100 * w).toFixed(2) + "%"), got[i]);
          }
          hits++;
        });
      }
      await check();
      if (count === 3 && (width === 1360 || width === 344)) {
        await p.evaluate(() =>
          document
            .querySelector("#world")
            .dispatchEvent(new PointerEvent("pointerleave")),
        );
        await p.waitForTimeout(480);
        await proof("twin-" + width);
        for (const which of [2, 1, 12]) {
          await ready();
          const { xy, key } = points[which];
          if (width === 344) await p.touchscreen.tap(...xy);
          else await p.mouse.click(...xy);
          await p.waitForSelector("#sourceRead", { timeout: 2000 });
          assert.equal(
            await p.inputValue("#section"),
            which === 2 ? "Encoder" : "Cross-attention",
          );
          assert.equal(
            await index("sourceToken"),
            which === 2 ? 1 : which === 1 ? 0 : key,
          );
          assert.equal(await index("head"), which === 12 ? 2 : 0);
          assert.equal(await index("layer"), which === 12 ? 1 : 0);
          const content = await p.innerText("#data");
          if (which === 2) {
            assert(content.includes(model.encoder.embeddings[1][0].toFixed(4)));
            assert(
              content.includes(
                model.encoder.layers[0].rows[1].product[20].toFixed(4),
              ),
            );
          } else {
            assert.equal(await index("token"), query);
            assert(
              content.includes(
                model.encoder.context[which === 1 ? 0 : key][2].toFixed(4),
              ),
            );
          }
          await p.click("#close");
          await p.click("#home");
        }
      }
    }
  }
  assert.equal(hits, 380);
  console.log(
    hits,
    "source, memory and cross-attention targets matched in five viewports. 180 strongest keys and their weights matched.",
  );
});
