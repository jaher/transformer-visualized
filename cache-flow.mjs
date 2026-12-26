// The model has already run when playback begins. These are presentation
// times for projecting the non-cached rows in token order, not wall-clock
// estimates for matrix multiplication.
export const projectionOffset = 0.79;
export function recordsAt(frame, layer) {
  const { step, phase } = frame;
  const { tokens, skip, source, section } = step;
  if (source) return 0;
  if (section === "KV cache" && layer === step.layer)
    return skip + (tokens.length - skip) * Math.max(0, Math.min(1, phase));
  return step.x >= -9.6 + layer * 7 + projectionOffset ? tokens.length : skip;
}
export function bankLayout(store) {
  const slots = store.pageSize * store.pages.length;
  return {
    slots,
    depth: { 32: 0.54, 8: 0.31, 4: 0.16 }[store.bits],
    pitch: 1.13 / Math.max(6, slots),
  };
}
export function bankStatus(frame, model) {
  const store = model.layers[frame.step.layer].store;
  const used = Math.floor(recordsAt(frame, frame.step.layer));
  return (
    used +
    "/" +
    model.tokens.length +
    " KV · " +
    model.reuse +
    " reused tokens · " +
    used * store.stride +
    "/" +
    store.bytes +
    " B"
  );
}
