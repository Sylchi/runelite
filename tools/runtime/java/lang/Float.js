/** java.lang.Float — hand-written. */
export const Float = {
  MAX_VALUE: Number.MAX_VALUE, MIN_VALUE: Number.MIN_VALUE, NaN: NaN, POSITIVE_INFINITY: Infinity, NEGATIVE_INFINITY: -Infinity, SIZE: 32, BYTES: 4, TYPE: 'float',
  parseFloat(s) { const v = Number(String(s).trim()); if (Number.isNaN(v) && String(s).trim() !== 'NaN') { const e = new Error(`For input string: "${s}"`); e.name = 'NumberFormatException'; throw e; } return v; },
  valueOf(f) { return typeof f === 'number' ? f : this.parseFloat(f); },
  toString(f) { return String(f); },
  compare(a, b) { return a < b ? -1 : a > b ? 1 : 0; },
  max(a, b) { return Math.max(a, b); },
  min(a, b) { return Math.min(a, b); },
  abs(f) { return Math.abs(f); },
  isNaN(f) { return Number.isNaN(f); },
  isInfinite(f) { return f === Infinity || f === -Infinity; },
  isFinite(f) { return Number.isFinite(f); },
  toFloat(f) { return f; },
  hashCode(value) { return 0; },
};
export default Float;
