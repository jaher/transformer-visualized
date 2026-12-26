// Firefox names the adapter through the standard query. Other browsers
// may report a generic renderer and expose more detail through an optional
// extension. Without either signal, keep the instanced hardware path.
const software = /SwiftShader|llvmpipe|softpipe/i;
export function cpuRenderer(gl) {
  const name = gl.getParameter(gl.RENDERER);
  if (software.test(name)) return true;
  if (name && name !== "WebKit WebGL") return false;
  const ext = gl.getExtension("WEBGL_debug_renderer_info");
  return !!ext && software.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL));
}
