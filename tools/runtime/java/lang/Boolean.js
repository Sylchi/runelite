/** java.lang.Boolean — hand-written. */
export const Boolean = {
  TRUE: true, FALSE: false, TYPE: 'boolean',
  VALUE: 'boolean',
  parseBoolean(s) { return String(s).trim().toLowerCase() === 'true'; },
  valueOf(b) { return !!b; },
  toString(b) { return String(!!b); },
  compare(a, b) { return a === b ? 0 : a ? 1 : -1; },
};
export default Boolean;
