/** java.util.Collections — hand-written static collection helpers. */

import { ArrayList } from './ArrayList.js';
import { keyOf } from './HashMap.js';

/** A Set backed by any map with has/set/delete/size/clear (Java's SetFromMap). */
class SetFromMap {
  constructor(map) { this.m = map; }
  add(e) {
    const k = keyOf(e);
    if (this.m.has(k)) return false;
    this.m.set(k, Boolean.FALSE);
    return true;
  }
  remove(e) { return this.m.delete(keyOf(e)); }
  contains(e) { return this.m.has(keyOf(e)); }
  clear() { this.m.clear(); }
  isEmpty() { return this.m.size() === 0; }
  size() { return this.m.size(); }
  containsAll(other) {
    for (const e of other) if (!this.contains(e)) return false;
    return true;
  }
  addAll(other) { let changed = false; for (const e of other) if (this.add(e)) changed = true; return changed; }
  iterator() {
    let it = null;
    return {
      hasNext: () => { if (!it) it = this.m.keySet()[Symbol.iterator](); const n = it.next(); it = null; this._next = n; return !n.done; },
      next: () => { if (this._next && this._next.done) this._next = null; if (this._next) { const v = this._next.value; this._next = null; return v; } return it.next().value; },
      remove() {},
    };
  }
  toArray() {
    const a = [];
    for (const e of this.m.keySet()) a.push(e);
    return a;
  }
  forEach(fn) { for (const e of this.m.keySet()) fn(e); }
  toString() { return this.toArray().map(String).join(', '); }
}

function wrapReadOnly(arr) {
  // Return a frozen-ish array that supports Java List read methods.
  const a = arr.slice ? arr.slice() : Array.from(arr);
  a.add = (e) => { a.push(e); return true; };
  a.addAll = (c) => { for (const e of c) a.push(e); return true; };
  a.remove = (e) => { const i = a.indexOf(e); if (i >= 0) { a.splice(i, 1); return true; } return false; };
  a.contains = (e) => a.indexOf(e) >= 0;
  a.size = () => a.length;
  a.isEmpty = () => a.length === 0;
  a.iterator = () => a[Symbol.iterator]();
  a.toArray = () => a.slice();
  return a;
}

export const Collections = {
  emptyList() { return wrapReadOnly([]); },
  emptyMap() { return { size: () => 0, isEmpty: () => true, containsKey: () => false, containsValue: () => false, keySet: () => [], values: () => [], entrySet: () => [], forEach: () => {} }; },
  emptySet() { return wrapReadOnly([]); },

  unmodifiableList(list) { return wrapReadOnly(list.toArray ? list.toArray() : list); },
  unmodifiableCollection(col) { return wrapReadOnly(col.toArray ? col.toArray() : Array.from(col)); },
  unmodifiableMap(map) { return map; },
  unmodifiableSet(set) { return wrapReadOnly(set.toArray ? set.toArray() : Array.from(set)); },
  synchronizedList(list) { return list; },
  synchronizedMap(map) { return map; },

  singleton(e) { return wrapReadOnly([e]); },
  singletonList(e) { return wrapReadOnly([e]); },

  asList(...items) {
    const arr = items.length === 1 && Array.isArray(items[0]) ? items[0] : items;
    return wrapReadOnly(arr);
  },

  sort(list, cmp) {
    // Sort in place, matching Java's void Collections.sort.
    const arr = list.items || (list.toArray ? list.toArray() : list);
    const target = list.items ? list.items : arr;
    target.sort((x, y) => (cmp.compare ? cmp.compare(x, y) : cmp(x, y)));
    if (!list.items && Array.isArray(list)) { list.length = 0; for (const e of target) list.push(e); }
  },

  reverse(list) {
    const target = list.items || (list.toArray ? list.toArray() : list);
    target.reverse();
    if (!list.items && Array.isArray(list)) { list.length = 0; for (const e of target) list.push(e); }
  },

  max(col, cmp) {
    let best;
    let first = true;
    for (const e of (col.toArray ? col.toArray() : col)) {
      if (first || cmp.compare(best, e) < 0) { best = e; first = false; }
    }
    return best;
  },

  min(col, cmp) {
    let best;
    let first = true;
    for (const e of (col.toArray ? col.toArray() : col)) {
      if (first || cmp.compare(e, best) < 0) { best = e; first = false; }
    }
    return best;
  },

  frequency(col, e) { let n = 0; for (const x of (col.toArray ? col.toArray() : col)) if (x === e) n++; return n; },

  fill(list, e) { const a = list.toArray ? list.toArray() : list; a.fill(e); return a; },

  swap(list, i, j) { const a = list.toArray ? list.toArray() : list; const t = a[i]; a[i] = a[j]; a[j] = t; },

  newSetFromMap(map) {
    // Java: a Set whose membership lives in a Map<e, Boolean>. Works with any
    // map exposing has/set/delete/size (Map, HashMap, WeakHashMap, ...).
    return new SetFromMap(map);
  },

  binarySearch(list, e) {
    const a = list.toArray ? list.toArray() : Array.from(list);
    let lo = 0, hi = a.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] === e) return mid;
      if (a[mid] < e) lo = mid + 1; else hi = mid - 1;
    }
    return -(lo + 1);
  },
};