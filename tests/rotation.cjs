const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const clock = require("./packet-probe.cjs");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const { decode } = await import("../decoder.mjs");
  const { playback } = await import("../trace.mjs");
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  const close = (a, b) => assert(Math.abs(a - b) < 3e-5, a + " vs " + b);
  let samples = 0,
    stops = 0,
    frames = 0;
  try {
    for (const width of [1360, 344]) {
      const p = await browser.newPage({
        viewport: { width, height: width === 344 ? 790 : 850 },
        hasTouch: true,
        deviceScaleFactor: 1,
        reducedMotion: "reduce",
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 200));
      });
      await p.addInitScript(clock);
      await p.addInitScript(require("./burst-probe.cjs"));
      await p.goto(process.argv[2] || "http://localhost:8080/");
      await p.waitForFunction(
        () => {
          if (el("boot").hidden) return true;
          advance(50);
          return false;
        },
        null,
        { polling: 60 },
      );
      for (const position of ["RoPE", "Sinusoidal", "None"])
        for (const deck of position === "None" ? [true] : [false, true]) {
          const hash =
            "#flight/" +
            (deck ? "2?" : "0?pose=-11.01,1.483,0,-5.36,2.63,2.71&") +
            "view=1&position=" +
            position;
          const text = await p.evaluate((hash) => {
            history.replaceState(null, "", hash);
            window.onhashchange();
            advance(500);
            advance(1800);
            el("run").click();
            advance(0);
            return el("prompt").value;
          }, hash);
          const m = decode(text, { position }),
            n = m.tokens.length;
          const t = playback(m, 8000);
          let at = 0;
          for (const [i, op] of t.steps.entries()) {
            if (!["Position", "KV cache"].includes(op.section)) continue;
            for (const frac of [0.128, 0.436, 0.916]) {
              const now =
                t.startAt(i) + frac * (t.startAt(i + 1) - t.startAt(i));
              const buffers = await p.evaluate((dt) => move(dt), now - at);
              at = now;
              const polar = position === "RoPE",
                spoke = deck && !polar;
              const live =
                (polar && op.section === "KV cache") ||
                (position === "Sinusoidal" && op.section === "Position");
              const kind = polar ? 13 : spoke ? 15 : 14;
              const seen = new Set();
              for (const v of buffers)
                for (let j = 0; j < v.length; j += 13) {
                  const [
                    x,
                    y,
                    z,
                    tag,
                    size,
                    u,
                    value,
                    r,
                    g,
                    b,
                    id,
                    pair,
                    type,
                  ] = v.slice(j, j + 13);
                  if (type < 13 || type > 15) continue;
                  assert(live);
                  assert.equal(type, kind);
                  assert.equal(tag, -8);
                  assert(size > 0 && Math.max(r, g, b) > 0);
                  const phase = polar
                    ? id / 10000 ** (pair / 2)
                    : spoke
                      ? (pair * Math.PI) / 8
                      : id / 10000 ** (pair / 8);
                  close(value, spoke ? m.offsets[id][pair] : phase);
                  if (!seen.has(id * 16 + pair)) {
                    close(u, polar ? Math.min(1, (frac * n) / (id + 1)) : frac);
                    if (u === 1) stops++;
                    seen.add(id * 16 + pair);
                  }
                  let dx, dy, radius;
                  if (deck) {
                    const pitch = Math.min(2.01, 6.96 / n),
                      rad = pitch * 0.44;
                    dx = z - pitch * (id - (n - 1) / 2);
                    dy = y - 2.99 - 0.51 - rad;
                    close(x, -10.75 - (spoke ? 0.182 : 0.193 + pair * 0.04));
                    radius =
                      rad *
                      (spoke ? (0.43 + 0.25 * value) * u : pair ? 0.39 : 0.71);
                  } else {
                    dx = x + 10.904;
                    dy = y - 1.812;
                    close(z, (id - (n - 1) * 0.5) * Math.min(0.94, 6 / n));
                    radius = polar
                      ? pair
                        ? 0.351
                        : 0.663
                      : 0.69 - pair * 0.079;
                  }
                  const angle = spoke ? phase : phase * u;
                  close(dx, radius * Math.cos(angle));
                  close(dy, radius * Math.sin(angle));
                  samples++;
                }
              if (live)
                assert(
                  seen.size > 0,
                  JSON.stringify({ hash, op: op.label, frac, errors }),
                );
              else assert.equal(seen.size, 0);
              frames++;
              if (live && frac === 0.436 && op.layer === 0) {
                const held = await p.evaluate(() => {
                  el("hold").click();
                  return move(1000);
                });
                assert.deepEqual(held, buffers);
                await p.screenshot({
                  path:
                    "/tmp/proof/rotation-" +
                    width +
                    "-" +
                    position +
                    "-" +
                    Number(deck) +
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
    assert(stops > 0);
    console.log(
      samples,
      "GPU phase samples,",
      stops,
      "hands at completed records,",
      frames,
      "frames, both displays, 3 position modes, freeze and resume passed",
    );
  } finally {
    await browser.close();
  }
})();
