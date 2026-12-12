/** java.util.WeakHashMap — identity-keyed map (no weak semantics needed). */

import { keyOf } from './HashMap.js';

export class WeakHashMap {
  constructor() {
    this.m = new Map();
  }

  put(k, v) {
    const key = keyOf(k);
    const had = this.m.has(key);
    const old = this.m.get(key);
    this.m.set(key, { k, v });
    return had ? old.v : undefined;
  }

  get(k) {
    const e = this.m.get(keyOf(k));
    return e ? e.v : undefined;
  }

  containsKey(k) { return this.m.has(keyOf(k)); }

  remove(k) {
    const key = keyOf(k);
    const e = this.m.get(key);
    if (!e) return undefined;
    this.m.delete(key);
    return e.v;
  }

  size() { return this.m.size; }
  isEmpty() { return this.m.size === 0; }
  clear() { this.m.clear(); }
  has(k) { return this.m.has(keyOf(k)); }
  set(k, v) { return this.put(k, v); }
  delete(k) { return this.remove(k) !== undefined; }

  keySet() {
    const keys = [];
    for (const e of this.m.values()) keys.push(e.k);
    return keys;
  }

  values() {
    const vals = [];
    for (const e of this.m.values()) vals.push(e.v);
    return vals;
  }

  entrySet() {
    const entries = [];
    for (const e of this.m.values()) entries.push({ getKey: () => e.k, getValue: () => e.v });
    return entries;
  }

  forEach(fn) {
    for (const e of this.m.values()) fn(e.k, e.v);
  }

  equals(o) {
    if (this === o) return true;
    if (!(o instanceof WeakHashMap)) return false;
    if (this.m.size !== o.m.size) return false;
    for (const e of this.m.values()) {
      const oe = o.m.get(keyOf(e.k));
      if (!oe || oe.v !== e.v) return false;
    }
    return true;
  }
}
// duck-typing surface for Collections.newSetFromMap (after the class is
// initialized — assigning earlier hits the TDZ).
WeakHashMap.prototype.has = WeakHashMap.prototype.containsKey;
WeakHashMap.prototype.set = WeakHashMap.prototype.put;
WeakHashMap.prototype.delete = WeakHashMap.prototype.remove;
