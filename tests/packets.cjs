const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  fs = require("node:fs");
fs.mkdirSync("/tmp/proof", { recursive: true });
const base = process.argv[2] || "http://localhost:8080/";
// Read back the four per-instance attribute buffers at the draw call,
// independently of the numbers put into the HTML controls.
function instrument() {
  let now = 1000,
    pending = [];
  window.requestAnimationFrame = (cb) => pending.push(cb);
  Object.defineProperty(performance, "now", { value: () => now });
  window.advance = (delta) => {
    now += delta;
    window.buffer = null;
    const list = pending;
    pending = [];
    for (const cb of list) cb(now);
  };
  const gl = WebGL2RenderingContext.prototype;
  const draw = gl.drawArraysInstanced;
  gl.drawArraysInstanced = function (mode, start, count, n) {
    if (mode === this.TRIANGLES && count === 324 && n && n <= 16) {
      const program = this.getParameter(this.CURRENT_PROGRAM);
      const locations = ["first", "second", "third", "fourth"].map((k) =>
        this.getAttribLocation(program, k),
      );
      if (locations.every((x) => x !== -1)) {
        const before = this.getParameter(this.ARRAY_BUFFER_BINDING);
        const values = Array.from({ length: n }, () => []);
        for (const loc of locations) {
          const f = new Float32Array(n * 4);
          this.bindBuffer(
            this.ARRAY_BUFFER,
            this.getVertexAttrib(loc, this.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
          );
          this.getBufferSubData(this.ARRAY_BUFFER, 0, f);
          for (let j = 0; j < n; j++)
            values[j].push(...f.subarray(4 * j, 4 * j + 4));
        }
        this.bindBuffer(this.ARRAY_BUFFER, before);
        window.buffer = values;
      }
    }
    return draw.apply(this, arguments);
  };
}
function compare(row, expected, tolerance = 1e-10) {
  assert.equal(row.length, expected.length);
  row.forEach((x, j) =>
    assert(Math.abs(x - expected[j]) < tolerance, x + " vs " + expected[j]),
  );
}
(async () => {
  const { decode } = await import("../decoder.mjs");
  const { playback } = await import("../trace.mjs");
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    for (const small of [false, true]) {
      const width = small ? 344 : 1360,
        height = small ? 790 : 850;
      const p = await browser.newPage({
        viewport: { width, height },
        hasTouch: small,
        deviceScaleFactor: 1,
      });
      const errors = [];
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 360));
      });
      p.on("pageerror", (e) => errors.push(e.message));
      await p.addInitScript(instrument);
      await p.goto(base);
      await p.waitForFunction(
        () => {
          if (document.getElementById("boot")?.hidden) return true;
          advance(65);
          return false;
        },
        null,
        { polling: 75 },
      );
      const click = (id) =>
        p.evaluate((id) => document.getElementById(id).click(), id);
      const shot = (label) =>
        p.screenshot({ path: "/tmp/proof/" + label + "-" + width + ".png" });
      await p.evaluate(() => {
        document.getElementById("ride").click();
        advance(2440);
        advance(230);
      });
      const [x, y] = await p.evaluate(() => {
        const canvas = document.getElementById("world"),
          tip = document.getElementById("tip");
        for (let y = innerHeight * 0.47; y < innerHeight * 0.74; y += 9)
          for (let x = innerWidth * 0.5; x < innerWidth * 0.91; x += 9) {
            canvas.dispatchEvent(
              new PointerEvent("pointermove", { clientX: x, clientY: y }),
            );
            if (!tip.hidden && tip.textContent.endsWith("Freeze"))
              return [Math.round(x + 4), Math.round(y + 4)];
          }
        return [-1, -1];
      });
      await shot("moving");
      assert(x > 0, JSON.stringify(errors));
      if (small) await p.touchscreen.tap(x, y);
      else await p.mouse.click(x, y);
      await p.evaluate(() => {
        advance(50);
        advance(650);
        advance(260);
      });
      assert.equal(await p.getAttribute("#ride", "aria-pressed"), "true");
      assert.equal(await p.locator("#signal").count(), 1);
      const shotBytes = await shot("signal");
      if (!small) {
        // Check the composited frame, including CSS above the WebGL
        // surface. An opaque sticky bar once punched out its mirror image.
        const blank = await p.evaluate(async (png) => {
          const image = new Image();
          image.src = "data:image/png;base64," + png;
          await image.decode();
          const ctx = document.createElement("canvas").getContext("2d");
          const r = document
            .querySelector("aside .row")
            .getBoundingClientRect();
          ctx.drawImage(
            image,
            r.left + 20,
            innerHeight - r.bottom + 10,
            r.width - 40,
            r.height - 20,
            0,
            0,
            80,
            12,
          );
          const data = ctx.getImageData(0, 0, 80, 12).data;
          return Math.max(...data.filter((x, i) => i % 4 !== 3)) < 25;
        }, shotBytes.toString("base64"));
        assert(!blank, "empty rectangle under live panel");
      }
      await click("resumeSignal");
      await p.evaluate(() => advance(100));
      assert(await p.isHidden("aside"));
      assert.equal(await p.getAttribute("#ride", "aria-pressed"), "true");
      await click("run");
      const freeze = await p.evaluate(() => {
        const run = document.querySelector("#run"),
          thumb = document.querySelector("#scrub");
        run.click();
        advance(1000);
        advance(48);
        // 48 ms is smaller than the interval between moving-thumb updates.
        document.querySelector("#hold").click();
        const atClick = thumb.valueAsNumber;
        advance(120);
        const next = thumb.valueAsNumber;
        run.click();
        return [atClick, next];
      });
      assert.deepEqual(freeze, [131, 131]);
      if (small) {
        await p.evaluate(() => {
          location.hash = "flight/dual";
        });
        await p.waitForFunction(
          () => !document.getElementById("sourceNav").hidden,
          null,
          { polling: 50 },
        );
      }
      await p.evaluate(() => {
        advance(2000);
        document.querySelector("#run").click();
        advance(12);
        document.querySelector("#readout").click();
        advance(12);
      });
      const m = decode(
        await p.inputValue("#prompt"),
        small ? { architecture: "Encoder–decoder" } : {},
      );
      const { steps } = playback(m, 8000);
      let count = 0;
      for (const [i, step] of steps.entries()) {
        const state = await p.evaluate((i) => {
          const $ = (id) => document.getElementById(id);
          if (i) $("nextStep").click();
          advance(17);
          const cells = [...$("flowCells").children];
          cells.at(-1).click();
          return {
            name: $("stepName").textContent,
            token: +$("packetLane").value,
            heading: $("phase").textContent,
            values: cells.map((b) => Number(b.dataset.value)),
            gpu: window.buffer,
            precise: $("datum").textContent,
            fits:
              document.documentElement.scrollWidth <= innerWidth &&
              $("content").scrollWidth <= $("content").clientWidth + 1,
          };
        }, i);
        assert(state.fits, state.name);
        assert.equal(
          state.name,
          i + 1 + " / " + steps.length + " · " + step.label,
        );
        assert.equal(state.heading, step.label);
        const vector = step.values.length
          ? step.values[state.token - step.focus]
          : step.label === "Logits"
            ? m.logits
            : m.probabilities;
        compare(state.values, vector);
        assert(state.precise.endsWith(" = " + state.values.at(-1)));
        if (step.values.length) {
          assert.equal(
            state.gpu?.length,
            step.values.length,
            state.name + JSON.stringify(errors),
          );
          state.gpu.forEach((row, j) => compare(row, step.values[j], 1e-6));
          count += state.gpu.length * 16;
        } else assert.equal(state.gpu, null);
      }
      await p.keyboard.press("[");
      await p.evaluate(() => advance(14));
      assert((await p.textContent("#stepName")).endsWith("Logits"));
      await click("resumeSignal");
      await p.evaluate(() => advance(1100));
      assert((await p.textContent("#phase")).includes("Sampled"));
      assert.deepEqual(errors, []);
      console.log(
        width,
        steps.length,
        "live operations and",
        count,
        "individual GPU channels matched",
      );
      await p.close();
    }
  } finally {
    await browser.close();
  }
})();
