/** com.google.common.base.Splitter — hand-written subset. */
export class Splitter {
  constructor(sep, opts = {}) {
    this.sep = sep;
    this.omitEmpty = !!opts.omitEmpty;
    this.trim = !!opts.trim;
    this.limit = opts.limit ?? 0;
  }
  /** Java: Splitter.on(sep) / onPattern(re) are static factories. */
  static on(sep) { return new Splitter(sep); }
  static onPattern(re) { return new Splitter(new RegExp(re)); }

  on(sep) { return new Splitter(sep, { omitEmpty: this.omitEmpty, trim: this.trim, limit: this.limit }); }
  onPattern(re) { return new Splitter(new RegExp(re), { omitEmpty: this.omitEmpty, trim: this.trim, limit: this.limit }); }
  omitEmptyStrings() { return new Splitter(this.sep, { omitEmpty: true, trim: this.trim, limit: this.limit }); }
  trimResults() { return new Splitter(this.sep, { omitEmpty: this.omitEmpty, trim: true, limit: this.limit }); }
  limit(n) { return new Splitter(this.sep, { omitEmpty: this.omitEmpty, trim: this.trim, limit: n }); }
  trailingEmptyStrings() { return this; } // default behavior kept

  __split(s) {
    s = String(s);
    if (s === '') return [];
    const parts = this.sep instanceof RegExp ? s.split(this.sep) : s.split(this.sep);
    if (this.trim) for (let i = 0; i < parts.length; i++) parts[i] = parts[i].trim();
    if (this.omitEmpty) return parts.filter((p) => p !== '');
    if (this.limit > 0) {
      const kept = parts.slice(0, this.limit - 1);
      kept.push(parts.slice(this.limit - 1).join(typeof this.sep === 'string' ? this.sep : ''));
      return kept;
    }
    return parts;
  }

  split(s) { return this.__split(s); }
  splitToList(s) { return this.__split(s); }
  splitIterable(s) { return this.__split(s); }
  splitToIterable(s) { return this.__split(s); }
}

export const Splitter_ = Splitter;
export default Splitter;