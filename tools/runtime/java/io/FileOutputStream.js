/** java.io.FileOutputStream — hand-written over the Mongo-backed VFS. */
import { write as vfsWrite } from './vfs.js';

export class FileOutputStream {
  constructor(file, append) {
    this.path = typeof file === 'string' ? file : (file && file.path) || '';
    this.append = !!append;
    this.data = new Uint8Array(0); // Java semantics: truncates unless appending
    this.pos = 0;
    this.closed = false;
  }
  __grow(n) {
    if (this.pos + n <= this.data.length) return;
    const next = new Uint8Array(Math.max(this.pos + n, this.data.length * 2, 64));
    next.set(this.data);
    this.data = next;
  }
  write(b) {
    if (typeof b === 'number') { this.__grow(this.pos + 1); this.data[this.pos++] = b & 0xff; }
    else if (b && b.length !== undefined) { this.__grow(this.pos + b.length); this.data.set(b, this.pos); this.pos += b.length; }
  }
  writeBytes(b, off, len) { this.write(b.slice ? b.slice(off, off + len) : b); }
  close() {
    if (this.closed) return;
    this.closed = true;
    vfsWrite(this.path, this.data, { append: this.append });
  }
  getFD() { return this.path; }
}
export default FileOutputStream;