/** java.nio.file.Path — path handle backed by a string. */
export class Path {
  constructor(p) { this.p = String(p); }
  static of(...parts) { return new Path(parts.join('/')); }
  toString() { return this.p; }
  getFileName() { return this.p.split('/').pop(); }
  getNameCount() { return this.p.split('/').filter(Boolean).length; }
  getName(i) { return this.p.split('/').filter(Boolean)[i]; }
  getParent() { const d = this.p.slice(0, this.p.lastIndexOf('/')); return d ? new Path(d) : null; }
  resolve(other) { return new Path(this.p + '/' + String(other)); }
  resolveSibling(other) { const d = this.p.slice(0, this.p.lastIndexOf('/')); return new Path(d + '/' + String(other)); }
  sibling(other) { const d = this.p.slice(0, this.p.lastIndexOf('/')); return new Path(d + '/' + String(other)); }
  relativize() { return new Path(this.p); }
  startsWith(pre) { return this.p.startsWith(String(pre)); }
  endsWith(suf) { return this.p.endsWith(String(suf)); }
  subpath(a, b) { return new Path(this.p.split('/').slice(a, b).join('/')); }
  toFile() { return { path: this.p, toString: () => this.p }; }
  toUri() { return { toString: () => `file://${this.p}` }; }
  toAbsolutePath() { return this; }
  normalize() { return this; }
  equals(o) { return o && String(o) === this.p; }
  [Symbol.for('nodejs.util.inspect.custom')]() { return this.p; }
}
export default Path;
