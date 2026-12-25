const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const instrument = require("./packet-probe.cjs");
const base = process.argv[2] || "http://localhost:8080/";
const fs = require("node:fs");
fs.mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const { decode } = await import("../decoder.mjs");
  const { playback } = await import("../trace.mjs");
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const errors = [];
    for (const [width, height] of [
      [1360, 850],
      [344, 790],
      [812, 375],
      [320, 568],
    ]) {
      const dual = width === 344;
      const p = await b.newPage({
        viewport: { width, height },
        deviceScaleFactor: 1,
        hasTouch: width < 1000,
      });
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 250));
      });
      await p.addInitScript(instrument);
      // Use a controllable speech service for timing, without sending text
      // to an external synthesizer or requiring an installed voice.
      if (width === 320)
        await p.addInitScript(() => {
          window.speechCalls = [];
          Object.defineProperty(window, "SpeechSynthesisUtterance", {
            value: class {
              constructor(text) {
                this.text = text;
              }
            },
          });
          Object.defineProperty(window, "speechSynthesis", {
            value: {
              speaking: false,
              paused: false,
              cancel() {
                this.speaking = false;
              },
              speak(msg) {
                this.speaking = true;
                speechCalls.push(msg.text);
              },
              pause() {
                this.paused = true;
                speechCalls.push("paused");
              },
              resume() {
                this.paused = false;
                speechCalls.push("resumed");
              },
            },
          });
        });
      await p.goto(base + (dual ? "#flight/dual" : ""));
      await p.waitForFunction(
        () => {
          if (document.querySelector("#boot").hidden) return true;
          advance(68);
          return false;
        },
        null,
        { polling: 70, timeout: 15000 },
      );
      const text = await p.inputValue("#prompt");
      const model = decode(
        text,
        dual ? { architecture: "Encoder–decoder" } : {},
      );
      const trace = playback(model, 8000);
      const sizes = dual ? [2, 8, 8, 9] : [];
      sizes.push(1, 1);
      for (let l = 0; l < 3; l++)
        sizes.push(1, 1, 2, 1, ...(dual ? [3] : []), 3);
      sizes.push(3);
      const click = (id) =>
        p.evaluate((id) => document.getElementById(id).click(), id);
      await click("tour");
      let step = 0,
        channels = 0;
      for (const [i, count] of sizes.entries()) {
        if ((width === 812 && i === 7) || (width === 320 && i === 7)) break;
        const meta = await p.evaluate(() => {
          advance(0);
          const e = (id) => document.getElementById(id);
          const bounds = e("narrator").getBoundingClientRect();
          return {
            text: e("counter").textContent,
            caption: e("story").textContent,
            overflow: e("narrator").scrollWidth > e("narrator").clientWidth + 1,
            targets: ["route", "back", "pause", "next"].every((id) => {
              const r = e(id).getBoundingClientRect();
              return (
                document.elementFromPoint(
                  r.left + r.width / 2,
                  r.top + r.height / 2,
                )?.id === id
              );
            }),
            inBounds:
              bounds.x >= 0 &&
              bounds.y >= 0 &&
              bounds.right <= innerWidth &&
              bounds.bottom <= innerHeight,
          };
        });
        assert(meta.text.startsWith(i + 1 + " / " + sizes.length), meta.text);
        assert(
          meta.inBounds && !meta.overflow && meta.targets,
          JSON.stringify({ width, i, meta }),
        );
        const duration = Math.max(6800, meta.caption.split(" ").length * 375);
        const slice = duration / count;
        for (let j = 0; j < count; j++) {
          const sample = await p.evaluate(
            (ms) => {
              advance(ms);
              return {
                title: document.querySelector("#operation").title,
                row: window.buffer,
                channels:
                  document.querySelector("#traceValues").childElementCount,
              };
            },
            j ? slice : slice * 0.5,
          );
          const expected = trace.steps[step++];
          assert.equal(sample.title, expected.label);
          assert.equal(sample.channels, expected.values.length ? 16 : 19);
          if (expected.values.length) {
            assert.deepEqual(
              sample.row,
              expected.values.map((row) => row.map(Math.fround)),
            );
            channels += sample.row.length * 16;
          } else assert.equal(sample.row, null);
        }
        if (i === (dual ? 8 : 4)) {
          const before = await p.evaluate(() => {
            const track = () =>
              document.querySelector("#stopProgress").style.transform;
            document.querySelector("#pause").click();
            const a = track();
            advance(12400);
            // Let camera motion settle on the full-resolution buffer at the
            // same paused operation. Include the preview blend interval.
            advance(240);
            advance(480);
            const b = track();
            document.querySelector("#pause").click();
            advance(0);
            return [a, b, track()];
          });
          assert.equal(new Set(before).size, 1);
          await p.screenshot({ path: "/tmp/proof/story-" + width + ".png" });
          await p.evaluate(() => advance(0.5));
          assert.equal(await p.locator("#counter").innerText(), meta.text);
        }
        if (i === sizes.length - 1) {
          await p.evaluate((ms) => advance(ms + 1), slice * 0.5);
          assert(await p.locator("#narrator").isHidden());
          assert.match(await p.textContent("#phase"), /Sampled/);
        } else await click("next");
      }
      if (dual || width === 1360) assert.equal(step, trace.steps.length);
      console.log(
        width,
        step,
        "tour operations in order and",
        channels,
        "GPU channels matched. Pause, resume and control bounds passed.",
      );
      if (width === 320) {
        const report = await p.evaluate(() => {
          const tap = (id) => document.getElementById(id).click();
          tap("voice");
          const start = document.querySelector("#counter").textContent;
          advance(1000);
          tap("tourActivity");
          advance(16500);
          tap("resumeSignal");
          advance(14000);
          const listening = document.querySelector("#counter").textContent;
          speechSynthesis.speaking = false;
          advance(2);
          const after = document.querySelector("#counter").textContent;
          tap("tour");
          return { start, listening, after, speechCalls };
        });
        assert.equal(report.start, report.listening);
        assert.notEqual(report.start, report.after);
        assert.equal(report.speechCalls.length, 4);
        assert.deepEqual(report.speechCalls.slice(1, 3), ["paused", "resumed"]);
        console.log(
          "Simulated speech held a long caption and resumed after tensor inspection.",
        );
      }
      await p.close();
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
