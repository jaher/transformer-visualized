const { chromium } = require("playwright");
const assert = require("node:assert/strict");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const { decode } = await import("../decoder.mjs");
  const { playback } = await import("../trace.mjs");
  const { records } = await import("../bookshelf.mjs");
  const { deposit } = await import("../refill.mjs");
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
        architecture: "Encoder–decoder",
        source: fold
          ? "We see a bright blue sky above the hill with lights and stars in the distance"
          : "We see a bright sky",
        norm: fold ? "LayerNorm" : "RMSNorm",
      };
      const pose = fold
        ? "11.30,5.96,-11,-4.1,4.9,9.92"
        : "11.3,4.623,-11,-5.26,5.4,9.28";
      await p.goto(
        (process.argv[2] || "http://localhost:8080/") +
          "#flight/dual?" +
          new URLSearchParams({ ...cfg, view: 1, pose }),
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
      const index = timeline.steps.findIndex((x) => x.memory);
      const start = timeline.startAt(index),
        len = timeline.startAt(index + 1) - start;
      const rows = records(m);
      assert.equal(rows.length, fold ? 16 : 5);
      await p.evaluate(() => {
        advance(250);
        advance(2400);
        el("run").click();
        advance(0);
      });
      let elapsed = 0;
      for (const phase of [0.157, 0.292, 0.499, 0.673, 0.839, 0.937]) {
        const t = start + phase * len;
        const bursts = await p.evaluate((dt) => move(dt), t - elapsed);
        elapsed = t;
        assert.equal(bursts.length, 1, JSON.stringify([width, phase, errors]));
        const b = bursts[0],
          seen = new Set();
        for (let k = 0; k < b.length; k += 13) {
          const [x, y, z, id, r, u, w, red, green, blue, i, d, side] = b.slice(
            k,
            k + 13,
          );
          assert.equal(id, -8);
          assert([15, 16].includes(side));
          assert(r > 0 && Math.max(red, green, blue) > 0);
          const v = m.encoder.context[i][d];
          close(w, v);
          assert.equal(green < blue, v < 0);
          const key = i * 32 + 2 * d + (side - 15);
          if (!seen.has(key)) close(u, phase * 1.063 - (d % 4) * 0.021);
          seen.add(key);
          const a = deposit(rows[i], rows[i].cells[d], side === 15 ? -1 : 1, u);
          close(x, a.x);
          close(y, a.y);
          close(z, a.z);
          checked++;
        }
        assert.equal(seen.size, 32 * rows.length);
        frames++;
        if (phase === 0.499 || phase === 0.937) {
          const still = await p.evaluate(() => {
            el("hold").click();
            return move(460);
          });
          assert.deepEqual(still, bursts);
          await p.screenshot({
            path:
              "/tmp/proof/store-" +
              width +
              "-" +
              Math.round(phase * 100) +
              ".png",
          });
          await p.evaluate(() => el("hold").click());
        }
      }
      const next = await p.evaluate(
        (dt) => move(dt),
        start + len + 44 - elapsed,
      );
      assert(next.length === 1 && next[0][12] === 8);
      assert.deepEqual(errors, []);
      await p.close();
    }
    console.log(
      checked,
      "source memory samples across",
      frames,
      "GPU frames, both mirrored walls, roof, pause and decoder handoff",
    );
  } finally {
    await browser.close();
  }
})();
