/** com.google.common.cache.CacheBuilder — simple map-backed cache builder. */
class Cache {
  constructor(maxSize, loader) { this.m = new Map(); this.maxSize = maxSize; this.loader = loader; }
  get(key, checked) {
    if (this.m.has(key)) return this.m.get(key);
    if (this.loader) { const v = this.loader(key); this.m.set(key, v); return v; }
    if (checked) throw new Error(`Cache entry not present: ${key}`);
    return null;
  }
  getIfPresent(key) { return this.m.get(key) ?? null; }
  getUnchecked(key) { return this.m.get(key); }
  put(key, value) { this.m.set(key, value); }
  invalidate(key) { this.m.delete(key); }
  invalidateAll() { this.m.clear(); }
  size() { return this.m.size; }
  cleanUp() {}
  asMap() { return this.m; }
  stats() { return null; }
}
export class CacheBuilder {
  constructor() {}
  static newBuilder() { return new CacheBuilder(); }
  maximumSize(n) { this.maxSize = n; return this; }
  expireAfterAccess(d) { return this; }
  expireAfterWrite(d) { return this; }
  refreshAfterWrite(d) { return this; }
  initialCapacity(n) { return this; }
  concurrencyLevel(n) { return this; }
  weakKeys() { return this; }
  weakValues() { return this; }
  softValues() { return this; }
  recordStats() { return this; }
  build(loader) { return new Cache(this.maxSize || Infinity, loader); }
  build() { if (arguments.length && typeof arguments[0] === 'function') return new Cache(this.maxSize || Infinity, arguments[0]); return new Cache(this.maxSize || Infinity, null); }
}
export default CacheBuilder;
