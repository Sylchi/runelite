/** java.util.HashSet — hand-written set backed by the same key normalization. */

import { keyOf } from './HashMap.js';

export class HashSet {
  constructor() { this.map = new Map(); }

  add(e) {
    const k = keyOf(e);
    if (this.map.has(k)) return false;
    this.map.set(k, e);
    return true;
  }

  contains(e) { return this.map.has(keyOf(e)); }

  remove(e) { return this.map.delete(keyOf(e)); }

  clear() { this.map.clear(); }

  isEmpty() { return this.map.size === 0; }

  size() { return this.map.size; }

  iterator() { return this.map.values()[Symbol.iterator](); }

  forEach(fn) { for (const v of this.map.values()) fn(v); }

  toArray() { return Array.from(this.map.values()); }

  equals(o) {
    if (this === o) return true;
    if (!(o instanceof HashSet) || this.size() !== o.size()) return false;
    for (const v of this.map.values()) if (!o.contains(v)) return false;
    return true;
  }

  toString() { return Array.from(this.map.values()).map(String).join(', '); }
}