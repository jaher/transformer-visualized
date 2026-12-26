// An anonymized device class can name both accelerated hardware and
// a software driver. Use one clipped mesh for these devices but keep
// full motion resolution until frame history justifies a reduction.
function type(name) {
  if (/SwiftShader|llvmpipe|softpipe/i.test(name)) return "software";
  if (/^(Apple GPU|Generic GPU|WebKit WebGL|WebGL)$/i.test(name))
    return "generic";
  return "hardware";
}
export function renderPolicy(gl) {
  const name = gl.getParameter(gl.RENDERER);
  if (name && name !== "WebKit WebGL") return type(name);
  const ext = gl.getExtension("WEBGL_debug_renderer_info");
  return ext ? type(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : "hardware";
}

// A private adapter name can mask a software driver. Even on a GPU,
// thousands of separately instanced indicator faces can exhaust the
// vertex budget. Look for persistent pressure in ordinary orbit/flight
// frames. A slow boot, a single texture upload and background-tab gaps
// must never switch a fast device.
export function motionPressure() {
  let previous = null,
    frames = 0,
    misses = 0,
    elapsed = 0,
    peak = 0,
    quickest = Infinity;
  const reset = () => {
    frames = misses = elapsed = peak = 0;
    quickest = Infinity;
  };
  return (now, moving) => {
    const gap = previous === null ? 0 : now - previous;
    previous = moving ? now : null;
    if (!moving || gap < 3 || gap > 240) {
      reset();
      return false;
    }
    peak = Math.max(peak, gap);
    quickest = Math.min(quickest, gap);
    elapsed += gap;
    frames++;
    if (gap > 23) misses++;
    if (frames < 12) return false;
    // A regular 30 Hz display may be presenting every frame on time.
    const pressure =
      elapsed / frames > 20.5 &&
      misses >= 4 &&
      (peak > 39 || peak - quickest > 6);
    reset();
    return pressure;
  };
}
