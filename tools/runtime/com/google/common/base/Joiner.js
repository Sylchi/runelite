/** com.google.common.base.Joiner — hand-written subset. */
export class Joiner {
  constructor(sep, opts = {}) {
    this.sep = sep;
    // Privately named: a public field would shadow the skipNulls() method.
    this.__skipNulls = !!opts.skipNulls;
    this.__nullString = opts.nullString;
  }
  static on(sep) { return new Joiner(sep); }
  static onChar(c) { return new Joiner(String.fromCharCode(c)); }
  static joiner() { return new Joiner(''); }
  joiner(sep) { return new Joiner(sep === undefined ? this.sep : sep); }
  skipNulls() { return new Joiner(this.sep, { skipNulls: true, nullString: this.__nullString }); }
  useForNull(s) { return new Joiner(this.sep, { nullString: s }); }

  __iterable(it) {
    if (Array.isArray(it)) return it;
    if (it && typeof it[Symbol.iterator] === 'function') return [...it];
    return [it];
  }

  join(...args) {
    // join(iterable) or join(a, b, c, ...)
    const parts = args.length === 1 ? this.__iterable(args[0]) : args;
    const out = [];
    for (const p of parts) {
      if (p === null || p === undefined) {
        if (this.__skipNulls) continue;
        if (this.__nullString !== undefined) { out.push(this.__nullString); continue; }
        throw new TypeError('null value in Joiner.join (use skipNulls or useForNull)');
      }
      out.push(String(p));
    }
    return out.join(this.sep);
  }

  /** Fluent form: Joiner.on(',').joiner().add(x).add(y).join() */
  joiner() {
    const j = this;
    const parts = [];
    return {
      add(x) { parts.push(x); return this; },
      addAll(c) { for (const p of j.__iterable(c)) parts.push(p); return this; },
      join() { return j.join(parts); },
      toString() { return j.join(parts); },
    };
  }
}

export default Joiner;