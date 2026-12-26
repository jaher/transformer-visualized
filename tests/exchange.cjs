const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const inject = require("./packet-probe.cjs");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const { decode } = await import("../decoder.mjs");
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
      await p.addInitScript(() => {
        const gl = WebGL2RenderingContext.prototype,
          draw = gl.drawArrays;
        gl.drawArrays = function (mode, start, count) {
          if (mode === this.POINTS) {
            const pg = this.getParameter(this.CURRENT_PROGRAM);
            const loc = this.getAttribLocation(pg, "path");
            if (
              loc !== -1 &&
              this.getVertexAttrib(loc, this.VERTEX_ATTRIB_ARRAY_STRIDE) ===
                13 * 4
            ) {
              const before = this.getParameter(this.ARRAY_BUFFER_BINDING);
              const values = new Float32Array(count * 13);
              this.bindBuffer(
                this.ARRAY_BUFFER,
                this.getVertexAttrib(
                  loc,
                  this.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING,
                ),
              );
              this.getBufferSubData(this.ARRAY_BUFFER, start * 13 * 4, values);
              this.bindBuffer(this.ARRAY_BUFFER, before);
              window.bursts.push(Array.from(values));
            }
          }
          return draw.apply(this, arguments);
        };
        window.el = (id) => document.getElementById(id);
        window.bursts = [];
        window.move = (dt) => {
          window.bursts = [];
          advance(dt);
          return window.bursts;
        };
      });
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
      for (const [mode, extra] of [
        ["self", {}],
        ["dense", { beams: "All queries" }],
        ["one", { attention: "MLA" }],
        ["solo", { h: 3 }],
        ["last", { beams: "Last query", mask: "Window 4", attention: "GQA" }],
        [
          "both",
          {
            architecture: "Encoder–decoder",
            attention: "MLA",
            precision: "INT4",
          },
        ],
        ["append", { attention: "MQA" }],
      ]) {
        const text =
          mode === "dense"
            ? Array.from({ length: 16 }, (_, k) => "T" + k).join(" ")
            : mode === "one"
              ? "The"
              : "The future of intelligence is";
        const cfg = { source: "A distant signal", ...extra };
        const hash =
          "#flight/" +
          (mode === "both" ? "dual" : "4/1") +
          "?" +
          new URLSearchParams({ view: 1, prompt: text, ...cfg });
        const initial = decode(text, cfg);
        const add = mode === "append";
        const model = add ? decode(text + " clear", cfg, initial) : initial;
        const timeline = playback(model, 8000);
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
        await p.evaluate((add) => {
          if (add) el("prompt").value += " clear";
          el("run").click();
          advance(0);
        }, add);
        let last = 0;
        for (const [i, step] of timeline.steps.entries()) {
          if (!step.transfer) continue;
          const at = timeline.seek(i),
            l = step.layer,
            kind = step.transfer;
          const data = await p.evaluate((dt) => move(dt), at - last);
          last = at;
          assert.equal(
            data.length,
            1,
            mode + " " + kind + " " + l + " " + errors.join(","),
          );
          const a = data[0],
            net = step.source ? model.encoder : model,
            n = net.tokens.length;
          const expect = new Map();
          for (let q = step.skip; q < n; q++) {
            if (kind === "cross" && q !== n - 1) continue;
            if (kind === "encoder" && q !== 0 && q !== n - 1) continue;
            if (mode === "last" && q !== n - 1) continue;
            const row = net.layers[l].rows[q];
            for (const [h, head] of (kind === "cross"
              ? row.cross
              : row
            ).heads.entries()) {
              if (mode === "solo" && l === 0 && h !== 2) continue;
              for (const [k, w] of head.weights.entries())
                if (w) expect.set([h, q, k].join("/"), w);
            }
          }
          assert.equal(
            a.length,
            expect.size * 13 * 7,
            mode +
              " " +
              kind +
              " block " +
              l +
              " expected " +
              expect.size +
              " got " +
              a.length / (13 * 7),
          );
          for (let j = 0; j < a.length; j += 13 * 7) {
            const [x, y, z, tag, radius, t, w, r, g, b, h, q, k] = a.slice(
              j,
              j + 13,
            );
            const key = [h, q, k].join("/");
            assert(expect.has(key));
            close(w, expect.get(key));
            expect.delete(key);
            assert(tag === -8 && radius > 0 && r + g + b > 0 && t > 0);
            const base = -9.6 + 7 * l;
            if (kind === "encoder") {
              close(
                x,
                base + 0.626 + h * 0.645 + 0.13 * Math.sin(2 * Math.PI * t),
              );
              close(
                z,
                -11 +
                  ((1 - t) * k + t * q - (n - 1) / 2) * Math.min(0.86, 5 / n),
              );
            } else if (kind === "self") {
              close(
                x,
                base +
                  0.55 +
                  h * 0.72 +
                  (k === q
                    ? 0.14 * Math.sin(2 * Math.PI * t)
                    : 0.08 * Math.sin(Math.PI * t)),
              );
              close(
                z,
                ((1 - t) * k + t * q - (n - 1) / 2) * Math.min(0.94, 6 / n),
              );
            } else {
              close(z, -7.1 + 4.4 * t);
              close(
                y,
                4.09 -
                  3.39 * t +
                  (5.04 + 0.61 * w) * Math.sin(Math.PI * t ** 1.7),
              );
            }
            checked++;
          }
          assert.equal(expect.size, 0);
          poses++;
          if (mode === "self" && l === 0) {
            const hold = await p.evaluate(() => {
              el("hold").click();
              return move(901);
            });
            assert.deepEqual(hold, data, "paused geometry changed");
            await p.screenshot({ path: "/tmp/proof/flash-" + width + ".png" });
            await p.evaluate(() => el("hold").click());
          }
          const after = await p.evaluate(
            (dt) => move(dt),
            timeline.seek(i + 1) - at,
          );
          assert.equal(after.length, 0);
          last = timeline.seek(i + 1);
        }
        await p.evaluate(() => {
          el("run").click();
          advance(300);
        });
        assert.deepEqual(errors, []);
      }
      await p.close();
    }
    console.log(
      checked +
        " GPU attention pulses matched source, bridge, masked and selected decoder heads over " +
        poses +
        " steps. Hold fixed their coordinates.",
    );
  } finally {
    await browser.close();
  }
})();
