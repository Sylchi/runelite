/** com.google.common.collect.HashMultimap — insertion-ordered multimap. */

export class HashMultimap {
  constructor() { this.m = new Map(); }

  static create() { return new HashMultimap(); }

  put(k, v) {
    const key = norm(k);
    let list = this.m.get(key);
    if (!list) { list = []; this.m.set(key, list); }
    list.push(v);
    return this;
  }

  putAll(keySet, values) {
    for (const v of values) this.put(keySet, v);
    return this;
  }

  get(k) {
    const list = this.m.get(norm(k));
    return list ? list.slice() : [];
  }

  getAll(k) { return this.get(k); }

  containsKey(k) { return this.m.has(norm(k)); }

  containsEntry(k, v) {
    const list = this.m.get(norm(k));
    return !!list && list.includes(v);
  }

  remove(k, v) {
    const key = norm(k);
    const list = this.m.get(key);
    if (!list) return false;
    const i = list.indexOf(v);
    if (i < 0) return false;
    list.splice(i, 1);
    if (!list.length) this.m.delete(key);
    return true;
  }

  removeAll(k) {
    const key = norm(k);
    const had = this.m.has(key);
    this.m.delete(key);
    return had;
  }

  replaceValues(k, values) {
    this.m.set(norm(k), values.slice());
    return this;
  }

  keys() { return [...this.m.keys()]; }
  values() { const out = []; for (const l of this.m.values()) out.push(...l); return out; }

  size() { let n = 0; for (const l of this.m.values()) n += l.length; return n; }
  isEmpty() { return this.m.size === 0; }
  clear() { this.m.clear(); }

  asMap() {
    const map = new Map();
    for (const [k, list] of this.m) map.set(k, list);
    return map;
  }

  entries() {
    const out = [];
    for (const [k, list] of this.m) for (const v of list) out.push({ k, v });
    return out;
  }
}

function norm(k) {
  if (k === null || k === undefined) return 'null';
  if (typeof k === 'string') return 's:' + k;
  if (typeof k === 'number') return 'n:' + k;
  if (!k.__portId) Object.defineProperty(k, '__portId', { value: ++count, enumerable: false });
  return 'i:' + k.__portId;
}
let count = 1;