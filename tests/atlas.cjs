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
