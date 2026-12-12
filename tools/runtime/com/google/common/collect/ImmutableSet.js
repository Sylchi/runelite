/** com.google.common.collect.ImmutableSet — build-once set (delegating). */
class UnsupportedOperationError extends Error {
  constructor(msg) { super(msg); this.name = 'UnsupportedOperationException'; }
}
import { streamOf } from '../../../../java/util/stream/Stream.js';

export class ImmutableSet {
  constructor(items = []) {
    this.__s = new Set(items);
  }

  static builder() { return new Builder(); }
  static copyOf(items) { return new ImmutableSet(items); }
  static of_(...items) { return new ImmutableSet(items.flat ? items.flat() : items); }
  static of(...items) { return new ImmutableSet(items.flat ? items.flat() : items); }

  has(x) { return this.__s.has(x); }
  contains(x) { return this.__s.has(x); }
  add(x) { throw new UnsupportedOperationError('immutable set'); }
  remove(x) { throw new UnsupportedOperationError('immutable set'); }
  delete(x) { throw new UnsupportedOperationError('immutable set'); }
  clear() { throw new UnsupportedOperationError('immutable set'); }

  forEach(f) { this.__s.forEach(f); }
  stream() { return streamOf(this.__s); }
  size() { return this.__s.size; }
  isEmpty() { return this.__s.size === 0; }
  iterator() { return this.__s[Symbol.iterator](); }
  values() { return this.__s[Symbol.iterator](); }
  keys() { return this.__s[Symbol.iterator](); }
  entries() { return this.__s[Symbol.iterator](); }
  toArray() { return [...this.__s]; }
  toString() { return this.__s.size ? [...this.__s].join(', ') : '[]'; }
  equals(o) { return o instanceof ImmutableSet && o.__s.size === this.__s.size && [...this.__s].every((x) => o.has(x)); }
  [Symbol.iterator]() { return this.__s[Symbol.iterator](); }
}

class Builder {
  constructor() { this.items = []; }
  add(x) { this.items.push(x); return this; }
  addAll(c) { for (const x of c) this.add(x); return this; }
  build() { return new ImmutableSet(this.items); }
  buildOrThrow() { return this.build(); }
}

export default ImmutableSet;