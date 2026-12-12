/** java.util.LinkedList — hand-written doubly-linked list with queue/deque ops. */

export class LinkedList {
  constructor() { this.head = null; this.tail = null; this.count = 0; }

  add(e) {
    const node = { value: e, prev: this.tail, next: null };
    if (this.tail) this.tail.next = node; else this.head = node;
    this.tail = node;
    this.count++;
    return true;
  }

  addFirst(e) {
    const node = { value: e, prev: null, next: this.head };
    if (this.head) this.head.prev = node; else this.tail = node;
    this.head = node;
    this.count++;
  }

  addLast(e) { this.add(e); }

  addIndex(i, e) {
    if (i === this.count) return this.add(e);
    let node = this.head;
    for (let j = 0; j < i - 1; j++) node = node.next;
    const newNode = { value: e, prev: node, next: node.next };
    node.next.prev = newNode;
    node.next = newNode;
    this.count++;
  }

  get(i) {
    let node = i < this.count / 2 ? this.head : this.tail;
    if (i < this.count / 2) { for (let j = 0; j < i; j++) node = node.next; }
    else { for (let j = this.count - 1; j > i; j--) node = node.prev; }
    return node.value;
  }

  set(i, e) { this.get(i); let node = this.head; for (let j = 0; j < i; j++) node = node.next; node.value = e; }

  remove(i) {
    let node = this.head;
    for (let j = 0; j < i; j++) node = node.next;
    return this.unlink(node);
  }

  unlink(node) {
    if (node.prev) node.prev.next = node.next; else this.head = node.next;
    if (node.next) node.next.prev = node.prev; else this.tail = node.prev;
    this.count--;
    return node.value;
  }

  removeFirst() { return this.head ? this.unlink(this.head) : null; }
  removeLast() { return this.tail ? this.unlink(this.tail) : null; }

  getFirst() { return this.head ? this.head.value : null; }
  getLast() { return this.tail ? this.tail.value : null; }

  peek() { return this.getFirst(); }
  peekFirst() { return this.getFirst(); }
  peekLast() { return this.getLast(); }

  element() { return this.getFirst(); }
  poll() { return this.removeFirst(); }

  offer(e) { this.add(e); return true; }
  offerFirst(e) { this.addFirst(e); return true; }
  offerLast(e) { this.add(e); return true; }

  contains(e) { for (let n = this.head; n; n = n.next) if (n.value === e) return true; return false; }

  indexOf(e) { let i = 0; for (let n = this.head; n; n = n.next, i++) if (n.value === e) return i; return -1; }

  isEmpty() { return this.count === 0; }
  size() { return this.count; }

  clear() { this.head = null; this.tail = null; this.count = 0; }

  iterator() {
    const list = this;
    let i = 0;
    return {
      hasNext() { return i < list.count; },
      next() { return list.get(i++); },
      remove() { list.remove(--i); },
      [Symbol.iterator]() { return this; },
    };
  }

  forEach(fn) { let i = 0; for (let n = this.head; n; n = n.next, i++) fn(n.value, i); }

  toArray() { const out = []; for (let n = this.head; n; n = n.next) out.push(n.value); return out; }

  toString() { return this.toArray().map(String).join(', '); }
}