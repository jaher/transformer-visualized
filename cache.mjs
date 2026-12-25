// Token-major KV records. INT4 packs two signed nibbles per byte.
// Each quantized record starts with a little-endian float32 scale.
export function allocate(count, width, cfg, previous) {
  const bits = { FP32: 32, INT8: 8, INT4: 4 }[cfg.precision];
  const stride = (bits * width) / 8 + (bits === 32 ? 0 : 4);
  const pageSize = cfg.layout === "Paged" ? 4 : count;
  const pages = Array.from(
    { length: Math.ceil(count / pageSize) },
    (_, index) => {
      const old = previous?.pages[index];
      if (
        old &&
        pageSize === previous.pageSize &&
        (index + 1) * pageSize <= previous.count
      )
        return old;
      const page = new Uint8Array(pageSize * stride);
      if (old) page.set(old.subarray(0, page.length));
      return page;
    },
  );
  return {
    count,
    width,
    stride,
    bits,
    pageSize,
    pages,
    bytes: pages.length * pageSize * stride,
  };
}
function record(store, i) {
  const page = store.pages[Math.floor(i / store.pageSize)];
  return new DataView(
    page.buffer,
    (i % store.pageSize) * store.stride,
    store.stride,
  );
}
export function write(store, i, x) {
  const dst = record(store, i),
    { bits } = store;
  if (bits === 32) {
    x.forEach((v, k) => dst.setFloat32(k * 4, v, true));
    return;
  }
  const max = 2 ** (bits - 1) - 1;
  const scale = Math.fround(Math.max(...x.map(Math.abs)) / max) || 1;
  dst.setFloat32(0, scale, true);
  x.forEach((v, k) => {
    const q = Math.max(-max, Math.min(max, Math.round(v / scale)));
    if (bits === 8) dst.setInt8(4 + k, q);
    else {
      const idx = 4 + Math.floor(k / 2);
      dst.setUint8(
        idx,
        k % 2 ? (dst.getUint8(idx) & 15) | ((q & 15) << 4) : q & 15,
      );
    }
  });
}
export function read(store, i) {
  const src = record(store, i),
    { bits, width } = store;
  const scale = bits === 32 ? 1 : src.getFloat32(0, true);
  const codes = Array.from({ length: width }, (_, k) => {
    if (bits === 32) return src.getFloat32(k * 4, true);
    if (bits === 8) return src.getInt8(4 + k);
    const v = (src.getUint8(4 + Math.floor(k / 2)) >> (4 * (k % 2))) & 15;
    return v >= 8 ? v - 16 : v;
  });
  return { scale, codes, values: codes.map((q) => q * scale) };
}
