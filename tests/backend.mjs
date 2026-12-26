import assert from "node:assert/strict";
import { cpuRenderer } from "../backend.mjs";
for (const [renderer, detail, expected, queries] of [
  ["llvmpipe, or similar", null, true, 0],
  ["Mesa/X.org llvmpipe (LLVM 15)", null, true, 0],
  ["softpipe", null, true, 0],
  ["Apple M1", null, false, 0],
  ["ANGLE · SwiftShader", null, true, 0],
  ["WebKit WebGL", "ANGLE · SwiftShader", true, 1],
  ["WebKit WebGL", "NVIDIA", false, 1],
  ["WebKit WebGL", null, false, 1],
  [null, null, false, 1],
]) {
  let calls = 0;
  const context = {
    RENDERER: 1,
    getParameter(p) {
      assert(p === 1 || p === 2);
      return p === 1 ? renderer : detail;
    },
    getExtension(e) {
      calls++;
      assert.equal(e, "WEBGL_debug_renderer_info");
      return detail ? { UNMASKED_RENDERER_WEBGL: 2 } : null;
    },
  };
  assert.equal(cpuRenderer(context), expected);
  assert.equal(calls, queries);
}
console.log(
  "Explicit, generic and private WebGL renderer descriptions chose the expected drawing path",
);
