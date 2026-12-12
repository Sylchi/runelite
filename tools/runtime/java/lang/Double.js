/** java.lang.Double — hand-written. */
export const Double = {
  MAX_VALUE: Number.MAX_VALUE, MIN_VALUE: Number.MIN_VALUE, NaN: NaN, POSITIVE_INFINITY: Infinity, NEGATIVE_INFINITY: -Infinity, SIZE: 64, BYTES: 8, TYPE: 'double',
  parseDouble(s) { const v = Number(String(s).trim()); if (Number.isNaN(v) && String(s).trim() !== 'NaN') { const e = new Error(`For input string: "${s}"`); e.name = 'NumberFormatException'; throw e; } return v; },
  valueOf(d) { return typeof d === 'number' ? d : this.parseDouble(d); },
  toString(d) { return String(d); },
  compare(a, b) { return a < b ? -1 : a > b ? 1 : 0; },
  max(a, b) { return Math.max(a, b); },
  min(a, b) { return Math.min(a, b); },
  abs(d) { return Math.abs(d); },
  sum(a, b) { return a + b; },
  isNaN(d) { return Number.isNaN(d); },
  isInfinite(d) { return d === Infinity || d === -Infinity; },
  isFinite(d) { return Number.isFinite(d); },
  toDouble(d) { return d; },
  hashCode(value) { return 0; },
};
export default Double;
