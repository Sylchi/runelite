/** com.google.common.collect.ImmutableMap — build-once map. */
class UnsupportedOperationException extends Error {
  constructor(msg) { super(msg); this.name = 'UnsupportedOperationException'; }
}

export class ImmutableMap extends Map {
  constructor(entries = []) {
    super();
    for (const [k, v] of entries) Map.prototype.set.call(this, k, v);
    this.__frozen = true;
  }
  static builder() { return new Builder(); }
  static of_(...entries) { return new ImmutableMap(entries); }
  static of(...entries) { return new ImmutableMap(entries); }
  set(k, v) { if (this.__frozen) throw new UnsupportedOperationException('immutable map'); Map.prototype.set.call(this, k, v); }
  delete(k) { throw new UnsupportedOperationException('immutable map'); }
  clear() { throw new UnsupportedOperationException('immutable map'); }
}
export class Builder {
  constructor() { this.entries = []; }
  put(k, v) { this.entries.push([k, v]); return this; }
  putAll(m) { for (const [k, v] of m) this.put(k, v); return this; }
  remove(k) { return this; }
  build() { return new ImmutableMap(this.entries); }
  buildOrThrow() { return this.build(); }
}
ImmutableMap.Builder = Builder;
export default ImmutableMap;
