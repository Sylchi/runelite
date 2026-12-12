/** java.util.HashMap — insertion-ordered map with Java semantics. */

export class HashMap {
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

  putIfAbsent(k, v) {
    const key = keyOf(k);
    if (this.m.has(key)) return this.m.get(key).v;
    this.m.set(key, { k, v });
    return null;
  }

  get(k) {
    const e = this.m.get(keyOf(k));
    return e ? e.v : undefined;
  }

  getOrDefault(k, d) {
    const e = this.m.get(keyOf(k));
    return e ? e.v : d;
  }

  containsKey(k) { return this.m.has(keyOf(k)); }
  containsValue(v) {
    for (const e of this.m.values()) if (e.v === v) return true;
    return false;
  }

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
    for (const e of this.m.values()) entries.push({ getKey: () => e.k, getValue: () => e.v, setValue: (v) => { e.v = v; } });
    return entries;
  }

  forEach(fn) {
    for (const e of this.m.values()) fn(e.k, e.v);
  }

  computeIfAbsent(k, fn) {
    const key = keyOf(k);
    let e = this.m.get(key);
    if (!e) { e = { k, v: fn(k) }; this.m.set(key, e); }
    return e.v;
  }

  computeIfPresent(k, fn) {
    const key = keyOf(k);
    const e = this.m.get(key);
    if (e) e.v = fn(k, e.v);
    return e ? e.v : undefined;
  }

  merge(k, v, fn) {
    const key = keyOf(k);
    const e = this.m.get(key);
    if (!e) { this.m.set(key, { k, v }); return v; }
    e.v = fn(e.v, v);
    return e.v;
  }

  replace(k, v) {
    const key = keyOf(k);
    if (!this.m.has(key)) return undefined;
    const old = this.m.get(key).v;
    this.m.set(key, { k, v });
    return old;
  }

  equals(o) {
    if (this === o) return true;
    if (!(o instanceof HashMap)) return false;
    if (this.m.size !== o.m.size) return false;
    for (const e of this.m.values()) {
      const oe = o.m.get(keyOf(e.k));
      if (!oe || oe.v !== e.v) return false;
    }
    return true;
  }

  toString() {
    const parts = [];
    for (const e of this.m.values()) parts.push(`${e.k}=${e.v}`);
    return '{' + parts.join(', ') + '}';
  }

  [Symbol.iterator]() { return this.entrySet()[Symbol.iterator](); }
}

/**
 * Map key normalization. Strings/numbers/booleans key by value (Java value
 * equality); other objects key by identity unless they implement a stable
 * equals/hashCode pair via `__equals`.
 */
let nextId = 1;
function keyOf(k) {
  if (k === null || k === undefined) return 'null';
  if (typeof k === 'string') return 's:' + k;
  if (typeof k === 'number') return 'n:' + k;
  if (typeof k === 'boolean') return 'b:' + k;
  if (typeof k.__equals === 'function' && typeof k.hashCode === 'function') {
    return 'o:' + k.hashCode() + ':' + k.__equalsKey();
  }
  if (!k.__portId) Object.defineProperty(k, '__portId', { value: nextId++, enumerable: false });
  return 'i:' + k.__portId;
}

export { keyOf };