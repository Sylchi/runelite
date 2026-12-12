/** java.util.zip.GZIPOutputStream — hand-written over node:zlib (gzip). */
import { gzipSync } from 'node:zlib';
import { OutputStream } from '../../io/OutputStream.js';

export class GZIPOutputStream extends OutputStream {
  constructor(out) {
    super();
    this.out = out;
    this.__chunks = [];
    this.closed = false;
  }
  write(b) {
    if (typeof b === 'number') this.__chunks.push(Buffer.from([b & 0xff]));
    else if (b && b.length !== undefined) this.__chunks.push(Buffer.from(b.buffer ? b.buffer.slice(b.byteOffset, b.byteOffset + b.length) : b));
  }
  writeBytes(b, off, len) { this.__chunks.push(Buffer.from(b.buffer ? b.buffer.slice(b.byteOffset + off, b.byteOffset + off + len) : b.slice(off, off + len))); }
  finish() {
    if (this.__chunks.length) {
      const gz = gzipSync(Buffer.concat(this.__chunks));
      this.out.write(gz);
      this.__chunks = [];
    }
    this.out.flush && this.out.flush();
  }
  close() { if (!this.closed) { this.finish(); this.out.close && this.out.close(); this.closed = true; } }
}
export default GZIPOutputStream;
