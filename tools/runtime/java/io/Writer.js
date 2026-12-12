/** java.io.Writer — hand-written. */
export class Writer {
  constructor() { this.__closed = false; }
  write(c) { this.__buf = (this.__buf || '') + (typeof c === 'string' ? c : String.fromCharCode(c)); }
  append(c) { return this.write(c); }
  flush() {}
  close() { this.__closed = true; }
}
export default Writer;
