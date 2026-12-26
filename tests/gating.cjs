const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const inject = require("./packet-probe.cjs");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const { decode } = await import("../decoder.mjs");
  const { cylinders } = await import("../reactor.mjs");
  const { feeds } = await import("../gating.mjs");
  const { ignite } = await import("../source-feed.mjs");
  const { sourceCells } = await import("../furnace.mjs");
  const { playback } = await import("../trace.mjs");
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  const close = (x, y) => assert(Math.abs(x - y) < 2e-5, x + " vs " + y);
  let checked = 0,
    poses = 0;
  try {
    for (const width of [1360, 344]) {
      const p = await browser.newPage({
        viewport: { width, height: width === 344 ? 790 : 850 },
        hasTouch: true,
        reducedMotion: "reduce",
        deviceScaleFactor: 1,
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 300));
      });
      await p.addInitScript(inject);
      await p.addInitScript(require("./burst-probe.cjs"));
      await p.goto(process.argv[2] || "http://localhost:8080/");
      await p.waitForFunction(
        () => {
          if (el("boot").hidden) return true;
          advance(50);
          return false;
        },
        null,
        { polling: 70 },
      );
      for (const [mlp, architecture, source = false] of [
        ["SwiGLU", "Decoder"],
        ["MoE", "Encoder–decoder"],
        ["SwiGLU", "Encoder–decoder", true],
        ["MoE", "Encoder–decoder", true],
      ]) {
        const cfg = { mlp, architecture, source: "We see the sky" };
        const text = "The future of intelligence is";
        const previous = decode(text, cfg);
        const append = !source && mlp === "MoE";
        const model = append
          ? decode(text + " bright", cfg, previous)
          : previous;
        const timeline = playback(model, 8000);
        const hash =
          "#flight/0?" +
          new URLSearchParams({
            view: 1,
            prompt: text,
            ...cfg,
            pose: source
              ? "1.90,2.67,-11,0.84,5.86,5.63"
              : "2.26,1.61,0,-2.31,6.81,5.92",
          });
        await p.evaluate(
          (hash) =>
            new Promise((resolve) => {
              addEventListener(
                "hashchange",
                () => {
                  advance(410);
                  advance(1700);
                  resolve();
                },
                { once: true },
              );
              location.hash = hash;
            }),
          hash,
        );
        await p.evaluate((append) => {
          if (append) el("prompt").value += " bright";
          el("run").click();
          advance(0);
        }, append);
        let clock = 0;
        for (const [i, step] of timeline.steps.entries()) {
          if (step.source !== source || step.section !== "Feed-forward")
            continue;
          const stack = source ? model.encoder : model;
          const t = stack.tokens.length - 1;
          const l = step.layer;
          const row = stack.layers[l].rows[t];
          const active = source
            ? ignite(row, l, sourceCells(row, l, t))
            : feeds(row, l, cylinders(row, l, t));
          const ms = timeline.startAt(i);
          const span = timeline.startAt(i + 1) - ms;
          for (const phase of source
            ? [0.079, 0.163, 0.295, 0.449, 0.583, 0.684, 0.807, 0.932]
            : [0.098, 0.25, 0.362, 0.456, 0.508, 0.626, 0.75, 0.803, 0.915]) {
            const target = ms + phase * span;
            const buffers = await p.evaluate((dt) => move(dt), target - clock);
            assert.equal(
              buffers.length,
              1,
              [width, mlp, l, phase, errors].join("/"),
            );
            clock = target;
            const buffer = buffers[0];
            const selected = active.filter(
              (a) => a.start < phase && a.end > phase && a.energy > 0,
            );
            const tags = new Set();
            for (let j = 0; j < buffer.length; j += 13) {
              const [
                x,
                y,
                z,
                type,
                w,
                progress,
                value,
                r,
                g,
                b,
                bank,
                d,
                kind,
              ] = buffer.slice(j, j + 13);
              const id = [bank, d, kind].join("/");
              const path = selected.find(
                (p) => p.b === bank && p.d === d && p.kind === kind,
              );
              assert(path, id);
              assert.equal(type, -8);
              const pos = path.point(progress);
              close(x, pos.x);
              close(y, pos.y);
              close(z, pos.z);
              close(value, path.value);
              const front = (phase - path.start) / (path.end - path.start);
              if (!tags.has(id)) close(progress, front);
              tags.add(id);
              assert(progress <= front + 0.00001 && progress >= 0);
              assert(w > 0 && Math.max(r, g, b) > 0);
              checked++;
            }
            assert.equal(tags.size, selected.length);
            poses++;
            if ((phase === 0.456 || phase === 0.684) && l === 1) {
              const held = await p.evaluate(() => {
                el("hold").click();
                return move(800);
              });
              assert.deepEqual(held, buffers);
              await p.screenshot({
                path:
                  "/tmp/proof/" +
                  (source ? "source-" : "") +
                  "firing-" +
                  width +
                  "-" +
                  mlp +
                  ".png",
              });
              await p.evaluate(() => el("hold").click());
            }
          }
          const tail = timeline.seek(i + 1);
          assert.deepEqual(
            await p.evaluate((dt) => move(dt), tail - clock),
            [],
          );
          clock = tail;
        }
        await p.evaluate(() => {
          el("run").click();
          advance(250);
        });
        assert.deepEqual(errors, []);
      }
      await p.close();
    }
    console.log(
      checked,
      "GPU samples matched encoder and decoder signed gate, up, product, router, weighted term and down values over",
      poses,
      "frames",
    );
  } finally {
    await browser.close();
  }
})();
