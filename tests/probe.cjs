const assert = require("node:assert/strict");
const { Vector3, PerspectiveCamera } = require("three");
// Read back the actual sign bars sent to the deck builder. Exact zero
// is common after writing K and V to a four-bit cache.
async function verifyBars(decode) {
  const { attentionDeck } = await import("../attention-deck.js");
  const blank = () => {};
  global.innerWidth = 1360;
  global.innerHeight = 850;
  let marks = 0,
    zeros = 0;
  const tools = {
    packet: blank,
    beam: blank,
    strand: blank,
    box: blank,
    hit: blank,
  };
  try {
    for (const precision of ["FP32", "INT8", "INT4"])
      for (const attention of ["MHA", "GQA", "MQA", "MLA"]) {
        const m = decode("The future of intelligence is", {
          precision,
          attention,
        });
        for (const [l, { cache, rows }] of m.layers.entries())
          for (let h = 0; h < 4; h++) {
            let bar;
            tools.box = (_x, y, z, _w, _h, _d, color) => {
              bar = { y, z, color };
            };
            tools.hit = (x, y, w, height, info, z) => {
              if (!info.key?.field || w !== 0.043) return;
              const { field, band } = info.key;
              const row = cache[info.token];
              const g = rows[info.token].heads[h].group;
              const value = row[field][field === "Q" ? h : g][band];
              assert.equal(bar.z, z);
              assert.equal(
                bar.color,
                value === 0 ? "#eef2ff" : value > 0 ? "#90fff0" : "#ff779b",
              );
              assert.equal(
                Math.sign(bar.y - y),
                value === 0 ? 0 : Math.sign(value),
              );
              marks++;
              if (value === 0) zeros++;
            };
            attentionDeck(m, l, tools, blank, {
              x: l * 4 + h + 1,
              y: 2,
              z: -1,
            });
          }
      }
  } finally {
    delete global.innerWidth;
    delete global.innerHeight;
  }
  assert.equal(marks, 3 * 4 * 3 * 4 * 5 * 12);
  assert(zeros > 0);
  console.log(marks, "signed bars including", zeros, "exact zeros");
}
require("./district.cjs")("4/2", async ({ p, proof, index }) => {
  const { headView, deck } = await import("../head-view.mjs");
  const { decode, projectionTerms } = await import("../decoder.mjs");
  await verifyBars(decode);
  let hits = 0,
    taps = 0,
    terms = 0,
    read = 0,
    zero = 0;
  for (const [width, height] of [
    [1360, 850],
    [344, 790],
    [568, 320],
    [320, 568],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    for (const [n, attention, h] of [
      [5, "MHA", 0],
      [5, "GQA", 3],
      [5, "MQA", 1],
      [5, "MLA", 2],
      [1, "GQA", 1],
      [16, "MLA", 3],
    ]) {
      if (![1360, 344].includes(width) && n === 5 && h > 0) continue;
      const prompt = Array.from({ length: n }, (_, i) => "t" + i).join(" ");
      const m = decode(prompt, { attention, precision: "INT4" });
      const base =
        "#flight/4/2?view=1&attention=" +
        attention +
        "&h=" +
        (h + 1) +
        "&precision=INT4&prompt=" +
        encodeURIComponent(prompt);
      await p.evaluate(async (hash) => {
        if (hash !== location.hash)
          await new Promise((r) => {
            addEventListener("hashchange", r, { once: true });
            location.hash = hash;
          });
        await new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        );
      }, base);
      const camera = new PerspectiveCamera(42, width / height, 0.09, 180);
      const { position, offset } = headView(n, 1, width, height);
      camera.position.copy(position).add(offset);
      camera.lookAt(position);
      camera.updateMatrixWorld();
      const { pitch, rise } = deck(n, width / height < 0.76);
      const widthLane = n === 1 ? 1.76 : pitch * 0.969;
      const points = [];
      const { rows, cache } = m.layers[1];
      const group = rows[0].heads[h].group;
      for (let i = 0; i < n; i++)
        for (const [b, f] of [..."QKV"].entries())
          for (let d = 0; d < 4; d++) {
            const z =
              (i - (n - 1) * 0.5) * pitch + (d - 1.5) * widthLane * 0.25;
            const y = -0.327 - 0.193 * b;
            const pos = new Vector3(
              -0.97 - 1.536 - 0.0735,
              0.62 + rise + y,
              z,
            ).project(camera);
            const x1 = Math.round((width * (1 + pos.x)) / 2),
              y1 = Math.round((height * (1 - pos.y)) / 2);
            const value = cache[i][f][b ? group : h][d];
            points.push({
              i,
              f,
              d,
              x: x1,
              y: y1,
              value,
              text: f + " C" + (d + 1) + " · " + value.toFixed(5),
            });
          }
      const failures = await p.evaluate((points) => {
        const tip = document.getElementById("tip"),
          c = document.getElementById("world");
        const errors = [];
        for (const point of points) {
          const { x, y, text } = point;
          const element = document.elementFromPoint(x, y);
          c.dispatchEvent(
            new PointerEvent("pointermove", { clientX: x, clientY: y }),
          );
          if (tip.hidden || !tip.textContent.includes(text) || element !== c)
            errors.push([
              point,
              tip.hidden ? "" : tip.textContent,
              element?.id,
            ]);
        }
        return { bad: errors.length, example: errors.slice(0, 3) };
      }, points);
      assert.equal(
        failures.bad,
        0,
        JSON.stringify({ width, height, n, h, failures }),
      );
      hits += points.length;
      if (![1360, 344].includes(width) || n !== 5) continue;
      const i = 1 + h;
      const click = async (target) => {
        if (width === 344) await p.touchscreen.tap(target.x, target.y);
        else await p.mouse.click(target.x, target.y);
        await p.waitForSelector("#queryRing", { timeout: 3000 });
        assert.equal(await index("head"), h);
        assert.equal(await index("layer"), 1);
        assert.equal(await index("token"), target.i);
        taps++;
        const data = await p
          .locator("#data .projections button")
          .evaluateAll((buttons) =>
            buttons.map((b) => [
              b.dataset.field,
              +b.title,
              b.dataset.sign,
              b.getAttribute("aria-pressed") === "true",
            ]),
          );
        assert.equal(data.length, 12);
        const choices = points.filter((a) => a.i === target.i);
        for (const [s, [field, value, sign, pressed]] of data.entries()) {
          const c = choices[s];
          assert.equal(field, c.f);
          assert(Math.abs(c.value - value) < 1e-11);
          assert.equal(
            sign,
            c.value === 0 ? "zero" : c.value > 0 ? "positive" : "negative",
          );
          if (c.value === 0) zero++;
          assert.equal(pressed, target === c);
          read++;
        }
        for (const c of [target, choices[(choices.indexOf(target) + 6) % 12]]) {
          if (c !== target)
            await p
              .locator(".projections button")
              .nth(choices.indexOf(c))
              .click();
          const v = projectionTerms(
            m,
            1,
            c.i,
            c.f,
            4 * (c.f === "Q" ? h : group) + c.d,
          );
          const calc = await p
            .locator("#dotTerms tbody tr")
            .evaluateAll((rows) => rows.map((r) => +r.cells[3].dataset.exact));
          assert.equal(v.terms.length, calc.length);
          calc.forEach((x, j) => {
            assert(Math.abs(x - v.terms[j]) < 1e-11);
            terms++;
          });
          assert(Math.abs(c.value - v.value) < 1e-11);
          const copy = await p.textContent(".dotMath");
          assert.equal(copy.includes("write and read"), !!v.storage);
          assert.equal(
            copy.includes("stored latent channels"),
            v.reconstructed,
          );
          assert.equal(copy.includes("RoPE"), c.f !== "V");
        }
        if (h === 3 && target.f === "K") await proof("channel-probe-" + width);
        await p.click("#close");
        await p.evaluate(
          () =>
            new Promise((r) =>
              requestAnimationFrame(() => requestAnimationFrame(r)),
            ),
        );
      };
      for (const f of "QKV")
        await click(
          points.find((t) => t.i === i && t.f === f && t.d === 3 - h),
        );
    }
  }
  // At this height a dense sequence projects some adjacent channels
  // onto a single pixel. Tap the larger token name, then a channel.
  const width = 653,
    height = 280;
  await p.setViewportSize({ width, height });
  const prompt = Array.from({ length: 16 }, (_, i) => "lane" + (i + 1)).join(
    " ",
  );
  const m = decode(prompt, { attention: "GQA" });
  await p.evaluate(
    (prompt) =>
      (location.hash =
        "flight/4/2?view=1&attention=GQA&h=3&prompt=" +
        encodeURIComponent(prompt)),
    prompt,
  );
  await p.waitForFunction(() =>
    document.getElementById("prompt").value.includes("lane16"),
  );
  const camera = new PerspectiveCamera(42, width / height, 0.09, 180);
  const { position, offset } = headView(16, 1, width, height),
    { pitch, rise } = deck(16, false);
  camera.position.copy(position).add(offset);
  camera.lookAt(position);
  camera.updateMatrixWorld();
  let named = 0;
  for (let i = 0; i < 16; i++) {
    await p.evaluate(
      () =>
        new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        ),
    );
    const pos = new Vector3(
      -0.97 - 1.536 - 0.044,
      0.62 + rise - 0.116,
      (i - 7.5) * pitch,
    ).project(camera);
    const x = Math.round((width * (1 + pos.x)) / 2),
      y = Math.round((height * (1 - pos.y)) / 2);
    await p.touchscreen.tap(x, y);
    await p.waitForSelector("#queryRing", { timeout: 3000 });
    assert.equal(await index("token"), i);
    assert.equal(await index("head"), 2);
    const values = await p
      .locator(".projections button")
      .evaluateAll((nodes) => nodes.map((node) => +node.title));
    assert.equal(values.length, 12);
    const row = m.layers[1].cache[i];
    for (const [d, v] of [...row.Q[2], ...row.K[1], ...row.V[1]].entries()) {
      assert(Math.abs(v - values[d]) < 1e-11);
      named++;
    }
    if (i === 8) {
      await p.locator("#valueChannels button").last().tap();
      assert.equal(
        await p
          .locator("#valueChannels button")
          .last()
          .getAttribute("aria-pressed"),
        "true",
      );
      const bounds = await p.locator("#dotTerms summary").boundingBox();
      const header = await p.locator("aside .row").boundingBox();
      assert(
        bounds.y >= header.y + header.height &&
          bounds.y + bounds.height < height,
      );
      await proof("channel-small-653");
    }
    await p.tap("#close");
  }
  assert(zero > 0, "Exercise exact zeros in the signed panel");
  console.log(zero, "white zero labels in the panel");
  console.log(named + " channels from 16 token labels in short landscape");
  console.log(
    hits +
      " projection cells, " +
      taps +
      " taps, " +
      read +
      " exact values and " +
      terms +
      " projection factors passed",
  );
});
