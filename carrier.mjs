import { MathUtils } from "three";
// The raised source path clears the input, feed-forward towers and the
// top of the memory bank. Use this exact height for both drawing and picking.
export function carrierHeight(x, source) {
  if (!source)
    return 0.076 + 1.058 * (1 - MathUtils.smoothstep(x, -10.93, -9.57));
  return (
    4.027 +
    1.249 * MathUtils.smoothstep(x, -12.5, -8) +
    2.33 * MathUtils.smoothstep(x, 7.5, 9.15)
  );
}
