/** com.google.common.primitives.Ints — hand-written subset. */

/** Java Ints.toByteArray: big-endian 4 bytes. */
export function toByteArray(value) {
  const out = new Int8Array(4);
  out[0] = (value >>> 24) & 0xff;
  out[1] = (value >>> 16) & 0xff;
  out[2] = (value >>> 8) & 0xff;
  out[3] = value & 0xff;
  return out;
}

export function toArray(source) {
  const src = Array.isArray(source) ? source : Array.from(source);
  const out = new Int32Array(src.length);
  for (let i = 0; i < src.length; i++) out[i] = src[i] | 0;
  return out;
}

export function checkedCast(value) {
  if (value < -2147483648 || value > 2147483647) throw new RangeError('Overflow: ' + value);
  return value | 0;
}

export const Ints = {
  toByteArray,
  toArray,
  checkedCast,
  toInt32Bytes: toByteArray,
  BYTES_PER_INT: 4,
  MAX_VALUE: 2147483647,
  MIN_VALUE: -2147483648,
};