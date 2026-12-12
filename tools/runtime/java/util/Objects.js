/** java.util.Objects — hand-written static object helpers. */

import { NullPointerException } from '../lang/NullPointerException.js';

export const Objects = {
  requireNonNull(o, msg) {
    if (o === null || o === undefined) throw new NullPointerException(msg || 'null');
    return o;
  },

  equals(a, b) {
    if (a === b) return true;
    if (a === null || a === undefined || b === null || b === undefined) return false;
    if (typeof a.equals === 'function') return a.equals(b);
    return a === b;
  },

  deepEquals(a, b) {
    if (a === b) return true;
    if (a === null || a === undefined || b === null || b === undefined) return false;
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i++) if (!Objects.deepEquals(a[i], b[i])) return false;
      return true;
    }
    if (typeof a.equals === 'function') return a.equals(b);
    return a === b;
  },

  hashCode(o) {
    if (o === null || o === undefined) return 0;
    if (typeof o.hashCode === 'function') return o.hashCode();
    return 0;
  },

  hash(...values) {
    let h = 1;
    for (const v of values) h = (31 * h + Objects.hashCode(v)) | 0;
    return h;
  },

  toString(o) { return o === null || o === undefined ? 'null' : String(o); },

  nonNull(o, supplier) {
    if (o !== null && o !== undefined) return o;
    if (typeof supplier === 'function') return supplier();
    if (supplier && typeof supplier.get === 'function') return supplier.get();
    throw new NullPointerException('Objects.nonNull');
  },
};