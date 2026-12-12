/** java.util.Arrays — hand-written static array helpers. */
import { streamOf } from './stream/Stream.js';

export const Arrays = {
  copyOf(a, newLength) {
    const out = a.constructor && a.constructor !== Array ? new a.constructor(newLength) : new Array(newLength);
    for (let i = 0; i < Math.min(newLength, a.length); i++) out[i] = a[i];
    return out;
  },

  copyOfRange(a, from, to) {
    const len = to - from;
    const out = a.constructor && a.constructor !== Array ? new a.constructor(len) : new Array(len);
    for (let i = 0; i < len; i++) out[i] = a[from + i];
    return out;
  },

  fill(a, value) { for (let i = 0; i < a.length; i++) a[i] = value; return a; },

  asList(...items) {
    // Returns a fixed-size List view; model as an array with Java List methods.
    const arr = items.length === 1 && Array.isArray(items[0]) ? items[0] : items;
    return arr;
  },

  equals(a, b) {
    if (a === b) return true;
    if (!a || !b || a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  },

  toString(a) { return Array.from(a || []).map(String).join(', '); },

  sort(a, cmp) {
    if (cmp === undefined) a.sort();
    else if (typeof cmp === 'function') a.sort((x, y) => cmp.compare ? cmp.compare(x, y) : cmp(x, y));
    return a;
  },

  stream(a) { return streamOf(a); },
};