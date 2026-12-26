// Check the canvas at composition and the UVs bound by the WebGL draw.
// All readbacks and the simulated color glyph are test instrumentation.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await browser.newPage({
      reducedMotion: "reduce",
      viewport: { width: 1360, height: 850 },
      deviceScaleFactor: 1,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 240));
    });
    await p.addInitScript(() => {
      const report = (window.inkStudy = {
        channels: [0, 0, 0],
        colored: 0,
        pixels: 0,
        marks: 0,
        quads: 0,
        problems: [],
      });
      const error = (what, ...data) => {
        if (report.problems.length < 8) report.problems.push([what, ...data]);
      };
      const pen = CanvasRenderingContext2D.prototype,
        draw = pen.drawImage,
        fill = pen.fillText;
      pen.fillText = function (text, x, y, ...rest) {
        const result = fill.call(this, text, x, y, ...rest);
        // Simulate a color fallback glyph on systems without an emoji font.
        if (String(text).includes("🛰") && this.fillStyle === "#ffffff") {
          this.save();
          this.fillStyle = "#ed6824";
          this.fillRect(x - 2, y - 2, 4, 4);
          this.restore();
          report.colored++;
        }
        return result;
      };
      pen.drawImage = function (...args) {
        const [mask, s, t, w, h, x, y] = args;
        if (
          this.globalCompositeOperation !== "lighter" ||
          args.length !== 9 ||
          this.canvas.width !== 1024 ||
          !(mask instanceof HTMLCanvasElement)
        )
          return draw.apply(this, args);
        const source = mask.getContext("2d");
        const channel = ["#ff0000", "#00ff00", "#0000ff"].indexOf(
          source.fillStyle,
        );
        if (channel < 0) return draw.apply(this, args);
        const before = this.getImageData(x, y, w, h).data;
        const ink = source.getImageData(s, t, w, h).data;
        const result = draw.apply(this, args);
        const after = this.getImageData(x, y, w, h).data;
        for (let i = 0; i < ink.length; i += 4) {
          if (before[i + channel] !== 0)
            error("nonempty tile", x, y, channel, i);
          if (ink[i + 3] > 0) report.marks++;
          for (let k = 0; k < 3; k++) {
            if (k === channel) {
              if (Math.abs(after[i + k] - ink[i + 3]) > 1)
                error("coverage", x, y, k, i, after[i + k], ink[i + 3]);
            } else if (after[i + k] !== before[i + k])
              error("bleed", x, y, k, i);
          }
        }
        report.channels[channel]++;
        report.pixels += w * h;
        return result;
      };
      const gl = WebGL2RenderingContext.prototype,
        arrays = gl.drawArrays,
        seen = new WeakSet();
      const extents = new WeakMap(),
        storage = gl.texStorage2D;
      gl.texStorage2D = function (target, mips, format, width, height) {
        if (target === this.TEXTURE_2D)
          extents.set(
            this.getParameter(this.TEXTURE_BINDING_2D),
            width / height,
          );
        return storage.apply(this, arguments);
      };
      gl.drawArrays = function (mode, start, count) {
        if (mode !== this.TRIANGLES) return arrays.apply(this, arguments);
        const pg = this.getParameter(this.CURRENT_PROGRAM);
        const tile = this.getAttribLocation(pg, "tile"),
          ink = this.getAttribLocation(pg, "ink");
        if (tile < 0 || ink < 0) return arrays.apply(this, arguments);
        const buffer = (loc) =>
          this.getVertexAttrib(loc, this.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING);
        const id = buffer(tile);
        if (!seen.has(id)) {
          seen.add(id);
          const before = this.getParameter(this.ARRAY_BUFFER_BINDING);
          const data = (loc, size) => {
            const values = new Float32Array(count * size);
            this.bindBuffer(this.ARRAY_BUFFER, buffer(loc));
            this.getBufferSubData(this.ARRAY_BUFFER, start * size * 4, values);
            return values;
          };
          const current = this.getParameter(this.ACTIVE_TEXTURE);
          const unit = this.getUniform(
            pg,
            this.getUniformLocation(pg, "letters"),
          );
          this.activeTexture(this.TEXTURE0 + unit);
          const aspect = extents.get(
            this.getParameter(this.TEXTURE_BINDING_2D),
          );
          this.activeTexture(current);
          if (!aspect) error("unknown texture", unit);
          const points = data(this.getAttribLocation(pg, "position"), 3);
          const uv = data(this.getAttribLocation(pg, "uv"), 2);
          const masks = data(tile, 4);
          this.bindBuffer(this.ARRAY_BUFFER, before);
          const dist = (i, j) =>
            Math.hypot(
              ...[0, 1, 2].map((k) => points[3 * i + k] - points[3 * j + k]),
            );
          for (let i = 0; i < count; i += 6) {
            const w = dist(i, i + 1),
              h = dist(i, i + 5);
            const ratio =
              (((uv[i * 2 + 2] - uv[i * 2]) /
                (uv[i * 2 + 11] - uv[i * 2 + 1])) *
                h) /
              w;
            if (Math.abs(ratio * aspect - 1) > 0.001)
              error("stretch", i, ratio, w, h);
            for (let j = i; j < i + 6; j++) {
              const [r, g, b, pad] = masks.subarray(4 * j, 4 * j + 4);
              if (r + g + b !== 1 || pad < 5 || Math.max(r, g, b) !== 1)
                error("mask", r, g, b, pad);
              for (let k = 0; k < 4; k++)
                if (masks[i * 4 + k] !== masks[j * 4 + k])
                  error("interpolated mask", i, j, k);
            }
            report.quads++;
          }
        }
        return arrays.apply(this, arguments);
      };
    });
    const words =
      "The future of intelligence is a multilingual 世界 мир 🛰 readout ß mañana الطويل schön 01234567890123";
    await p.goto(
      (process.argv[2] || "http://localhost:8080/") +
        "#flight/2/dial?view=1&q=7&prompt=" +
        encodeURIComponent(words),
    );
    await p.waitForSelector("#boot", { state: "hidden" });
    for (const hash of [
      "1",
      "2",
      "3/2",
      "4/3",
      "5/2",
      "6/3",
      "7/3",
      "8/logits",
      "encoder/1",
      "cross/2",
    ]) {
      await p.evaluate(async (h) => {
        location.hash = "#flight/" + h;
        await new Promise((r) => setTimeout(r, 50));
        await new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        );
      }, hash);
    }
    // Texture coverage alone cannot detect over-aggressive distance fading.
    // Project each tray and read its final pixels on a normal overview.
    const { PerspectiveCamera, Vector3 } = require("three");
    const { overview } = await import("../overview.mjs");
    const { portZ } = await import("../inlet.mjs");
    for (const [width, height] of [
      [1360, 850],
      [344, 790],
    ]) {
      await p.setViewportSize({ width, height });
      await p.evaluate(async () => {
        history.replaceState(
          null,
          "",
          "#flight/0?view=1&prompt=The+future+of+intelligence+is",
        );
        window.onhashchange();
        for (let i = 0; i < 6; i++) await new Promise(requestAnimationFrame);
      });
      const cam = new PerspectiveCamera(42, width / height, 0.09, 180);
      const { target, offset } = overview(width, height);
      cam.position.fromArray(target).add(new Vector3(...offset));
      cam.lookAt(...target);
      cam.updateMatrixWorld();
      const trays = Array.from({ length: 5 }, (_, i) => {
        const p = new Vector3(-13, 0.726, portZ(i, 5)).project(cam);
        return [
          Math.round(width * (1 + p.x) * 0.5),
          Math.round(height * (1 - p.y) * 0.5),
        ];
      });
      const marks = await p.evaluate(
        async ({ image, trays }) => {
          const bmp = new Image();
          bmp.src = "data:image/png;base64," + image;
          await bmp.decode();
          const canvas = document.createElement("canvas");
          canvas.width = innerWidth;
          canvas.height = innerHeight;
          const ctx = canvas.getContext("2d", { willReadFrequently: true });
          ctx.drawImage(bmp, 0, 0);
          return trays.map(([x, y]) => {
            const { data } = ctx.getImageData(x - 6, y - 5, 13, 11);
            let n = 0;
            for (let j = 0; j < data.length; j += 4)
              if (
                data[j + 1] > 184 &&
                data[j + 2] > 135 &&
                data[j + 1] > 1.5 * data[j]
              )
                n++;
            return n;
          });
        },
        { image: (await p.screenshot()).toString("base64"), trays },
      );
      const total = marks.reduce((a, v) => a + v);
      assert(
        Math.min(...marks) >= 6 && total > (width === 344 ? 62 : 110),
        "Dim input plates at " + width + " px: " + marks,
      );
      console.log(width, "visible prompt strokes", marks);
      // End-on, sixteen overlapping input lights previously clipped most
      // of this patch to white. Require a lit center without saturation.
      await p.evaluate(async (words) => {
        const params = new URLSearchParams({
          view: 1,
          prompt: words,
          pose: "-13,0.4,0,0.044,1.2,14.3",
        });
        history.replaceState(null, "", "#flight/0?" + params);
        window.onhashchange();
        for (let i = 0; i < 5; i++) await new Promise(requestAnimationFrame);
      }, "This is a full length input with exactly sixteen token cases made for examining narrow positions");
      const patch = await p.screenshot({
        clip: { x: width / 2 - 50, y: height / 2 - 82, width: 100, height: 60 },
      });
      const light = await p.evaluate(async (png) => {
        const image = new Image();
        image.src = "data:image/png;base64," + png;
        await image.decode();
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        ctx.drawImage(image, 0, 0);
        const { data } = ctx.getImageData(0, 0, 100, 60);
        let sum = 0,
          peak = 0;
        for (let i = 1; i < data.length; i += 4) {
          sum += data[i];
          if (data[i] > 230) peak++;
        }
        return { mean: sum / 6000, peak };
      }, patch.toString("base64"));
      assert(
        light.mean > 42 && light.mean < 150 && light.peak < 400,
        JSON.stringify(light),
      );
      console.log(width, "end-on input light", light);
    }
    const a = await p.evaluate(() => inkStudy);
    assert.deepEqual(errors, []);
    assert.deepEqual(a.problems, []);
    assert(
      a.colored > 0 &&
        a.channels.every((k) => k >= 25) &&
        a.quads >= 110 &&
        a.marks > 10000,
      JSON.stringify(a),
    );
    console.log(
      a.channels.reduce((s, x) => s + x),
      "masks,",
      a.pixels,
      "pixels,",
      a.quads,
      "bound quads,",
      a.colored,
      "color-glyph tests, no bleed or stretch",
    );
  } finally {
    await browser.close();
  }
})();
