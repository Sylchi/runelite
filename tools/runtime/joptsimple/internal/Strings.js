/** joptsimple.internal.Strings — hand-written subset. */
export const Strings = {
  /** Java: repeat(char, int). Also accepts a 1-char string or a code point. */
  repeat(ch, n) {
    const c = typeof ch === 'number' ? String.fromCodePoint(ch) : String(ch);
    return n <= 0 ? '' : c.repeat(n);
  },
  isNullOrEmpty(s) { return s === null || s === undefined || s.length === 0; },
  nullToEmpty(s) { return s === null || s === undefined ? '' : s; },
  emptyIfNull(s) { return s === null || s === undefined ? '' : s; },
};

export default Strings;