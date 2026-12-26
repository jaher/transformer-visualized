const { chromium } = require("playwright");
const assert = require("node:assert/strict");
// Collect the vertex and fragment pair that the browser actually linked.
// The analytic fixture below exercises that exact pair on a known line.
function watchRibbons() {
  const ctx = WebGL2RenderingContext.prototype;
  const link = ctx.linkProgram,
    draw = ctx.drawElements,
    programs = new WeakSet();
  window.passes = [];
  ctx.linkProgram = function (p) {
    link.call(this, p);
    if (
      !this.getProgramParameter(p, this.LINK_STATUS) ||
      !this.getUniformLocation(p, "viewportHeight")
    )
      return;
    programs.add(p);
    window.ribbonsSource = this.getAttachedShaders(p).map((shader) => [
      this.getShaderParameter(shader, this.SHADER_TYPE),
      this.getShaderSource(shader),
    ]);
  };
  ctx.drawElements = function (...args) {
    const p = this.getParameter(this.CURRENT_PROGRAM);
    if (programs.has(p)) {
      const h = this.getUniform(
        p,
        this.getUniformLocation(p, "viewportHeight"),
      );
      const correct =
        this.isEnabled(this.BLEND) &&
        this.getParameter(this.BLEND_SRC_RGB) === this.ONE &&
        this.getParameter(this.BLEND_DST_RGB) === this.ONE_MINUS_SRC_ALPHA;
      window.passes.push([this.getParameter(this.VIEWPORT)[3], h, correct]);
    }
    return draw.apply(this, args);
  };
}
function measure() {
  const n = 144,
    scale = 1 / Math.tan(Math.PI / 9),
    zoom = 0.5 * n * scale;
  const c = document.createElement("canvas");
  c.width = c.height = n;
  const gl = c.getContext("webgl2", { alpha: false, antialias: false });
  const program = gl.createProgram();
  for (const [kind, text] of window.ribbonsSource) {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, text);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const loc = (name) => gl.getUniformLocation(program, name);
  const attr = (name) => gl.getAttribLocation(program, name);
  // Forty degree square camera, with the reference at z = -1.
  const projection = new Float32Array(16);
  projection[0] = projection[5] = scale;
  projection[10] = projection[11] = -1;
  projection[14] = -0.1;
  gl.uniformMatrix4fv(loc("projectionMatrix"), false, projection);
  gl.uniformMatrix4fv(
    loc("modelViewMatrix"),
    false,
    new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
  );
  gl.uniform1f(loc("viewportHeight"), n);
  gl.uniform1f(loc("rowScope"), -1);
  gl.uniform3f(loc("selection"), -1, -1, -1);
  const rgb = [0.22, 0.38, 0.54];
  const level = Math.hypot(...rgb);
  gl.vertexAttrib3f(attr("hue"), ...rgb);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const data = new Float32Array(28);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  for (const [name, size, start] of [
    ["position", 3, 0],
    ["edge", 4, 3],
  ]) {
    const i = attr(name);
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, size, gl.FLOAT, false, 28, 4 * start);
  }
  const samples = 16,
    pixels = new Uint8Array(n * n * 4);
  let max = 0,
    squared = 0,
    missing = 0,
    count = 0,
    lines = 0;
  const angles = [0, 0.073, 0.245, 0.515, Math.PI / 4, 1.24, Math.PI * 0.5];
  for (const radius of [0.16, 0.25, 0.34, 0.48, 0.66, 1, 1.5, 2.2, 3.8])
    for (const theta of angles)
      for (const offset of [0, 0.2, 0.5]) {
        const u = Math.cos(theta),
          v = Math.sin(theta);
        gl.vertexAttrib3f(attr("axis"), u, v, 0);
        for (let i = 0; i < 4; i++) {
          const t = i < 2 ? -88 : 88;
          data.set(
            [
              (u * t - v * offset) / zoom,
              (v * t + u * offset) / zoom,
              -1,
              ((i % 2 ? 2 : -2) * radius) / zoom,
              3,
              1,
              0,
            ],
            7 * i,
          );
        }
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.STREAM_DRAW);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        gl.readPixels(0, 0, n, n, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
        lines++;
        // Integrate independent subpixel samples in the green channel. Leave
        // the end caps out of the comparison to isolate edge coverage.
        for (let j = 0; j < n; j++)
          for (let i = 0; i < n; i++) {
            const dx = i + 0.5 - n * 0.5,
              dy = j + 0.5 - n * 0.5;
            const center = -dx * v + dy * u - offset;
            if (Math.abs(center) > radius + 1 || Math.abs(dx * u + dy * v) > 64)
              continue;
            let sum = 0;
            for (let y = 0; y < samples; y++)
              for (let x = 0; x < samples; x++) {
                const d =
                  Math.abs(
                    center +
                      ((y + 0.5) / samples - 0.5) * u -
                      ((x + 0.5) / samples - 0.5) * v,
                  ) / radius;
                if (d > 1) continue;
                const core = 1 - d;
                sum +=
                  rgb[1] * (0.55 + 0.86 * core) + 0.128 * core * core * level;
              }
            const expected = (255 * sum) / (samples * samples),
              actual = pixels[(j * n + i) * 4 + 1];
            const error = Math.abs(expected - actual);
            max = Math.max(max, error);
            count++;
            squared += error * error;
            if (!actual && expected > 5) missing++;
          }
      }
  return {
    lines,
    count,
    max,
    missing,
    rms: Math.sqrt(squared / count),
    error: gl.getError(),
  };
}
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1360, height: 850 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 220));
    });
    await page.addInitScript(watchRibbons);
    await page.goto(
      (process.argv[2] || "http://localhost:8080/") +
        "#flight/4/2?view=1&mask=Sink+%2B+2&h=2",
    );
    await page.waitForSelector("#boot", { state: "hidden" });
    await page.waitForSelector("#headbar");
    await page.waitForFunction(() => window.passes.some(([h]) => h >= 850));
    const wide = await page.evaluate(() => window.passes.splice(0));
    await page.setViewportSize({ width: 344, height: 790 });
    await page.waitForFunction(() => window.passes.some(([h]) => h >= 790));
    const probes = [...wide, ...(await page.evaluate(() => window.passes))];
    assert(
      probes.every(([actual, h, mixed]) => actual === h && mixed),
      JSON.stringify(probes),
    );
    const stats = await page.evaluate(measure);
    console.log(probes, stats);
    assert.equal(stats.error, 0);
    assert.equal(stats.lines, 189);
    assert(stats.count > 100000);
    assert.equal(stats.missing, 0);
    assert(stats.rms < 2 && stats.max < 12, JSON.stringify(stats));
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})();
