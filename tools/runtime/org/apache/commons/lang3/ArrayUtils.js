/** org.apache.commons.lang3.ArrayUtils — the subset the ported code uses. */
export function isSorted(a) {
  for (let i = 1; i < a.length; i++) if (a[i - 1] > a[i]) return false;
  return true;
}
export function contains(a, v) { return a.includes(v); }
export function indexOf(a, v) { return a.indexOf(v); }
export function reverse(a) { return [...a].reverse(); }
export function isEmpty(a) { return !a || a.length === 0; }
export function add(a, v) { return [...a, v]; }
export function removeAll(a, v) { return a.filter((x) => x !== v); }

export const ArrayUtils = { isSorted, contains, indexOf, reverse, isEmpty, add, removeAll };
export default ArrayUtils;
