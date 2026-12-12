/** java.util.LinkedHashMap — insertion-ordered map. */

import { keyOf } from './HashMap.js';

export class LinkedHashMap {
  constructor() { this.keys = []; this.map = new Map(); }

  put(k, v) {
    const key = keyOf(k);
    const isNew = !this.map.has(key);
    if (isNew) this.keys.push(key);
    this.map.set(key, [k, v]);
    return isNew ? null : this.map.get(key)[1];
  }

  get(k) { const e = this.map.get(keyOf(k)); return e ? e[1] : undefined; }

  getOrDefault(k, d) { const e = this.map.get(keyOf(k)); return e ? e[1] : d; }

  containsKey(k) { return this.map.has(keyOf(k)); }

  containsValue(v) { for (const [, val] of this.map.values()) if (val === v) return true; return false; }

  remove(k) {
    const key = keyOf(k);
    if (!this.map.has(key)) return null;
    const old = this.map.get(key)[1];
    this.map.delete(key);
    this.keys = this.keys.filter((x) => x !== key);
    return old;
  }

  putAll(m) { for (const [k, v] of m.entrySet()) this.put(k, v); return this; }

  clear() { this.keys = []; this.map.clear(); }

  isEmpty() { return this.map.size === 0; }

  size() { return this.map.size; }

  keySet() { return this.keys.map((k) => this.map.get(k)[0]); }

  values() { return Array.from(this.map.values()).map((e) => e[1]); }

  entrySet() {
    return this.keys.map((k) => { const [kk, v] = this.map.get(k); return [kk, v]; });
  }

  forEach(fn) { for (const k of this.keys) { const [kk, v] = this.map.get(k); fn(kk, v); } }

  equals(o) {
    if (this === o) return true;
    if (!(o instanceof LinkedHashMap) || this.size() !== o.size()) return false;
    for (const k of this.keys) {
      const [kk, v] = this.map.get(k);
      if (!o.containsKey(kk) || o.get(kk) !== v) return false;
    }
    return true;
  }

  toString() {
    return this.keys.map((k) => { const [kk, v] = this.map.get(k); return `${kk}=${v}`; }).join(', ');
  }
}