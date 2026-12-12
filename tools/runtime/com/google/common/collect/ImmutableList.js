/** com.google.common.collect.ImmutableList — array-backed immutable list. */
import { streamOf } from '../../../../java/util/stream/Stream.js';

export class ImmutableList extends Array {
  static of_(...items) { return ImmutableList.from(items); }
  static of(...items) { return items.length === 1 && Array.isArray(items[0]) ? ImmutableList.from(items[0]) : ImmutableList.from(items); }
  static from(iterable) {
    const l = new ImmutableList();
    for (const x of iterable) l.push(x);
    return l;
  }
  static copyOf(iterable) { return ImmutableList.from(iterable); }
  static builder() { return new ImmutableListBuilder(); }
  copyOf_() { return ImmutableList.from(this); }
  asList() { return this; }
  toImmutableList() { return this; }
  reverse() { return ImmutableList.from([...this].reverse()); }
  immutableOrEmpty() { return this; }
  stream() { return streamOf([...this]); }
  static get copy() { return ImmutableList; }
}
export class ImmutableListBuilder {
  constructor() { this.items = []; }
  add(x) { this.items.push(x); return this; }
  addAll(iterable) { for (const x of iterable) this.items.push(x); return this; }
  build() { return ImmutableList.from(this.items); }
  buildAscending(p) { return ImmutableList.from([...this.items].sort((a, b) => p.compare(a, b))); }
  buildOrEmpty() { return this.build(); }
}
export default ImmutableList;
