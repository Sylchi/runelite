/**
 * java.util.stream — minimal Stream/IntStream for the ported code.
 * Loading this module patches Array.prototype.stream (Java-style).
 */

class JavaStream {
  constructor(iterable) {
    this.__src = iterable instanceof JavaStream ? iterable.__src : iterable[Symbol.iterator]();
    this.__done = false;
  }
  __next() { return this.__src.next(); }
  filter(p) {
    const src = this.__src;
    const self = this;
    const it = {
      next() {
        for (;;) {
          const r = src.next();
          if (r.done) return r;
          if (p(r.value)) return r;
        }
      },
      [Symbol.iterator]() { return it; },
    };
    const s = new JavaStream([]);
    s.__src = it;
    return s;
  }
  map(f) {
    const src = this.__src;
    const it = {
      next() { const r = src.next(); return r.done ? r : { done: false, value: f(r.value) }; },
      [Symbol.iterator]() { return it; },
    };
    const s = new JavaStream([]);
    s.__src = it;
    return s;
  }
  flatMap(f) {
    const src = this.__src;
    let cur = null;
    const it = {
      next() {
        for (;;) {
          if (cur) { const r = cur.next(); if (!r.done) return r; cur = null; }
          const r = src.next();
          if (r.done) return r;
          cur = f(r.value)[Symbol.iterator]();
        }
      },
      [Symbol.iterator]() { return it; },
    };
    const s = new JavaStream([]);
    s.__src = it;
    return s;
  }
  distinct() {
    const src = this.__src;
    const seen = new Set();
    const it = {
      next() {
        for (;;) {
          const r = src.next();
          if (r.done) return r;
          if (!seen.has(r.value)) { seen.add(r.value); return r; }
        }
      },
      [Symbol.iterator]() { return it; },
    };
    const s = new JavaStream([]);
    s.__src = it;
    return s;
  }
  sorted(cmp) {
    const arr = [...this.__src];
    if (cmp) arr.sort((a, b) => (cmp.compare ? cmp.compare(a, b) : cmp(a, b)));
    else arr.sort();
    const s = new JavaStream([]);
    s.__src = arr[Symbol.iterator]();
    return s;
  }
  limit(n) {
    const src = this.__src;
    let left = n;
    const it = {
      next() { if (left-- <= 0) return { done: true }; const r = src.next(); return r.done ? r : r; },
      [Symbol.iterator]() { return it; },
    };
    const s = new JavaStream([]);
    s.__src = it;
    return s;
  }
  skip(n) {
    const src = this.__src;
    for (let i = 0; i < n; i++) { const r = src.next(); if (r.done) break; }
    return this;
  }
  peek(f) {
    const src = this.__src;
    const it = {
      next() { const r = src.next(); if (!r.done) f(r.value); return r; },
      [Symbol.iterator]() { return it; },
    };
    const s = new JavaStream([]);
    s.__src = it;
    return s;
  }
  anyMatch(p) { for (const r of this) if (p(r)) return true; return false; }
  allMatch(p) { for (const r of this) if (!p(r)) return false; return true; }
  noneMatch(p) { for (const r of this) if (p(r)) return false; return true; }
  count() { let n = 0; for (const _ of this) n++; return n; }
  forEach(f) { for (const r of this) f(r); }
  // Java: reduce(BinaryOperator) -> Optional<T>.
  reduce(bin) {
    let acc; let first = true;
    for (const r of this) { if (first) { acc = r; first = false; } else acc = bin(acc, r); }
    return first ? optionalEmpty() : optionalOf(acc);
  }
  findFirst() { for (const r of this) return r; return undefined; }
  toArray() { return [...this.__src]; }
  collect(collector) { return collector.accumulate ? collector.accumulate(this) : [...this.__src]; }
  mapToInt(f) { return new IntStream(this.map(f)); }
  mapToLong(f) { return new IntStream(this.map(f)); }
  mapToDouble(f) { return new IntStream(this.map(f)); }
  [Symbol.iterator]() { return this.__src; }
}

class IntStream {
  constructor(stream) { this.__s = stream; }
  sum() { let s = 0; for (const v of this.__s) s += v; return s; }
  average() { let s = 0, n = 0; for (const v of this.__s) { s += v; n++; } return n ? s / n : 0; }
  count() { return this.__s.count(); }
  min() { let m; for (const v of this.__s) if (m === undefined || v < m) m = v; return m; }
  max() { let m; for (const v of this.__s) if (m === undefined || v > m) m = v; return m; }
  toArray() { return this.__s.toArray(); }
  asDoubleStream() { return this; }
  summaryStatistics() { const a = this.__s.toArray(); return { getMin: () => Math.min(...a), getMax: () => Math.max(...a), getAverage: () => a.reduce((x, y) => x + y, 0) / a.length, getCount: () => a.length }; }
}

/** java.util.Optional stand-in (the port calls .get_()). */
function optionalOf(v) {
  return {
    isPresent: () => true,
    isEmpty: () => false,
    get_() { return v; },
    orElse(d) { return v; },
    orElseGet(fn) { return v; },
    map(fn) { return optionalOf(fn(v)); },
  };
}
function optionalEmpty() {
  return {
    isPresent: () => false,
    isEmpty: () => true,
    get_() { throw new Error('Optional.get on empty'); },
    orElse(d) { return d; },
    orElseGet(fn) { return fn(); },
    map() { return optionalEmpty(); },
  };
}

/** Wrap any iterable/array as a Java-style stream. */
export function streamOf(x) {
  if (x instanceof JavaStream) return x;
  if (Array.isArray(x) || typeof x[Symbol.iterator] === 'function') return new JavaStream(x);
  throw new TypeError('not iterable: ' + x);
}

// Java statics on Stream: of(T...), concat(a, b), empty().
JavaStream.of = function (...args) { return streamOf(args); };
JavaStream.of_ = function (...args) { return streamOf(args); };
JavaStream.empty = function () { return new JavaStream([]); };
JavaStream.concat = function (a, b) {
  const s = new JavaStream([]);
  s.__src = (function* () { yield* streamOf(a); yield* streamOf(b); })();
  return s;
};

if (!Array.prototype.stream) {
  Object.defineProperty(Array.prototype, 'stream', {
    value: function () { return streamOf(this); },
    writable: true, configurable: true, enumerable: false,
  });
}

export { JavaStream as Stream, IntStream };
export default JavaStream;