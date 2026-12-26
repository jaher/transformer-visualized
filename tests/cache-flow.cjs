const assert = require("node:assert/strict"),
  { chromium } = require("playwright");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
const instrument = require("./packet-probe.cjs");
(async () => {
  const { decode } = await import("../decoder.mjs");
  const { sequence } = await import("../trace.mjs");
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  let counts = 0,
    hits = 0;
  try {
    const errors = [];
    for (const width of [1360, 344]) {
      const height = width === 344 ? 790 : 850;
      const p = await b.newPage({
        viewport: { width, height },
        deviceScaleFactor: 1,
        hasTouch: true,
        reducedMotion: "reduce",
      });
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 240));
      });
      await p.addInitScript(instrument);
      await p.addInitScript(() => {
        const gl = WebGL2RenderingContext.prototype;
        const point = gl.drawArrays;
        gl.drawArrays = function (mode, first, number) {
          if (mode === this.POINTS && number > 500) {
            const program = this.getParameter(this.CURRENT_PROGRAM);
            const fill = this.getUniformLocation(program, "fillKV");
            const writing = this.getUniformLocation(program, "projecting");
            if (fill && writing) {
              window.rows = Array.from(this.getUniform(program, fill));
              window.bank = this.getUniform(program, writing);
            }
          }
          return point.apply(this, arguments);
        };
        window.el = (id) => document.getElementById(id);
      });
      await p.goto(process.argv[2] || "http://localhost:8080/");
      await p.waitForFunction(
        () => {
          if (el("boot").hidden) return true;
          advance(100);
          return false;
        },
        null,
        { polling: 80, timeout: 20000 },
      );
      const prompt = "The future of intelligence is";
      const choose = async (params, pose) => {
        const hash =
          "#flight/0?" +
          new URLSearchParams({
            view: 1,
            ...params,
            prompt,
            pose: pose.join(","),
          });
        await p.evaluate(
          (hash) =>
            new Promise((resolve) => {
              addEventListener(
                "hashchange",
                () => {
                  advance(400);
                  advance(500);
                  resolve();
                },
                { once: true },
              );
              location.hash = hash;
            }),
          hash,
        );
      };
      for (const [attention, precision, layout] of [
        ["MHA", "FP32", "Dense"],
        ["GQA", "FP8", "Paged"],
        ["MQA", "INT8", "Paged"],
        ["MLA", "INT4", "Paged"],
      ]) {
        const cfg = { attention, precision, layout };
        const model = decode(prompt, cfg);
        await choose(cfg, [
          -7.9,
          -2.47,
          4.03,
          -1.12,
          0.525,
          width === 344 ? 7.9 : 4.21,
        ]);
        for (const prefix of [false, true]) {
          const run = prefix ? decode(prompt + " clear", cfg, model) : model;
          const count = run.tokens.length;
          const steps = sequence(run);
          let elapsed = 0;
          await p.evaluate((add) => {
            if (add) el("prompt").value += " clear";
            el("run").click();
            advance(0);
          }, prefix);
          for (const [l, { store }] of run.layers.entries()) {
            const i = steps.findIndex(
              (s) => s.section === "KV cache" && s.layer === l,
            );
            for (const part of [0.075, 0.463, 0.941]) {
              const at = (8000 * (i + part)) / steps.length;
              const state = await p.evaluate((delta) => {
                window.rows = undefined;
                window.bank = -1;
                advance(delta);
                return {
                  fill: window.rows,
                  layer: window.bank,
                  note: el("readout").textContent,
                };
              }, at - elapsed);
              elapsed = at;
              const written = run.reuse + (count - run.reuse) * part;
              const required = [0, 1, 2].map((j) =>
                j < l ? count : j === l ? written : run.reuse,
              );
              assert.equal(state.layer, l, JSON.stringify(state));
              for (const [j, n] of required.entries()) {
                assert(
                  Math.abs(state.fill[j] - n) < 1e-5,
                  JSON.stringify({ state, required }),
                );
                counts++;
              }
              const bytes = store.pages.reduce((a, b) => a + b.byteLength, 0);
              const used = Math.floor(written) * store.stride;
              assert.equal(
                state.note,
                Math.floor(written) +
                  "/" +
                  count +
                  " KV · " +
                  run.reuse +
                  " reused tokens · " +
                  used +
                  "/" +
                  bytes +
                  " B",
              );
              if (l === 0 && attention === "MHA" && part === 0.463)
                await p.screenshot({
                  path:
                    "/tmp/proof/writing-" +
                    width +
                    (prefix ? "-append" : "") +
                    ".png",
                });
            }
          }
          await p.evaluate(() => {
            el("run").click();
            advance(800);
          });
        }
        const groups = attention === "MLA" ? 1 : model.groups;
        const store = model.layers[0].store;
        const pitch = 1.13 / Math.max(6, store.pageSize * store.pages.length);
        const depth = { 32: 0.54, 8: 0.31, 4: 0.16 }[store.bits];
        const token = 4;
        for (let g = 0; g < groups; g++) {
          const page = Math.floor(token / store.pageSize);
          const x = -7.9 + 0.64 * (g - (groups - 1) / 2),
            y = -2.97 + token * pitch,
            z = 3.682 + depth + 0.15 * (page % 2);
          await choose(cfg, [x, y, z, 0, 0.07, 2.2]);
          if (width === 344) await p.touchscreen.tap(width / 2, height / 2);
          else await p.mouse.click(width / 2, height / 2);
          const state = await p.evaluate(() => {
            advance(700);
            const result = ["section", "token", "head", "layer"].map(
              (id) => el(id)?.selectedIndex,
            );
            result[0] = el("section")?.value;
            el("close").click();
            advance(500);
            return result;
          });
          assert.deepEqual(
            state,
            ["KV cache", token, (g * 4) / groups, 0],
            JSON.stringify({ width, cfg, g, state }),
          );
          hits++;
        }
      }
      await p.close();
    }
    assert.deepEqual(errors, []);
    console.log(
      counts,
      "GPU write positions, byte counters and",
      hits,
      "direct record picks across four storage widths and both layouts passed",
    );
  } finally {
    await b.close();
  }
})();
