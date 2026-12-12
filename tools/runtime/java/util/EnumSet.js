/** java.util.EnumSet — a Set of enum constants of one enum class. */

export class EnumSet {
  constructor(items) {
    this.items = new Set(items || []);
  }

  /** Java: of(E e, E... others). The port renames `of` to `of_`. */
  static of(...args) {
    const s = new EnumSet();
    for (const e of args) if (e !== null && e !== undefined) s.items.add(e);
    return s;
  }

  static of_(...args) { return EnumSet.of(...args); }

  static allOf(e) {
    const s = new EnumSet();
    if (e && e.values) for (const v of e.values()) s.items.add(v);
    return s;
  }

  static noneOf(e) { return new EnumSet([]); }

  static complementOf(s) {
    const all = EnumSet.allOf(s.items.values().next().value.constructor);
    for (const v of s.items) all.items.delete(v);
    return all;
  }

  static copyOf(s) { return new EnumSet(s.items || s); }

  add(e) { this.items.add(e); return true; }
  remove(e) { return this.items.delete(e); }
  contains(e) { return this.items.has(e); }
  clear() { this.items.clear(); }
  isEmpty() { return this.items.size === 0; }
  size() { return this.items.size; }
  containsAll(other) {
    for (const e of other.items || other) if (!this.items.has(e)) return false;
    return true;
  }

  iterator() {
    let i = -1;
    const a = [...this.items];
    return {
      hasNext: () => i + 1 < a.length,
      next: () => a[++i],
      remove: () => { if (i >= 0) this.items.delete(a[i]); },
    };
  }

  toArray() { return [...this.items]; }

  forEach(fn) { for (const e of this.items) fn(e); }

  equals(o) {
    if (!(o instanceof EnumSet)) return false;
    if (this.items.size !== o.items.size) return false;
    for (const e of this.items) if (!o.items.has(e)) return false;
    return true;
  }

  toString() { return [...this.items].map(String).join(', '); }
}

export const EnumSet_ = EnumSet;
export { EnumSet as default };