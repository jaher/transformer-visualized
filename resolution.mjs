// Cap render surfaces by pixels and by the driver's texture limit. Camera
// projection, typography and picking always use the CSS viewport.
export function density(width, height, dpr, mode, software, sizeLimit) {
  const requested = Math.min(1.65, dpr) * (mode === "Performance" ? 0.8 : 1);
  const area = Math.max(1, width * height);
  const budget =
    mode === "Cinematic"
      ? 8294400
      : mode === "Performance"
        ? 1100000
        : software
          ? 1610000
          : 2700000;
  // Static views can supersample the scene by up to 1.55.
  const safeEdge = Math.floor(sizeLimit / 1.55) / Math.max(1, width, height);
  return Math.min(requested, Math.sqrt(budget / area), safeEdge);
}

// Resolution decisions use windows of consecutive moving frames. An
// isolated shader compilation or a background tab cannot trigger a drop.
// Quality rises between interactions only, after sustained headroom.
export function motionQuality() {
  let samples = 0,
    misses = 0,
    consecutive = 0,
    comfortable = 0,
    requested = 1,
    quality = 1;
  function clear() {
    samples = misses = consecutive = 0;
  }
  function reset(value) {
    clear();
    comfortable = 0;
    quality = requested = value;
    return quality;
  }
  function observe(gap, active, software, betweenMoves = false) {
    if (!active && betweenMoves && gap >= 3 && gap <= 500) {
      // Reused frames provide no evidence of the cost of a camera move.
      // Leave sustained headroom and the missed-frame tally untouched.
      return quality;
    }
    if (!active || gap < 3 || gap > 500) {
      if (comfortable >= 105) {
        quality = Math.min(requested, quality + (software ? 0.045 : 0.095));
        comfortable = 0;
      }
      clear();
      return quality;
    }
    samples++;
    // A slow software adapter can take longer than 100 ms to draw
    // every frame. Count sustained misses without waiting 21 frames.
    consecutive = software && gap >= 48 ? consecutive + 1 : 0;
    if (gap > 22) {
      misses += gap > 40 ? 2 : 1;
      comfortable = Math.max(0, comfortable - 20);
    } else comfortable++;
    if (samples >= 21 || consecutive >= 6) {
      if (misses >= 4) {
        const floor = software ? 0.435 : 0.57;
        quality = Math.max(floor, quality * (misses >= 9 ? 0.82 : 0.9));
        comfortable = 0;
      }
      clear();
    }
    return quality;
  }
  return { observe, reset };
}
