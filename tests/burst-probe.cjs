// Read live interleaved bursts independently of the DOM. The ordinary
// particle mesh uses separate buffers, and has no interleaved stride.
module.exports = function bursts() {
  const gl = WebGL2RenderingContext.prototype,
    draw = gl.drawArrays;
  gl.drawArrays = function (mode, start, count) {
    if (mode === this.POINTS) {
      const pg = this.getParameter(this.CURRENT_PROGRAM);
      const loc = this.getAttribLocation(pg, "path");
      if (
        loc !== -1 &&
        this.getVertexAttrib(loc, this.VERTEX_ATTRIB_ARRAY_STRIDE) === 13 * 4
      ) {
        const before = this.getParameter(this.ARRAY_BUFFER_BINDING);
        const values = new Float32Array(count * 13);
        this.bindBuffer(
          this.ARRAY_BUFFER,
          this.getVertexAttrib(loc, this.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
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
};
