/** org.apache.commons.lang3.StringUtils — hand-written subset. */
const isNull = (s) => s === null || s === undefined;

export function isBlank(s) { return isNull(s) || /^\s*$/.test(s); }
export function isNotBlank(s) { return !isBlank(s); }
export function isEmpty(s) { return isNull(s) || s.length === 0; }
export function isNotEmpty(s) { return !isEmpty(s); }
export function isNoneBlank(...ss) { return ss.every(isBlank); }
export function isAllBlank(...ss) { return ss.every(isBlank); }
export function isNoneEmpty(...ss) { return ss.every(isEmpty); }
export function defaultString(s, def = '') { return isNull(s) ? def : s; }
export function defaultIfEmpty(s, def = '') { return isEmpty(s) ? def : s; }
export function trim(s) { return isNull(s) ? null : s.trim(); }
export function strip(s) { return isNull(s) ? null : s.trim(); }
export function stripToNull(s) { const t = trim(s); return isNull(t) || t.length === 0 ? null : t; }
export function equals(a, b) { return isNull(a) && isNull(b) ? true : (isNull(a) || isNull(b) ? false : a === b); }
export function equalsIgnoreCase(a, b) { return isNull(a) && isNull(b) ? true : (isNull(a) || isNull(b) ? false : a.toLowerCase() === b.toLowerCase()); }
export function indexOf(s, searchStr, start = 0) { return s.indexOf(searchStr, start); }
export function lastIndexOf(s, searchStr, start) { return s.lastIndexOf(searchStr, start); }
export function contains(s, searchStr) { return !isNull(s) && s.includes(searchStr); }
export function containsAny(s, searchStrings) { return !isNull(s) && searchStrings.some((x) => s.includes(x)); }
export function startsWith(s, prefix) { return !isNull(s) && s.startsWith(prefix); }
export function startsWithIgnoreCase(a, b) { return !isNull(a) && !isNull(b) && a.toLowerCase().startsWith(b.toLowerCase()); }
export function endsWith(s, suffix) { return !isNull(s) && s.endsWith(suffix); }
export function endsWithIgnoreCase(a, b) { return !isNull(a) && !isNull(b) && a.toLowerCase().endsWith(b.toLowerCase()); }
export function removeStart(s, remove, ignoreCase = false) {
  if (isNull(s)) return s;
  if (ignoreCase ? s.toLowerCase().startsWith(remove.toLowerCase()) : s.startsWith(remove)) return s.slice(remove.length);
  return s;
}
export function removeEnd(s, remove, ignoreCase = false) {
  if (isNull(s)) return s;
  if (ignoreCase ? s.toLowerCase().endsWith(remove.toLowerCase()) : s.endsWith(remove)) return s.slice(0, s.length - remove.length);
  return s;
}
export function substringBefore(s, separator) {
  if (isNull(s)) return s;
  const i = s.indexOf(separator);
  return i < 0 ? s : s.slice(0, i);
}
export function substringAfter(s, separator) {
  if (isNull(s)) return s;
  const i = s.indexOf(separator);
  return i < 0 ? '' : s.slice(i + separator.length);
}
export function substringBeforeLast(s, separator) {
  if (isNull(s)) return s;
  const i = s.lastIndexOf(separator);
  return i < 0 ? s : s.slice(0, i);
}
export function countMatches(s, sub) {
  if (isNull(s) || isNull(sub) || sub.length === 0) return 0;
  let n = 0; let i = 0;
  while ((i = s.indexOf(sub, i)) >= 0) { n++; i += sub.length; }
  return n;
}
export function capitalize(s) { return isNull(s) || s.length === 0 ? s : s[0].toUpperCase() + s.slice(1); }
export function uncapitalize(s) { return isNull(s) || s.length === 0 ? s : s[0].toLowerCase() + s.slice(1); }
export function swapCase(s) { return isNull(s) ? s : [...s].map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())).join(''); }
export function reverse(s) { return isNull(s) ? s : [...s].reverse().join(''); }
export function repeat(s, n) { return isNull(s) ? null : s.repeat(Math.max(0, n)); }
export function leftPad(s, size, padStr = ' ') {
  if (isNull(s)) return s;
  const p = padStr || ' ';
  return s.length >= size ? s : (p.repeat(Math.ceil((size - s.length) / p.length)) + s).slice(-size);
}
export function rightPad(s, size, padStr = ' ') {
  if (isNull(s)) return s;
  const p = padStr || ' ';
  return s.length >= size ? s : (s + p.repeat(Math.ceil((size - s.length) / p.length))).slice(0, size);
}
export function center(s, size, padStr = ' ') {
  if (isNull(s) || s.length >= size) return s;
  const p = (padStr || ' ')[0];
  const padding = size - s.length;
  const left = Math.floor(padding / 2);
  return p.repeat(left) + s + p.repeat(padding - left);
}
export function abbreviate(s, maxWidth, offset = 0) {
  if (isNull(s)) return s;
  if (maxWidth < 0) throw new RangeError('maxWidth < 0');
  if (s.length <= maxWidth) return s;
  if (maxWidth < 4) throw new IllegalArgumentException('minimum abbreviation width must be at least 4');
  return "...".concat(s.substring(offset, s.length - maxWidth + offset, s.length));
}
export function remove(s, removeChar) { return isNull(s) ? s : [...s].filter((c) => c !== removeChar).join(''); }
export function deleteWhitespace(s) { return isNull(s) ? s : s.replace(/\s+/g, ''); }
export function chomp(s) { return isNull(s) ? s : s.replace(/\s*(?=(?:(?:[^\r\n]*\r?\n)?[^\r\n]*)$)/, ''); }
export function join(iterable, separator) {
  const parts = iterable && typeof iterable[Symbol.iterator] === 'function' ? [...iterable] : [];
  return parts.filter((p) => !isNull(p)).join(separator === undefined ? '' : separator);
}
export function split(s, separatorChar, max = -1, trim = false) {
  if (isNull(s)) return null;
  let parts = s.split(separatorChar);
  if (trim) parts = parts.map((p) => p.trim());
  if (max >= 0 && parts.length > max) parts = parts.slice(0, max);
  return parts;
}
export function stripAccents(s) {
  return isNull(s) ? s : String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export const StringUtils = {
  isBlank, isNotBlank, isEmpty, isNotEmpty, isNoneBlank, isAllBlank, isNoneEmpty,
  defaultString, defaultIfEmpty, trim, strip, stripToNull, equals, equalsIgnoreCase,
  indexOf, lastIndexOf, contains, containsAny, startsWith, startsWithIgnoreCase,
  endsWith, endsWithIgnoreCase, removeStart, removeEnd, substringBefore, substringAfter,
  substringBeforeLast, countMatches, capitalize, uncapitalize, swapCase, reverse,
  repeat, leftPad, rightPad, center, abbreviate, remove, deleteWhitespace, chomp,
  join, split, stripAccents,
};
export default StringUtils;
