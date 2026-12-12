/** java.io.FileInputStream — hand-written over the Mongo-backed VFS. */
import { read as vfsRead } from './vfs.js';

export class FileInputStream {
  constructor(file) {
    this.path = typeof file === 'string' ? file : (file && file.path) || '';
    this.data = vfsRead(this.path) || new Uint8Array(0);
    this.pos = 0;
    this.closed = false;
  }
  read() { if (this.pos >= this.data.length) return -1; return this.data[this.pos++]; }
  readBytes(b, off, len) {
    if (b === undefined) {
      const n = Math.min(len, this.available());
      const r = this.data.slice(this.pos, this.pos + n);
      this.pos += n;
      return r;
    }
    const n = Math.min(len, this.available());
    b.set(this.data.slice(this.pos, this.pos + n), off);
    this.pos += n;
    return n;
  }
  available() { return Math.max(0, this.data.length - this.pos); }
  skip(n) { this.pos += n; return n; }
  close() { this.closed = true; }
  getFD() { return this.path; }
}
export default FileInputStream;