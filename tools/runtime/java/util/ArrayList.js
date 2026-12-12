/** java.util.ArrayList — hand-written Java-semantics list. */

export class ArrayList {
  constructor(...args) {
    this.a = [];
    if (args.length === 1) {
      const c = args[0];
      if (c && typeof c.length === 'number' && !(c instanceof ArrayList)) {
        for (let i = 0; i < c.length; i++) this.a.push(c[i]);
      } else if (c && typeof c.toArray === 'function') {
        this.a = Array.from(c.toArray());
      } else if (c && typeof c[Symbol.iterator] === 'function') {
        this.a = Array.from(c);
      }
    }
  }

  add(x) { this.a.push(x); return true; }
  addAt(i, x) { this.a.splice(i, 0, x); }
  get(i) { return this.a[i < 0 ? this.a.length + i : i]; }
  set(i, x) { const old = this.a[i < 0 ? this.a.length + i : i]; this.a[i < 0 ? this.a.length + i : i] = x; return old; }
  setAll(c) { this.a = Array.from(c); }
  remove(x) {
    const i = this.a.indexOf(x);
    if (i < 0) return false;
    this.a.splice(i, 1);
    return true;
  }
  removeAt(i) { return this.a.splice(i < 0 ? this.a.length + i : i, 1).length > 0; }
  removeIf(pred) {
    const before = this.a.length;
    this.a = this.a.filter((x) => !pred(x));
    return this.a.length !== before;
  }
  retainAll(c) {
    const keep = c instanceof ArrayList ? c.a : Array.from(c || []);
    const before = this.a.length;
    this.a = this.a.filter((x) => keep.includes(x));
    return this.a.length !== before;
  }
  removeAll(c) {
    const drop = c instanceof ArrayList ? c.a : Array.from(c || []);
    const before = this.a.length;
    this.a = this.a.filter((x) => !drop.includes(x));
    return this.a.length !== before;
  }
  contains(x) { return this.a.includes(x); }
  containsAll(c) {
    const arr = c instanceof ArrayList ? c.a : Array.from(c || []);
    return arr.every((x) => this.a.includes(x));
  }
  indexOf(x) { return this.a.indexOf(x); }
  lastIndexOf(x) { return this.a.lastIndexOf(x); }
  size() { return this.a.length; }
  isEmpty() { return this.a.length === 0; }
  clear() { this.a = []; }
  addAll(...args) {
    let c = args[0];
    let index = args.length > 1 ? args[1] : this.a.length;
    if (typeof c === 'number') { index = c; c = args[1]; }
    const arr = c instanceof ArrayList ? c.a : Array.from(c || []);
    this.a.splice(index, 0, ...arr);
    return true;
  }
  toArray() { return this.a.slice(); }
  forEach(fn) { this.a.forEach(fn); }
  sort(cmp) { this.a.sort(cmp); }
  iterator() {
    const a = this.a;
    let i = 0;
    return {
      hasNext: () => i < a.length,
      next: () => a[i++],
      remove: () => { if (i > 0) { a.splice(i - 1, 1); i--; } },
    };
  }
  listIterator(i = 0) { return this.iterator(); }
  subList(from, to) {
    const r = new ArrayList();
    r.a = this.a.slice(from, to);
    return r;
  }
  equals(o) {
    if (this === o) return true;
    if (!(o instanceof ArrayList)) return false;
    if (this.a.length !== o.a.length) return false;
    for (let i = 0; i < this.a.length; i++) {
      if (this.a[i] !== o.a[i]) return false;
    }
    return true;
  }
  hashCode() {
    let h = 1;
    for (const x of this.a) h = (31 * h + (x === null || x === undefined ? 0 : (x.hashCode ? x.hashCode() : 0))) | 0;
    return h;
  }
  toString() { return '[' + this.a.join(', ') + ']'; }
  [Symbol.iterator]() { return this.a[Symbol.iterator](); }
  get length() { return this.a.length; }
}