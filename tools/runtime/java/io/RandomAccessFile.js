/** java.io.RandomAccessFile — hand-written over the Mongo-backed VFS. */
import { read as vfsRead, write as vfsWrite } from './vfs.js';

export class RandomAccessFile {
  constructor(file, mode) {
    this.path = typeof file === 'string' ? file : (file && file.path) || '';
    this.mode = mode || 'r';
    const existing = vfsRead(this.path);
    // Java modes: r (read), rw/rwd (read/write, create if missing, no truncate),
    // rws/rwd (truncate on open), w/ww (write-only, truncate).
    this.truncate = this.mode === 'r' ? false : this.mode[0] === 'w' || this.mode.includes('ws');
    this.data = this.truncate ? new Uint8Array(0) : (existing || new Uint8Array(0));
    this.dirty = false;
    this.pos = 0;
    this.closed = false;
  }
  __grow(n) {
    if (this.pos + n <= this.data.length) return;
    const next = new Uint8Array(Math.max(this.pos + n, this.data.length * 2, 64));
    next.set(this.data);
    this.data = next;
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
  readByte() { return this.read(); }
  readShort() { const v = this.readByte(); return (v << 24) >> 24; }
  readInt() {
    if (this.pos + 4 > this.data.length) { this.pos = this.data.length; return 0; }
    const b = this.data;
    const v = ((b[this.pos] << 24) | (b[this.pos + 1] << 16) | (b[this.pos + 2] << 8) | b[this.pos + 3]) | 0;
    this.pos += 4;
    return v;
  }
  readLong() { const lo = this.readInt(), hi = this.readInt(); return hi * 4294967296 + (lo >>> 0); }
  write(b) {
    if (typeof b === 'number') { this.__grow(this.pos + 1); this.data[this.pos++] = b & 0xff; this.dirty = true; }
    else if (b && b.length !== undefined) { this.__grow(this.pos + b.length); this.data.set(b, this.pos); this.pos += b.length; this.dirty = true; }
  }
  writeByte(b) { this.write(b); }
  writeInt(v) {
    this.__grow(this.pos + 4);
    this.data[this.pos] = (v >> 24) & 0xff;
    this.data[this.pos + 1] = (v >> 16) & 0xff;
    this.data[this.pos + 2] = (v >> 8) & 0xff;
    this.data[this.pos + 3] = v & 0xff;
    this.pos += 4;
    this.dirty = true;
  }
  writeLong(v) { this.writeInt(Math.floor(v / 4294967296)); this.writeInt(v % 4294967296); }
  seek(pos) { this.pos = pos; }
  getFilePointer() { return this.pos; }
  length() { return this.data.length; }
  setLength(len) {
    if (len === this.data.length) return;
    const next = new Uint8Array(len);
    next.set(this.data.slice(0, Math.min(len, this.data.length)));
    this.data = next;
    this.dirty = true;
  }
  available() { return Math.max(0, this.data.length - this.pos); }
  skip(n) { this.pos += n; return n; }
  close() {
    if (this.closed) return;
    this.closed = true;
    if (this.mode[0] !== 'r' || this.dirty) vfsWrite(this.path, this.data);
  }
  getChannel() { return null; }
}
export default RandomAccessFile;