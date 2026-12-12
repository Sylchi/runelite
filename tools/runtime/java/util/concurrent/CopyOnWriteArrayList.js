/** java.util.concurrent.CopyOnWriteArrayList — snapshot-on-write list. */
export class CopyOnWriteArrayList {
  constructor(items = []) { this.a = [...items]; }
  static of_(...items) { return new CopyOnWriteArrayList(items.flat ? items.flat() : items); }
  add(e) { this.a.push(e); return true; }
  addAll(c) { for (const e of c) this.add(e); return true; }
  addIfAbsent(e) { if (this.a.includes(e)) return false; this.a.push(e); return true; }
  set(i, e) { const old = this.a[i]; this.a[i] = e; return old; }
  get(i) { return this.a[i < 0 ? this.a.length + i : i]; }
  get_(i) { return this.get(i); }
  remove(i) { const old = this.a[i]; this.a.splice(i, 1); return old; }
  remove_(o) { const i = this.a.indexOf(o); if (i < 0) return false; this.a.splice(i, 1); return true; }
  removeAll(c) { const s = new Set(c); const b = this.a.length; this.a = this.a.filter((x) => !s.has(x)); return this.a.length < b; }
  retainAll(c) { const s = new Set(c); const b = this.a.length; this.a = this.a.filter((x) => s.has(x)); return this.a.length < b; }
  clear() { this.a = []; }
  contains(o) { return this.a.includes(o); }
  containsAll(c) { return [...c].every((x) => this.a.includes(x)); }
  indexOf(o) { return this.a.indexOf(o); }
  isEmpty() { return this.a.length === 0; }
  size() { return this.a.length; }
  iterator() { let i = 0; const a = [...this.a]; return { next() { return i < a.length ? { done: false, value: a[i++] } : { done: true }; }, hasNext: () => i < a.length, [Symbol.iterator]() { return this; } }; }
  forEach(f) { this.a.forEach(f); }
  stream() { return this.a.stream(); }
  toArray() { return [...this.a]; }
  [Symbol.iterator]() { return [...this.a][Symbol.iterator](); }
}
export default CopyOnWriteArrayList;
