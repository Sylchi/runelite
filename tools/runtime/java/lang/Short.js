/** java.lang.Short — hand-written. */
export const Short = {
  MAX_VALUE: 32767, MIN_VALUE: -32768, SIZE: 16, BYTES: 2, TYPE: 'short',
  parseShort(s, radix) { const n = parseInt(String(s).trim(), radix === undefined ? 10 : radix); if (Number.isNaN(n)) { const e = new Error(`For input string: "${s}"`); e.name = 'NumberFormatException'; throw e; } return (n << 16) >> 16; },
  valueOf(s) { return typeof s === 'number' ? s : this.parseShort(s); },
  toString(s, radix) { return radix ? (s << 16 >> 16).toString(radix) : String(s << 16 >> 16); },
  compare(a, b) { return a < b ? -1 : a > b ? 1 : 0; },
  max(a, b) { return a > b ? a : b; },
  min(a, b) { return a < b ? a : b; },
  hashCode(value) { return value | 0; },
};
export default Short;
