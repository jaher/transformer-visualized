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
        if (window.readPose) {
          const uniform = (key) =>
            this.getUniform(program, this.getUniformLocation(program, key));
          window.pose = {
            plane: uniform("plane"),
            x: uniform("sweep"),
            y: uniform("height"),
            view: Array.from(uniform("modelViewMatrix")),
            projection: Array.from(uniform("projectionMatrix")),
          };
        }
      }
    }
    return draw.apply(this, arguments);
  };
}
module.exports = instrument;
