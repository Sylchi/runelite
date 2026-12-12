/** java.util.concurrent.ConcurrentLinkedQueue — thread-safe-ish FIFO queue. */
export class ConcurrentLinkedQueue {
  constructor(items = []) { this.a = [...items]; }
  static of_(...items) { return new ConcurrentLinkedQueue(items.flat ? items.flat() : items); }
  add(e) { this.a.push(e); return true; }
  offer(e) { this.a.push(e); return true; }
  put(e) { this.a.push(e); }
  poll() { return this.a.shift(); }
  peek() { return this.a[0]; }
  element() { if (!this.a.length) throw new Error('queue is empty'); return this.a[0]; }
  remove() { const e = this.a.shift(); if (e === undefined) throw new Error('queue is empty'); return e; }
  remove_(o) { const i = this.a.indexOf(o); if (i < 0) return false; this.a.splice(i, 1); return true; }
  contains(o) { return this.a.includes(o); }
  isEmpty() { return this.a.length === 0; }
  size() { return this.a.length; }
  iterator() { let i = 0; const a = this.a; return { next() { return i < a.length ? { done: false, value: a[i++] } : { done: true }; }, hasNext: () => i < a.length, [Symbol.iterator]() { return this; } }; }
  forEach(f) { this.a.forEach(f); }
  stream() { return this.a.stream(); }
  toArray() { return [...this.a]; }
  clear() { this.a = []; }
  [Symbol.iterator]() { return this.a[Symbol.iterator](); }
}
export default ConcurrentLinkedQueue;
