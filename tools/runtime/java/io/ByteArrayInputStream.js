/** java.io.ByteArrayInputStream — hand-written over a Uint8Array. */
import { InputStream } from './InputStream.js';
export class ByteArrayInputStream extends InputStream {
  constructor(buf) {
    super();
    this.buf = buf instanceof Uint8Array ? buf : (buf ? Uint8Array.from(buf) : new Uint8Array(0));
    this.pos = 0;
    this.marked = 0;
    this.closed = false;
  }
  read() { return this.pos < this.buf.length ? this.buf[this.pos++] : -1; }
  readBytes(b, off, len) {
    if (b === undefined) { const n = this.buf.length - this.pos; const r = this.buf.slice(this.pos); this.pos += n; return r; }
    const n = Math.min(len, this.buf.length - this.pos);
    b.set(this.buf.slice(this.pos, this.pos + n), off);
    this.pos += n;
    return n;
  }
  readAt(off, len) { return this.buf.slice(off, off + len); }
  available() { return this.buf.length - this.pos; }
  skip(n) { this.pos = Math.min(this.buf.length, this.pos + n); return n; }
  mark(n) { this.marked = this.pos; }
  reset() { this.pos = this.marked; }
  close() { this.closed = true; }
}

export default ByteArrayInputStream;
