const { chromium } = require("playwright");
const assert = require("node:assert/strict");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const { decode } = await import("../decoder.mjs");
  const { playback } = await import("../trace.mjs");
  const { mountGates } = await import("../gate-lamps.mjs");
  const { raisedGate, normalizePulse } = await import("../norm-motion.mjs");
  const { stepsPerPulse, stride, maxPulses } = await import("../exchange.mjs");
  const out = new Float32Array(maxPulses * stepsPerPulse * stride);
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
      for (const raised of [false, true]) {
        const hash = raised ? "3/2" : "dual";
        const view = raised
          ? { q: 3, c: 14, site: "cross" }
          : { pose: "-2.6,2.92,1.977,-1.408,0.277,0.451" };
        await p.goto(
          (process.argv[2] || "http://localhost:8080/") +
            "#flight/" +
            hash +
            "?" +
            new URLSearchParams({ view: 1, ...cfg, ...view }),
        );
        if (raised) await p.reload();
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
        const inputs = [false, true].map((src) =>
          m.layers.map((_, l) => mountGates(m, l, () => {}, [], src)),
        );
        const face = raised ? raisedGate(m, 1, 2, 2) : null;
        await p.evaluate(() => {
          advance(250);
          advance(2400);
          el("run").click();
          advance(0);
        });
        let elapsed = 0;
        for (const [i, step] of timeline.steps.entries()) {
          if (step.section !== "Normalization") continue;
          const detail = face && step.site === 2 && step.layer === 1;
          if (raised && !detail) continue;
          const begin = timeline.startAt(i),
            length = timeline.startAt(i + 1) - begin;
          for (const phase of [0.173, 0.327, 0.591, 0.839]) {
            const t = begin + phase * length;
            const bursts = await p.evaluate((dt) => move(dt), t - elapsed);
            elapsed = t;
            if (detail) {
              const gate = m.layers[1].rows[2].cross.pre;
              const text =
                "Cross · T3 · " +
                (fold
                  ? "μ " +
                    gate.mean.toFixed(4) +
                    " · σ² " +
                    gate.variance.toFixed(4)
                  : "RMS " + gate.rms.toFixed(4));
              const measured = await p
                .locator("#readout")
                .evaluate((b) => [
                  b.textContent,
                  b.clientWidth,
                  b.scrollWidth,
                  b.getBoundingClientRect().x,
                ]);
              assert.equal(measured[0], text);
              assert(
                measured[1] >= measured[2] && measured[3] >= 0,
                JSON.stringify(measured),
              );
            }
            const n = normalizePulse(
              timeline.trace(t),
              inputs[+step.source],
              face,
              raised ? 1 : 0,
              out,
            );
            if (!n) {
              assert.deepEqual(bursts, []);
              continue;
            }
            assert.equal(
              bursts.length,
              1,
              JSON.stringify([i, width, raised, phase, errors]),
            );
            assert.equal(bursts[0].length, n * stride);
            for (let j = 0; j < bursts[0].length; j++)
              close(bursts[0][j], out[j]);
            frames++;
            checked += n;
            if (
              step.layer === 1 &&
              !step.source &&
              (detail || step.site === 0) &&
              [0.173, 0.591, 0.839].includes(phase)
            ) {
              const still = await p.evaluate(() => {
                el("hold").click();
                return move(440);
              });
              assert.deepEqual(still, bursts);
              await p.screenshot({
                path:
                  "/tmp/proof/wave-" +
                  (raised ? "cross" : "lamp") +
                  "-" +
                  width +
                  "-" +
                  Math.round(phase * 100) +
                  ".png",
              });
              await p.evaluate(() => el("hold").click());
            }
          }
        }
        if (raised) {
          const picked = await p.evaluate(() => {
            el("readout").click();
            advance(0);
            return [el("packetLane").value, el("datum").textContent];
          });
          const checkChannel = (text, token) => {
            assert.match(text, /^C14 = /);
            assert(
              Math.abs(
                Number(text.slice(6)) -
                  m.layers[1].rows[token].cross.pre.output[13],
              ) < 1e-12,
              text,
            );
          };
          assert.equal(picked[0], "2");
          checkChannel(picked[1], 2);
          const changed = await p.evaluate(() => {
            el("packetLane").value = "0";
            el("packetLane").dispatchEvent(new Event("change"));
            advance(0);
            return [el("readout").textContent, el("datum").textContent];
          });
          assert(changed[0].includes("Cross · T1"), changed[0]);
          checkChannel(changed[1], 0);
        }
        assert.deepEqual(errors, []);
      }
      await p.close();
    }
    console.log(
      checked,
      "gate lights across",
      frames,
      "GPU frames, raised cross-attention and pause match",
    );
  } finally {
    await browser.close();
  }
})();
