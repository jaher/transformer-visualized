const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const inject = require("./packet-probe.cjs");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const { decode } = await import("../decoder.mjs");
  const { playback } = await import("../trace.mjs");
  const { tower } = await import("../tower.mjs");
  const { cellY, columnZ } = await import("../projection.mjs");
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  const close = (x, y) => assert(Math.abs(x - y) < 2e-5, x + " vs " + y);
  let checked = 0,
    frames = 0;
  try {
    for (const width of [1360, 344])
      for (const deck of [false, true]) {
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
        await p.addInitScript(inject);
        await p.addInitScript(require("./burst-probe.cjs"));
        await p.goto(
          (process.argv[2] || "http://localhost:8080/") +
            "#flight/8" +
            (deck ? "/logits" : ""),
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
        assert.equal(await p.locator("#projector").isVisible(), deck);
        const model = decode(await p.inputValue("#prompt"));
        const timeline = playback(model, 8000);
        const rank = model.ranking;
        const max = Math.max(...model.logits.map(Math.abs));
        const state = model.final.output;
        const hidden = Math.max(...state.map(Math.abs));
        await p.evaluate(() => {
          advance(200);
          advance(2300);
          el("run").click();
          advance(0);
        });
        let clock = 0;
        for (const [i, step] of timeline.steps.entries()) {
          if (step.section !== "Output") continue;
          const ms = timeline.startAt(i),
            span = timeline.startAt(i + 1) - ms;
          for (const phase of [0.123, 0.33, 0.549, 0.731, 0.913]) {
            const t = ms + phase * span;
            const buffer = await p.evaluate((dt) => move(dt), t - clock);
            clock = t;
            assert.equal(
              buffer.length,
              1,
              [width, deck, step.label, phase, errors].join("/"),
            );
            const kind =
              step.label === "Final norm"
                ? 4
                : step.label === "Logits"
                  ? phase < 0.66
                    ? 5
                    : 6
                  : 7;
            const front =
              kind === 5
                ? phase / 0.66
                : kind === 6
                  ? (phase - 0.66) / 0.34
                  : phase;
            const expected = new Set();
            for (let j = 0; j < buffer[0].length; j += 13) {
              const [x, y, z, code, w, u, v, r, g, b, index, d, group] =
                buffer[0].slice(j, j + 13);
              assert.equal(code, -8);
              assert.equal(group, kind);
              assert(w > 0 && Math.max(r, g, b) > 0);
              const key = index + "/" + d;
              if (!expected.has(key)) close(u, front);
              expected.add(key);
              assert(u >= 0 && u <= front + 0.00001);
              const base = deck ? 8.56 : 0,
                face = deck ? 12.02 - 0.148 : 12.02;
              if (kind === 4) {
                close(v, state[d]);
                close(x, face);
                close(y, base + cellY(d));
                close(z, (3.17 + (0.282 * Math.abs(v)) / hidden) * (1 - 2 * u));
              } else {
                const item = rank[index],
                  port = columnZ(index, rank.length);
                const roof = tower(index, rank);
                if (kind === 5) {
                  const weight =
                    model.unembedding[model.vocab.indexOf(item.token)][d];
                  close(v, weight * state[d]);
                  close(x, face);
                  close(
                    y,
                    base + cellY(d) + ((deck ? 2.765 : -2.47) - cellY(d)) * u,
                  );
                  close(z, port);
                  assert(v < 0 ? b > r : r > b);
                } else if (kind === 6) {
                  close(v, item.logit);
                  close(x, deck ? face : 12.025 + (roof.x - 12.025) * u);
                  close(
                    y,
                    deck
                      ? base + 2.765 + ((0.322 * v) / max) * u
                      : -2.47 + 0.33 * Math.sin(Math.PI * u),
                  );
                  close(z, deck ? port : port + (roof.z - port) * u);
                } else {
                  close(v, item.p);
                  close(x, deck ? face : roof.x + 0.375);
                  close(y, deck ? base - 2.52 : -2.37 + u * roof.height);
                  close(z, deck ? port + 0.136 * (2 * u - 1) : roof.z);
                }
              }
              checked++;
            }
            assert.equal(
              expected.size,
              kind === 4 ? 16 : kind === 5 ? 304 : 19,
            );
            frames++;
            if (phase === (kind === 6 ? 0.913 : 0.33)) {
              const paused = await p.evaluate(() => {
                el("hold").click();
                return move(840);
              });
              assert.deepEqual(paused, buffer);
              await p.screenshot({
                path:
                  "/tmp/proof/arrival-" +
                  width +
                  "-" +
                  +deck +
                  "-" +
                  kind +
                  ".png",
              });
              await p.evaluate(() => el("hold").click());
            }
          }
        }
        assert.deepEqual(errors, []);
        await p.close();
      }
    console.log(
      checked,
      "GPU samples matched the normalized state, signed products, logit fan and skyline across",
      frames,
      "frames. Direct links and pause passed.",
    );
  } finally {
    await browser.close();
  }
})();
