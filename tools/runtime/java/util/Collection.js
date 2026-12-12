/** java.util.Collection — collection interface stand-in. */

export class Collection {
  constructor(arr) {
    this.__arr = arr || [];
  }
  static of_(...items) { return new Collection(items.flat ? items.flat() : items); }
  add(e) { this.__arr.push(e); return true; }
  addAll(c) { for (const e of c) this.add(e); return true; }
  remove(e) {
    const i = this.__arr.indexOf(e);
    if (i < 0) return false;
    this.__arr.splice(i, 1);
    return true;
  }
  removeAll(c) {
    const set = c instanceof Set ? c : new Set(c);
    const before = this.__arr.length;
    this.__arr = this.__arr.filter((e) => !set.has(e));
    return this.__arr.length !== before;
  }
  contains(e) { return this.__arr.includes(e); }
  containsAll(c) { for (const e of c) if (!this.contains(e)) return false; return true; }
  isEmpty() { return this.__arr.length === 0; }
  size() { return this.__arr.length; }
  iterator() { let i = 0; const a = this.__arr; return { hasNext: () => i < a.length, next: () => a[i++] }; }
  forEach(fn) { for (const e of this.__arr) fn(e); }
  stream() { return this.__arr[Symbol.iterator](); }
  toArray() { return [...this.__arr]; }
  clear() { this.__arr = []; }
  retainAll(c) {
    const set = c instanceof Set ? c : new Set(c);
    const before = this.__arr.length;
    this.__arr = this.__arr.filter((e) => set.has(e));
    return this.__arr.length !== before;
  }
}

export default Collection;
