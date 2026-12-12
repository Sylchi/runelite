/** java.lang.StringBuilder — hand-written. */
export class StringBuilder {
  constructor(init) {
    this.__s = init === undefined ? '' : String(init);
  }
  static valueOf(v) {
    if (v === null || v === undefined) return 'null';
    if (typeof v === 'string') return v;
    if (Array.isArray(v)) return v.join('');
    return String(v);
  }
  append(v) {
    if (v !== null && v !== undefined) this.__s += typeof v === 'string' ? v : String(v);
    return this;
  }
  appendCodePoint(cp) { this.__s += String.fromCodePoint(cp); return this; }
  insert(offset, v) {
    const s = this.__s;
    const cut = Math.max(0, Math.min(offset, s.length));
    this.__s = s.slice(0, cut) + (v === null || v === undefined ? '' : String(v)) + s.slice(cut);
    return this;
  }
  delete(start, end) {
    const s = this.__s;
    this.__s = s.slice(0, start) + s.slice(end === undefined ? s.length : end);
    return this;
  }
  deleteCharAt(index) { return this.delete(index, index + 1); }
  reverse() { this.__s = [...this.__s].reverse().join(''); return this; }
  charAt(index) { return this.__s.charAt(index); }
  setCharAt(index, ch) { this.__s = this.__s.slice(0, index) + ch + this.__s.slice(index + 1); }
  length() { return this.__s.length; }
  isEmpty() { return this.__s.length === 0; }
  substring(start, end) { return this.__s.substring(start, end); }
  indexOf(v) { return this.__s.indexOf(String(v)); }
  lastIndexOf(v) { return this.__s.lastIndexOf(String(v)); }
  toString() { return this.__s; }
  setLength(newLength) {
    if (newLength < this.__s.length) this.__s = this.__s.slice(0, newLength);
    else if (newLength > this.__s.length) this.__s += '\0'.repeat(newLength - this.__s.length);
  }
  codePointCount(start, end) { return [...this.__s.slice(start, end)].length; }
  getChars(start, end, dest) { for (let i = start; i < end; i++) dest[i - start] = this.__s.charCodeAt(i); }
}
export default StringBuilder;
