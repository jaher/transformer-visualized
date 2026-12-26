const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const clock = require("./packet-probe.cjs");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const { decode } = await import("../decoder.mjs");
  const { playback } = await import("../trace.mjs");
  const { inject, transport } = await import("../admission.mjs");
  const { sourceRack } = await import("../source-rack.mjs");
  const { sockets } = await import("../cartridge.mjs");
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  const close = (x, y) => assert(Math.abs(x - y) < 2e-5, x + " vs " + y);
  let checked = 0,
    frames = 0;
  try {
    for (const width of [1360, 344])
      for (const [deck, source] of [
        [false, false],
        [true, false],
        [false, true],
      ]) {
        const p = await browser.newPage({
          viewport: { width, height: width === 344 ? 790 : 850 },
          hasTouch: true,
          reducedMotion: "reduce",
          deviceScaleFactor: 1,
        });
        const errors = [];
        p.on("pageerror", (e) => errors.push(e.message));
        p.on("console", (m) => {
          if (m.type() === "error") errors.push(m.text().slice(0, 230));
        });
        await p.addInitScript(clock);
        await p.addInitScript(require("./burst-probe.cjs"));
        const cfg = { position: "Sinusoidal" };
        if (source)
          Object.assign(cfg, {
            architecture: "Encoder–decoder",
            source:
              width === 344
                ? "We see a bright blue sky above the hill with lights and stars in the distance"
                : "We see a bright sky",
          });
        await p.goto(
          (process.argv[2] || "http://localhost:8080/") +
            (source
              ? "#flight/dual?" +
                new URLSearchParams({
                  ...cfg,
                  view: 1,
                  pose:
                    width === 344
                      ? "-12.6,2.55,-11,-7.68,6.1,3.9"
                      : "-12.68,2.41,-11,-4.76,3.41,2.3",
                })
              : "#flight/1" +
                (deck ? "" : "/tokens") +
                "?view=1&position=Sinusoidal&q=3&c=8"),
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

        const text = await p.inputValue("#prompt");
        const first = decode(text, cfg);
        for (const append of [false, true]) {
          const full = append ? decode(text + " blue", cfg, first) : first;
          const m = source && !append ? full.encoder : full;
          if (source) {
            assert.equal(m.tokens.length, append ? 6 : width === 344 ? 16 : 5);
            if (append) assert.equal(m.encoder, first.encoder);
          }
          const n = m.tokens.length;
          const selected = append ? n - 1 : 2,
            d = 7;
          const span = Math.min(0.94, 6 / n);
          const slots =
            source && !append
              ? sourceRack(full)
              : sockets(m, (i) => (i - (n - 1) / 2) * span);
          const timeline = playback(full, 8000);
          assert.equal(timeline.steps[0].source, source && !append);
          await p.evaluate(
            ([append, source]) => {
              if (append) el("prompt").value += " blue";
              advance(280);
              advance(1300);
              el("run").click();
              if (append && !source) {
                const sel = el("lane");
                sel.selectedIndex = sel.options.length - 1;
                sel.dispatchEvent(new Event("change"));
              }
              advance(0);
            },
            [append, source],
          );
          let clock = 0;
          for (const i of [0, 1]) {
            const start = timeline.startAt(i),
              length = timeline.startAt(i + 1) - start;
            for (const phase of [0.2, 0.447, 0.693, 0.849]) {
              const t = start + phase * length;
              const bursts = await p.evaluate((ms) => move(ms), t - clock);
              clock = t;
              assert.equal(
                bursts.length,
                1,
                JSON.stringify([width, deck, append, i, phase, errors]),
              );
              const seen = new Set(),
                v = bursts[0];
              const equations = i === 1 && deck;
              for (let j = 0; j < v.length; j += 13) {
                const [
                  x,
                  y,
                  z,
                  type,
                  radius,
                  u,
                  weight,
                  r,
                  g,
                  b,
                  token,
                  channel,
                  kind,
                ] = v.slice(j, j + 13);
                assert.equal(type, -8);
                assert(token >= m.reuse && token < n);
                assert(radius > 0 && Math.max(r, g, b) > 0);
                const slot = slots[token],
                  cell = slot.cells[channel],
                  e = cell.value;
                if (kind === 14) {
                  assert(!deck && i === 1);
                  continue;
                }
                if (equations) {
                  assert.equal(token, selected);
                  assert.equal(channel, d);
                  const operand = [e, m.offsets[token][d], m.input[token][d]][
                    kind - 10
                  ];
                  assert(phase < 0.5 ? [10, 11].includes(kind) : kind === 12);
                  close(weight, operand);
                  close(x, -14.812);
                  close(y, 1.081);
                  close(z, (kind - 11) * 2.064 + operand * 0.288 * u);
                } else {
                  assert.equal(kind, 8 + i);
                  close(weight, i ? m.input[token][channel] : e);
                  if (!deck) {
                    const q = (i ? transport : inject)(slot, cell, u);
                    close(x, q.x);
                    close(y, q.y);
                    close(z, q.z);
                  } else {
                    const s = Math.min(1, span / 0.9);
                    const end =
                      0.08 +
                      (token === selected ? 0.36 * s : 0) +
                      0.029 +
                      0.072 +
                      ((0.385 * Math.abs(e)) / Math.sqrt(3)) * s +
                      0.038;
                    close(x, -13 - end);
                    close(y, 0.862 + 4.79 - channel * 0.218);
                    close(
                      z,
                      slot.center + Math.sign(e) * span * 0.89 * 0.352 * u,
                    );
                  }
                }
                seen.add(token * 16 + channel);
                checked++;
              }
              assert.equal(seen.size, equations ? 1 : (n - m.reuse) * 16);
              frames++;
              if (!append && phase === 0.693) {
                const still = await p.evaluate(() => {
                  el("hold").click();
                  return move(700);
                });
                assert.deepEqual(still, bursts);
                await p.screenshot({
                  path:
                    (source
                      ? "/tmp/proof/enc-admission-"
                      : "/tmp/proof/entrance-") +
                    width +
                    "-" +
                    Number(deck) +
                    "-" +
                    i +
                    ".png",
                });
                await p.evaluate(() => el("hold").click());
              }
            }
          }
          await p.evaluate(() => {
            el("run").click();
            advance(0);
          });
        }
        assert.deepEqual(errors, []);
        await p.close();
      }
    console.log(
      checked,
      "live GPU samples covered all encoder and decoder channels, stored prefixes, equation traces and pause across",
      frames,
      "frames",
    );
  } finally {
    await browser.close();
  }
})();
