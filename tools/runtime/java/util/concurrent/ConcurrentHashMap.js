/** java.util.concurrent.ConcurrentHashMap — map stand-in. */
export class ConcurrentHashMap {
  constructor(entries = []) {
    this.m = new Map();
    if (entries && typeof entries[Symbol.iterator] === 'function') {
      for (const [k, v] of entries) this.m.set(k, v);
    }
  }
  put(k, v) { const old = this.m.get(k); this.m.set(k, v); return old; }
  putIfAbsent(k, v) { if (this.m.has(k)) return this.m.get(k); this.m.set(k, v); return null; }
  putAll(other) { for (const [k, v] of other) this.m.set(k, v); }
  get(k) { const v = this.m.get(k); return v === undefined ? null : v; }
  get_(k) { return this.get(k); }
  getOrDefault(k, d) { return this.m.has(k) ? this.m.get(k) : d; }
  computeIfAbsent(k, f) { if (this.m.has(k)) return this.m.get(k); const v = f(k); this.m.set(k, v); return v; }
  compute(k, f) { const v = f(k, this.m.get(k)); if (v === undefined || v === null) this.m.delete(k); else this.m.set(k, v); return v; }
  remove(k) { const old = this.m.get(k); this.m.delete(k); return old; }
  remove_(k, v) { if (this.m.get(k) === v) { this.m.delete(k); return true; } return false; }
  replace(k, v) { if (!this.m.has(k)) return null; const old = this.m.get(k); this.m.set(k, v); return old; }
  replaceAll(f) { for (const k of [...this.m.keys()]) this.m.set(k, f(k, this.m.get(k))); }
  merge(k, v, f) { if (!this.m.has(k)) this.m.set(k, v); else this.m.set(k, f(this.m.get(k), v)); return this.m.get(k); }
  containsKey(k) { return this.m.has(k); }
  containsValue(v) { return [...this.m.values()].includes(v); }
  size() { return this.m.size; }
  isEmpty() { return this.m.size === 0; }
  clear() { this.m.clear(); }
  keySet() { return new Set(this.m.keys()); }
  values() { return this.m.values(); }
  entrySet() { return this.m.entries(); }
  forEach(f) { this.m.forEach((v, k) => f(v, k)); }
  stream() { return [...this.m.entries()].map(([k, v]) => ({ getKey: () => k, getValue: () => v })).stream(); }
  [Symbol.iterator]() { return this.m[Symbol.iterator](); }
}
export default ConcurrentHashMap;
