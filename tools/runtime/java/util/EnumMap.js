/** java.util.EnumMap — map keyed by enum constants (string keys in the port). */
export class EnumMap {
  constructor(keyType) {
    this.keyType = keyType;
    this.m = new Map();
  }
  static of_(...args) { return new EnumMap(); }
  put(k, v) { this.m.set(String(k), v); return null; }
  putAll(other) { for (const [k, v] of (other.m || other)) this.m.set(String(k), v); }
  get(k) { const v = this.m.get(String(k)); return v === undefined ? null : v; }
  get_(k) { return this.get(k); }
  getOrDefault(k, d) { return this.m.has(String(k)) ? this.m.get(String(k)) : d; }
  computeIfAbsent(k, f) { const s = String(k); if (this.m.has(s)) return this.m.get(s); const v = f(k); this.m.set(s, v); return v; }
  remove(k) { const s = String(k); const old = this.m.get(s); this.m.delete(s); return old; }
  remove_(k, v) { if (this.m.get(String(k)) === v) { this.m.delete(String(k)); return true; } return false; }
  containsKey(k) { return this.m.has(String(k)); }
  containsValue(v) { return [...this.m.values()].includes(v); }
  size() { return this.m.size; }
  isEmpty() { return this.m.size === 0; }
  clear() { this.m.clear(); }
  keySet() { return new Set(this.m.keys()); }
  values() { return this.m.values(); }
  entrySet() { return this.m.entries(); }
  forEach(f) { this.m.forEach((v, k) => f(k, v)); }
  keyType() { return this.keyType; }
  replace(k, v) { if (!this.m.has(String(k))) return null; const old = this.m.get(String(k)); this.m.set(String(k), v); return old; }
  [Symbol.iterator]() { return this.m[Symbol.iterator](); }
}
export default EnumMap;
