// A causal window includes the query itself. A sink retains K1 even
// after that column has left the window. It is never counted twice.
const modes = {
  Causal: { width: Infinity },
  "Window 4": { width: 4 },
  "Window 2": { width: 2 },
  "Window 8": { width: 8 },
  "Sink + 2": { width: 2, anchor: true },
  "Sink + 4": { width: 4, anchor: true },
};
export const masks = Object.keys(modes);
export function policy(name) {
  return Object.hasOwn(modes, name) ? modes[name] : modes.Causal;
}

export function visibleKey(mode, q, k) {
  return k <= q && (q - k < mode.width || (mode.anchor === true && k === 0));
}
export function sinkKey(mode, q, k) {
  return Boolean(mode.anchor && k === 0 && q >= mode.width);
}
export function maskSpeech(name) {
  const { width, anchor } = policy(name);
  if (!Number.isFinite(width)) return "future positions";
  const count = { 2: "two", 4: "four", 8: "eight" }[width];
  return (
    "future positions and keys outside the last " +
    count +
    " positions" +
    (anchor ? ", keeping K1 as a sink" : "")
  );
}
