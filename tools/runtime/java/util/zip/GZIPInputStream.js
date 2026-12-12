/** java.util.zip.GZIPInputStream — hand-written over node:zlib (gunzip). */
import { gunzipSync } from 'node:zlib';
import { InputStream } from '../../io/InputStream.js';

export class GZIPInputStream extends InputStream {
  constructor(in_) {
    super();
    // Read all available input and decompress eagerly.
    let chunks = [];
    let c;
    // Consume the underlying stream fully.
    const all = [];
    while ((c = in_.read()) !== -1) all.push(c);
    let data = Buffer.alloc(0);
    try { data = gunzipSync(Buffer.from(all)); } catch { data = Buffer.alloc(0); }
    this.__buf = data;
    this.__pos = 0;
  }
  read() { return this.__pos < this.__buf.length ? this.__buf[this.__pos++] : -1; }
  readBytes(b, off, len) {
    const n = Math.min(len, this.__buf.length - this.__pos);
    if (b === undefined) { const r = this.__buf.slice(this.__pos, this.__pos + n); this.__pos += n; return r; }
    for (let i = 0; i < n; i++) b[off + i] = this.__buf[this.__pos + i];
    this.__pos += n;
    return n;
  }
  available() { return this.__buf.length - this.__pos; }
  skip(n) { this.__pos = Math.min(this.__buf.length, this.__pos + n); return n; }
  close() { /* underlying closed by caller */ }
}
export default GZIPInputStream;
