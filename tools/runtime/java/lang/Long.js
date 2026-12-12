/** java.lang.Long — hand-written. */
export const Long = {
  MAX_VALUE: Number.MAX_SAFE_INTEGER,
  MIN_VALUE: Number.MIN_SAFE_INTEGER,
  SIZE: 64,
  BYTES: 8,
  TYPE: 'long',
  parseLong(s, radix) {
    const t = String(s).trim();
    const v = parseInt(t, radix === undefined ? 10 : radix);
    if (Number.isNaN(v)) {
      const e = new Error(`For input string: "${s}"`);
      e.name = 'NumberFormatException';
      throw e;
    }
    return v;
  },
  valueOf(l) { return typeof l === 'number' ? l : this.parseLong(l); },
  toString(l, radix) { return radix ? Math.trunc(l).toString(radix) : String(Math.trunc(l)); },
  compare(a, b) { return a < b ? -1 : a > b ? 1 : 0; },
  max(a, b) { return a > b ? a : b; },
  min(a, b) { return a < b ? a : b; },
  abs(l) { return Math.abs(l); },
  sum(a, b) { return a + b; },
  divideUnsigned(a, b) { return Number(BigInt(a) / BigInt(b)); },
  remainderUnsigned(a, b) { return Number(BigInt(a) % BigInt(b)); },
  hashCode(value) { const l = Math.trunc(value); return (l ^ (l >>> 32)) | 0; },
};
export default Long;
