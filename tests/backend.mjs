import assert from "node:assert/strict";
import { renderPolicy, motionPressure } from "../backend.mjs";
for (const [renderer, detail, expected, queries] of [
  ["llvmpipe, or similar", null, "software", 0],
  ["Mesa/X.org llvmpipe (LLVM 15)", null, "software", 0],
  ["softpipe", null, "software", 0],
  ["Apple M1", null, "hardware", 0],
  ["ANGLE · SwiftShader", null, "software", 0],
  ["WebKit WebGL", "ANGLE · SwiftShader", "software", 1],
  ["WebKit WebGL", "NVIDIA", "hardware", 1],
  ["WebKit WebGL", null, "hardware", 1],
  [null, null, "hardware", 1],
  ["WebKit WebGL", "Apple GPU", "generic", 1],
  ["Generic GPU", null, "generic", 0],
  ["WebKit WebGL", "WebKit WebGL", "generic", 1],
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
  assert.equal(renderPolicy(context), expected);
  assert.equal(calls, queries);
}
console.log(
  "Explicit, generic and private WebGL renderer descriptions chose the expected drawing path",
);

function schedule(inputs) {
  const trigger = motionPressure();
  let t = 0,
    switched = 0;
  for (const [frames, gap, moving] of inputs)
    for (let i = 0; i < frames; i++) {
      t += typeof gap === "function" ? gap(i) : gap;
      if (trigger(t, moving)) switched++;
    }
  return switched;
}
for (const frames of [
  [[180, 1000 / 60, true]],
  [[200, 1000 / 30, true]],
  [[120, 100, false]],
  [
    [5, 50, true],
    [1, 800, true],
    [8, 45, true],
  ],
  [
    [10, 56, true],
    [1, 14, false],
    [11, 61, true],
  ],
  [[144, (i) => (i % 32 === 0 ? 128 : 16), true]],
  [[80, (i) => (i % 5 === 0 ? 33.4 : 16.6), true]],
])
  assert.equal(schedule(frames), 0);
for (const gap of [
  41,
  55,
  142,
  310,
  (i) => (i % 3 === 0 ? 31 : 16),
  (i) => (i % 2 ? 16 : 37),
  (i) => (i % 5 ? 26 : 34),
])
  assert.equal(schedule([[13, gap, true]]), 1);
console.log(
  "Motion adaptation rejected idle, isolated, hidden and paced frames and detected sustained slow motion",
);
