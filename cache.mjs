// FP8 E4M3FN. Round to nearest, ties to even, saturating on overflow.
// The 127 nonnegative finite codes are monotone, including subnormals.
// https://onnx.ai/onnx/technical/float8.html#e4m3fn-and-e5m2
export function unpackFP8(byte) {
  const sign = byte & 128 ? -1 : 1;
  const exp = (byte >> 3) & 15,
    frac = byte & 7;
  if (exp === 15 && frac === 7) return NaN;
  const value = exp === 0 ? frac * 2 ** -9 : (1 + frac / 8) * 2 ** (exp - 7);
  return sign * value;
}
const finite = Array.from({ length: 127 }, (_, i) => unpackFP8(i));
export function packFP8(x) {
  if (Number.isNaN(x)) return 127;
  const sign = x < 0 || Object.is(x, -0) ? 128 : 0;
  const a = Math.abs(x);
  let lower = 0,
    upper = 126;
  if (a >= finite[upper]) return sign | upper;
  while (upper - lower > 1) {
    const mid = (lower + upper) >> 1;
    if (a < finite[mid]) upper = mid;
    else lower = mid;
  }
  const halfway = (finite[upper] + finite[lower]) * 0.5;
  return sign | (a > halfway || (a === halfway && lower % 2) ? upper : lower);
}

// Token-major KV records. INT4 packs two signed nibbles per byte.
// Each low-precision record starts with a little-endian float32 scale.
export function allocate(count, width, cfg, previous) {
  const precision = cfg.precision;
  const bits = { FP32: 32, FP8: 8, INT8: 8, INT4: 4 }[precision];
  const header = bits === 32 ? 0 : 4;
  const stride = (bits * width) / 8 + header;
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
    precision,
    header,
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
  const fp8 = store.precision === "FP8";
  const max = fp8 ? 448 : 2 ** (bits - 1) - 1;
  const scale = Math.fround(Math.max(...x.map(Math.abs)) / max) || 1;
  dst.setFloat32(0, scale, true);
  x.forEach((v, k) => {
    if (fp8) {
      dst.setUint8(4 + k, packFP8(v / scale));
      return;
    }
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
  if (store.precision === "FP8") {
    const codes = Array.from({ length: width }, (_, k) => src.getUint8(4 + k));
    return {
      scale,
      codes,
      values: codes.map((byte) => unpackFP8(byte) * scale),
    };
  }
  const codes = Array.from({ length: width }, (_, k) => {
    if (bits === 32) return src.getFloat32(k * 4, true);
    if (bits === 8) return src.getInt8(4 + k);
    const v = (src.getUint8(4 + Math.floor(k / 2)) >> (4 * (k % 2))) & 15;
    return v >= 8 ? v - 16 : v;
  });
  return { scale, codes, values: codes.map((q) => q * scale) };
}

// Read the original record, including both nibbles when two signed
// four-bit values share a byte. Display bits with the high bit first.
export function precisionTrace(layer, i, scalar = -1) {
  const { store, cache } = layer;
  const { header, bits } = store;
  const packet = read(store, i);
  const reference = cache[i].payload;
  const errors = reference.map((v, d) => packet.values[d] - v);
  const maximum = Math.max(...errors.map(Math.abs));
  const rmse = Math.sqrt(
    errors.reduce((s, e) => s + e * e, 0) / reference.length,
  );
  const d =
    scalar >= 0 && scalar < reference.length
      ? scalar
      : errors.findIndex((e) => Math.abs(e) === maximum);
  const offset = header + Math.floor((d * bits) / 8);
  const source = record(store, i);
  const raw =
    bits === 32 ? source.getUint32(offset, true) : source.getUint8(offset);
  const code = bits === 4 ? (raw >> (4 * (d % 2))) & 15 : raw;
  const binary = code.toString(2).padStart(bits, "0");
  const role = cache[i].latent
    ? "Latent"
    : d < reference.length / 2
      ? "K"
      : "V";
  const name =
    role +
    " " +
    (1 + (d % (cache[i].latent ? reference.length : reference.length / 2)));
  const pageByte = (i % store.pageSize) * store.stride + offset;
  return {
    packet,
    reference,
    errors,
    rmse,
    maximum,
    d,
    binary,
    raw,
    pageByte,
    name,
  };
}
