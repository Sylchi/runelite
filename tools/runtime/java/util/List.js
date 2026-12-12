/** java.util.List — array-backed list interface stand-in. */
export class List {
  constructor(items = []) {
    this.a = [...items];
  }
  static of_(...items) { return new List(items.flat ? items.flat() : items); }
  static copyOf(items) { return new List(items); }
  add(e) { this.a.push(e); return true; }
  add_(i, e) { this.a.splice(i, 0, e); }
  addAll(c) { for (const e of c) this.add(e); return true; }
  set(i, e) { const old = this.a[i]; this.a[i] = e; return old; }
  get(i) { return this.a[i < 0 ? this.a.length + i : i]; }
  get_(i) { return this.get(i); }
  remove(i) { const old = this.a[i]; this.a.splice(i, 1); return old; }
  remove_(o) { const i = this.a.indexOf(o); if (i < 0) return false; this.a.splice(i, 1); return true; }
  removeAll(c) { const s = new Set(c); const before = this.a.length; this.a = this.a.filter((x) => !s.has(x)); return this.a.length < before; }
  retainAll(c) { const s = new Set(c); const before = this.a.length; this.a = this.a.filter((x) => s.has(x)); return this.a.length < before; }
  clear() { this.a = []; }
  contains(o) { return this.a.includes(o); }
  containsAll(c) { return [...c].every((x) => this.a.includes(x)); }
  indexOf(o) { return this.a.indexOf(o); }
  lastIndexOf(o) { return this.a.lastIndexOf(o); }
  isEmpty() { return this.a.length === 0; }
  size() { return this.a.length; }
  iterator() { let i = 0; const a = this.a; return { next() { return i < a.length ? { done: false, value: a[i++] } : { done: true }; }, hasNext: () => i < a.length, [Symbol.iterator]() { return this; } }; }
  forEach(f) { this.a.forEach(f); }
  sort(cmp) { this.a.sort(cmp ? (x, y) => (cmp.compare ? cmp.compare(x, y) : cmp(x, y)) : undefined); }
  stream() { return this.a.stream(); }
  listIterator() { return this.iterator(); }
  subList(from, to) { return new List(this.a.slice(from, to)); }
  toString() { return '[' + this.a.join(', ') + ']'; }
  toArray() { return [...this.a]; }
  set_(i, e) { return this.set(i, e); }
  equals(o) { return o instanceof List && o.a.length === this.a.length && o.a.every((x, i) => x === this.a[i]); }
  [Symbol.iterator]() { return this.a[Symbol.iterator](); }
}
export default List;
