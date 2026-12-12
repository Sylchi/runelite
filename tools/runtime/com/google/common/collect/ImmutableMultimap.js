/** com.google.common.collect.ImmutableMultimap — immutable multimap subset. */
export class ImmutableMultimap {
  constructor(entries = []) {
    this.m = new Map();
    for (const [k, v] of entries) {
      if (!this.m.has(k)) this.m.set(k, []);
      this.m.get(k).push(v);
    }
  }
  static builder() { return new Builder(); }
  static copyOf(entries) { return new ImmutableMultimap(entries); }
  static of_(...entries) { return new ImmutableMultimap(entries); }
  static of(...entries) { return new ImmutableMultimap(entries); }
  get(key) { return this.m.get(key) || []; }
  containsEntry(k, v) { return (this.m.get(k) || []).includes(v); }
  containsKey(k) { return this.m.has(k); }
  containsValue(v) { return [...this.m.values()].some((a) => a.includes(v)); }
  keys() { return new Set(this.m.keys()); }
  values() { return [...this.m.values()].flat(); }
  size() { return [...this.m.values()].reduce((n, a) => n + a.length, 0); }
  asMap() { return this.m; }
  isEmpty() { return this.m.size === 0; }
  entries() { const out = []; for (const [k, vs] of this.m) for (const v of vs) out.push({ getKey: () => k, getValue: () => v }); return out; }
  keySet() { return new Set(this.m.keys()); }
  removeAll(k) { const m = new Map(this.m); m.delete(k); return new ImmutableMultimap([...m]); }
  replaceAll(v) { return new ImmutableMultimap([...this.m.keys()].map((k) => [k, v])); }
  keyList() { return [...this.m.keys()]; }
  toString() { return String(this.size()); }
  [Symbol.iterator]() { return this.entries()[Symbol.iterator](); }
}
class Builder {
  constructor() { this.entries = []; }
  put(k, v) { this.entries.push([k, v]); return this; }
  putAll(m) { for (const [k, v] of (m.entries ? m.entries() : m)) this.entries.push([k, v]); return this; }
  build() { return new ImmutableMultimap(this.entries); }
}
export default ImmutableMultimap;
