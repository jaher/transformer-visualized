const { chromium } = require("playwright");
const assert = require("node:assert/strict");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const { decode } = await import("../decoder.mjs");
  const { playback } = await import("../trace.mjs");
  const { rotor, hubX, hubY, ringFront } = await import("../rotor.mjs");
  const { phaseName } = await import("../sweep.mjs");
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  const close = (x, y) => assert(Math.abs(x - y) < 0.00002, x + " vs " + y);
  let checked = 0,
    frames = 0;
  try {
    for (const width of [1360, 344]) {
      const fold = width === 344;
      const p = await browser.newPage({
        viewport: { width, height: fold ? 790 : 850 },
        deviceScaleFactor: 1,
        reducedMotion: "reduce",
        hasTouch: true,
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 250));
      });
      await p.addInitScript(require("./packet-probe.cjs"));
      await p.addInitScript(require("./burst-probe.cjs"));
      const cfg = {
        mask: fold ? "Window 4" : "Causal",
        attention: fold ? "MLA" : "GQA",
        precision: "FP8",
      };
      const prompt = fold
        ? Array.from({ length: 16 }, (_, i) => "w" + i).join(" ")
        : "We see the bright sky";
      const l = fold ? 2 : 0,
        head = fold ? 3 : 1,
        query = fold ? 12 : 3;
      await p.goto(
        (process.argv[2] || "http://localhost:8080/") +
          "#flight/scores/" +
          (l + 1) +
          "?" +
          new URLSearchParams({
            ...cfg,
            view: 1,
            prompt,
            q: query + 1,
            h: head + 1,
            k: query,
          }),
      );
      await p.waitForFunction(
        () => {
          if (el("boot").hidden) return true;
          advance(50);
          return false;
        },
        null,
        { polling: 70 },
      );
      const m = decode(await p.inputValue("#prompt"), cfg);
      const timeline = playback(m, 8000);
      const index = timeline.steps.findIndex(
        (x) => x.transfer === "self" && x.layer === l,
      );
      const start = timeline.startAt(index),
        len = timeline.startAt(index + 1) - start;
      const wheel = rotor(m, l, head, query, query - 1);
      assert.equal(wheel.blades.length, fold ? 16 : 5);
      await p.evaluate(() => {
        advance(250);
        advance(2400);
        el("run").click();
        advance(0);
      });
      let elapsed = 0;
      const kinds = [20, 20, 24, 25, 25, 26, 27];
      const phases = [0.114, 0.235, 0.337, 0.491, 0.644, 0.815, 0.961];
      for (const [stage, phase] of phases.entries()) {
        const t = start + phase * len;
        const bursts = await p.evaluate((dt) => move(dt), t - elapsed);
        elapsed = t;
        const label = await p.innerText("#readout");
        assert.equal(
          label,
          "H" + (head + 1) + " · Q" + (query + 1) + " · " + phaseName(phase),
        );
        assert.equal(bursts.length, 1, JSON.stringify([width, phase, errors]));
        const buf = bursts[0],
          seen = new Set();
        const kind = kinds[stage];
        for (let j = 0; j < buf.length; j += 13) {
          const [x, y, z, id, r, u, v, red, green, blue, k, h, op] = buf.slice(
            j,
            j + 13,
          );
          const b = wheel.blades[k];
          assert.equal(id, -8);
          assert.equal(h, head);
          assert(r > 0 && Math.max(red, green, blue) > 0);
          const d = op - kind;
          assert(d >= 0 && d < (kind === 20 || kind === 27 ? 4 : 1));
          const key = k * 4 + d;
          if (!seen.has(key)) close(u, phase);
          seen.add(key);
          if (kind >= 25) assert(!b.mask);
          const expected =
            kind === 20
              ? b.products[d].v
              : kind === 24
                ? b.raw
                : kind === 25
                  ? b.exp
                  : kind === 26
                    ? b.weight
                    : b.contribution[d];
          close(expected, v);
          if (stage === 0) {
            close(x, hubX(l) - 0.325 - b.products[d].depth);
            const rate = u / 0.155;
            close(Math.hypot(y - hubY, z), 2.836 - 0.307 * rate);
          }
          if (stage === 3) close(Math.hypot(y - hubY, z), 2.17);
          if (kind === 26) {
            const a = b.start + ((b.stop - b.start) * (u - 0.69)) / 0.18;
            close(x, hubX(l) - ringFront - 0.038);
            close(y, hubY + 1.54 * Math.sin(a));
            close(z, 1.54 * Math.cos(a));
          }
          checked++;
        }
        const live = wheel.blades.filter((b) => !b.mask).length;
        assert.equal(
          seen.size,
          (kind >= 25 ? live : wheel.blades.length) *
            (kind === 20 || kind === 27 ? 4 : 1),
        );
        frames++;
        const still = await p.evaluate(() => {
          el("hold").click();
          return move(468);
        });
        assert.deepEqual(still, bursts);
        if ([0, 3, 5, 6].includes(stage))
          await p.screenshot({
            path: "/tmp/proof/sweep-" + width + "-" + stage + ".png",
          });
        await p.evaluate(() => el("hold").click());
      }
      assert.deepEqual(errors, []);
      await p.close();
    }
    console.log(
      checked,
      "softmax GPU samples across",
      frames,
      "paused phases, signed products, masks, exponentials, arc lengths and weighted values verified",
    );
  } finally {
    await browser.close();
  }
})();
