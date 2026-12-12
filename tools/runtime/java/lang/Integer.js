/** java.lang.Integer — hand-written. */
export const Integer = {
  MAX_VALUE: 2147483647,
  MIN_VALUE: -2147483648,
  SIZE: 32,
  BYTES: 4,
  TYPE: 'int',
  parseInt(s, radix) {
    if (typeof s === 'number') return s | 0;
    const t = String(s).trim();
    const n = parseInt(t, radix === undefined ? 10 : radix);
    if (Number.isNaN(n)) {
      const e = new Error(`For input string: "${s}"`);
      e.name = 'NumberFormatException';
      throw e;
    }
    return n | 0;
  },
  parseUnsignedInt(s, radix) { return this.parseInt(s, radix) >>> 0; },
  valueOf(i) { return typeof i === 'number' ? i : this.parseInt(i); },
  toString(i, radix) { return radix ? (i | 0).toString(radix) : String(i | 0); },
  compare(a, b) { return a < b ? -1 : a > b ? 1 : 0; },
  bitCount(i) { let n = i | 0, c = 0; for (let k = 0; k < 32; k++) { c += n & 1; n >>>= 1; } return c; },
  highestOneBit(i) { i |= 0; i |= i >>> 1; i |= i >>> 2; i |= i >>> 4; i |= i >>> 8; i |= i >>> 16; return (i + 1) >>> 1; },
  lowestOneBit(i) { return i & -i; },
  numberOfLeadingZeros(i) { i >>>= 0; if (i === 0) return 32; let n = 32, r = 16; while (r !== 0) { if (i >>> r === 0) { i >>>= r; } else { n -= r; } r >>>= 1; } return 32 - n; },
  numberOfTrailingZeros(i) { if (i === 0) return 32; let n = 32; i &= -i; for (let k = 31; k >= 0; k--) { if (i & (1 << k)) return k; } return n; },
  reverse(i) { i >>>= 0; let r = 0; for (let k = 0; k < 32; k++) { r = (r << 1) | (i & 1); i >>>= 1; } return r | 0; },
  reverseBytes(i) { i |= 0; return (((i & 0xff) << 24) | ((i & 0xff00) << 8) | ((i >>> 8) & 0xff00) | ((i >>> 24) & 0xff)) | 0; },
  rotateLeft(i, dist) { dist &= 31; return (i << dist) | (i >>> (32 - dist)); },
  rotateRight(i, dist) { dist &= 31; return (i >>> dist) | (i << (32 - dist)); },
  toUnsignedString(i, radix) { return (i >>> 0).toString(radix || 10); },
  toHexString(i) { return (i >>> 0).toString(16).toUpperCase(); },
  toOctalString(i) { return (i >>> 0).toString(8); },
  toBinaryString(i) { return (i >>> 0).toString(2); },
  hashCode(value) { return value | 0; },
  max(a, b) { return a > b ? a : b; },
  min(a, b) { return a < b ? a : b; },
  abs(i) { return Math.abs(i | 0); },
};
export default Integer;
