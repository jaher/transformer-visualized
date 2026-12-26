import { encodeView, decodeView, choices } from "../view-link.mjs";
import { defaults } from "../decoder.mjs";
import assert from "node:assert/strict";
const state = {
  stage: 4,
  layer: 1,
  head: 2,
  key: 4,
  query: 3,
  component: 8,
  scope: "Last query",
  scale: "Linear",
  text: "a/# 雪 & ? = 👁️\nspaced + world",
  angle: [-0.1, 0.07, -11, 7, -3.7, 15],
  cfg: { ...defaults, source: "Second source / & # ?" },
};
for (const [k, opts] of Object.entries(choices))
  assert.equal(defaults[k], opts[0], k);
let links = 0;
for (const [key, options] of [
  ...Object.entries(choices),
  ["temperature", [0.25, 0.95, 1, 1.45, 2.5]],
]) {
  for (const v of options) {
    for (const withText of [false, true])
      for (const withAngle of [false, true]) {
        const cfg = { ...state.cfg, [key]: v };
        const fragment = encodeView({ ...state, cfg }, withText, withAngle);
        assert(fragment.startsWith("#flight/4/2?view=1"));
        const url = new URL("https://example.org/transformer-visualized/");
        url.hash = fragment;
        assert.equal(url.search, "");
        const read = decodeView(url.hash);
        assert.deepEqual(read.angle, withAngle ? state.angle : null);
        assert.equal(read.text, withText ? state.text : null);
        const { source, ...settings } = cfg;
        const { source: restored, ...copy } = read.cfg;
        assert.deepEqual(copy, settings);
        assert.equal(
          restored,
          withText && cfg.architecture !== "Decoder" ? source : undefined,
        );
        assert.equal(read.scale, "Linear");
        assert.equal(read.scope, "Last query");
        assert.equal(read.head, 2);
        assert.equal(read.query, -1);
        assert.equal(read.key, -1);
        assert.equal(read.component, 0);
        links++;
      }
  }
}
const crossing = decodeView(encodeView({ ...state, bridge: "cross" }));
assert.equal(crossing.key, 4);
assert.equal(crossing.query, 3);
const inputs = decodeView(encodeView({ ...state, stage: 1 }));
assert.equal(inputs.component, 8);
assert.equal(inputs.query, 3);
assert(
  encodeView({ ...state, record: "attention-gqa" }).startsWith(
    "#node/attention-gqa?",
  ),
);
assert(!encodeView({ ...state, record: "attention-gqa" }).includes("&h="));
assert.equal(decodeView("#flight/4/2"), null);
assert.equal(decodeView("#flight/4/2?view=2"), null);
assert.equal(decodeView("#flight/0?view=1&prompt=" + "x".repeat(18000)), null);
for (const value of [
  "1,2,3,0,0,0",
  ",0,0,0",
  "1",
  "1,2,3,4,5,6000000",
  "0,0,0,0,0,Infinity",
  "NaN,1,2,3,4,5",
  "1,1,0,0,,2",
  "0,0,0,0,.001,0",
]) {
  const read = decodeView(
    "#flight/4/2?view=1&h=1000&q=-1&c=NaN&attention=Missing&temperature=-1&pose=" +
      value,
  );
  assert.equal(read.angle, null);
  assert.equal(read.query, -1);
  assert.equal(read.head, -1);
  assert.equal(read.component, 0);
  assert.equal(read.cfg.attention, "MHA");
  assert.equal(read.cfg.temperature, 1);
}
console.log(
  links,
  "view links, privacy defaults, model choices, pose, text and malformed parameters passed",
);
let fixes = 0;
for (const architecture of ["Decoder", "Encoder–decoder"])
  for (const site of [0, 1, 2])
    for (let d = 0; d < 16; d++)
      for (let t = -1; t < 16; t++) {
        const saved = {
          ...state,
          stage: 3,
          cfg: { ...state.cfg, architecture },
          site,
          query: t,
          component: d,
        };
        const link = encodeView(saved);
        assert.match(link, /^#flight\/3\/[1-3]\?view=1/);
        const read = decodeView(link);
        assert.equal(read.query, t);
        assert.equal(read.component, d);
        assert.equal(
          read.site,
          architecture === "Decoder" && site === 2 ? 0 : site,
        );
        fixes++;
      }
assert.equal(decodeView("#flight/3/2?view=1&site=other").site, 0);
console.log(fixes, "normalization gate, channel and token links verified");
