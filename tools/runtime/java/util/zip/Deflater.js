/** java.util.zip.Deflater — hand-written: compression constants + deflate. */
import { deflateSync } from 'node:zlib';
export const DEFLATED = 8;
export const DEFAULT = -1;
export const BEST_SPEED = 0;
export const BEST_COMPRESSION = 9;
export const NO_COMPRESSION = 0;
export class Deflater {
  constructor(level) { this.level = level === undefined ? DEFAULT : level; this.finished = false; }
  setInput(b) { this.__in = b; }
  deflate(b, off, len) {
    if (!this.__done) {
      this.__out = deflateSync(Buffer.from(this.__in || []));
      this.__done = true;
      this.__pos = 0;
    }
    const n = Math.min(len, this.__out.length - this.__pos);
    for (let i = 0; i < n; i++) b[off + i] = this.__out[this.__pos + i];
    this.__pos += n;
    return n;
  }
  needsInput() { return !this.__done; }
  needsOutput() { return this.__pos < (this.__out ? this.__out.length : 0); }
  finished() { return this.__done; }
  reset() { this.__in = null; this.__done = false; }
  end() { this.reset(); }
}
// Java static constants live on the class: Deflater.DEFLATED, etc.
Deflater.DEFLATED = DEFLATED;
Deflater.DEFAULT = DEFAULT;
Deflater.BEST_SPEED = BEST_SPEED;
Deflater.BEST_COMPRESSION = BEST_COMPRESSION;
Deflater.NO_COMPRESSION = NO_COMPRESSION;
export default Deflater;
