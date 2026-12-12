/** java.util.zip.Inflater — hand-written: inflate. */
import { inflateSync } from 'node:zlib';
export class Inflater {
  constructor() { this.__done = false; }
  setInput(b) { this.__in = b; }
  inflate(b, off, len) {
    if (!this.__done) {
      this.__out = inflateSync(Buffer.from(this.__in || []));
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
export default Inflater;
