/** com.google.common.collect.ImmutableBiMap — the subset the port uses. */

export class ImmutableBiMap {
  constructor(entries) {
    this.fwd = new Map();
    this.rev = new Map();
    for (const [k, v] of entries) {
      this.fwd.set(key(k), { k, v });
      this.rev.set(key(v), { k, v });
    }
  }

  get(k) { const e = this.fwd.get(key(k)); return e ? e.v : undefined; }
  containsKey(k) { return this.fwd.has(key(k)); }
  containsValue(v) { return this.rev.has(key(v)); }
  size() { return this.fwd.size; }
  isEmpty() { return this.fwd.size === 0; }

  inverse() { return new ImmutableBiMap([...this.rev.values()].map((e) => [e.v, e.k])); }

  keySet() { return [...this.fwd.values()].map((e) => e.k); }
  values() { return [...this.fwd.values()].map((e) => e.v); }

  entrySet() { return [...this.fwd.values()]; }

  forEach(fn) { for (const e of this.fwd.values()) fn(e.k, e.v); }

  builder() {
    const b = new ImmutableBiMap.Builder();
    for (const e of this.fwd.values()) b.put(e.k, e.v);
    return b;
  }

  toString() { return String(this.fwd.size); }
}

ImmutableBiMap.Builder = class {
  constructor() { this.entries = []; }
  put(k, v) { this.entries.push([k, v]); return this; }
  build() { return new ImmutableBiMap(this.entries); };
};

function key(k) {
  if (k === null || k === undefined) return 'null';
  if (typeof k === 'string') return 's:' + k;
  if (typeof k === 'number') return 'n:' + k;
  if (typeof k === 'boolean') return 'b:' + k;
  if (!k.__portId) Object.defineProperty(k, '__portId', { value: ++count, enumerable: false });
  return 'i:' + k.__portId;
}
let count = 1;