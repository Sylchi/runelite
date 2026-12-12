/** java.lang.Byte — hand-written. */
export const Byte = {
  MAX_VALUE: 127, MIN_VALUE: -128, SIZE: 8, BYTES: 1, TYPE: 'byte',
  parseByte(s, radix) { const n = parseInt(String(s).trim(), radix === undefined ? 10 : radix); if (Number.isNaN(n)) { const e = new Error(`For input string: "${s}"`); e.name = 'NumberFormatException'; throw e; } return (n << 24) >> 24; },
  valueOf(s) { return typeof s === 'number' ? s : this.parseByte(s); },
  toString(b, radix) { return radix ? ((b << 24 >> 24) >>> 0).toString(radix) : String(b << 24 >> 24); },
  compare(a, b) { return a < b ? -1 : a > b ? 1 : 0; },
  max(a, b) { return a > b ? a : b; },
  min(a, b) { return a < b ? a : b; },
  hashCode(value) { return value | 0; },
};
export default Byte;
