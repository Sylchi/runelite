/** java.io.InputStreamReader — hand-written: decodes bytes to chars (UTF-8). */
import { utf8String } from '../nio/charset/StandardCharsets.js';
export class InputStreamReader {
  constructor(in_) { this.in = in_; this.__pending = ''; }
  read() {
    if (this.__pending.length) { const c = this.__pending.charCodeAt(0); this.__pending = this.__pending.slice(1); return c; }
    const b = this.in.read();
    if (b === -1) return -1;
    this.__pending = String.fromCharCode(b);
    return this.read();
  }
  readChars(buf, off, len) {
    let n = 0;
    while (n < len) { const c = this.read(); if (c === -1) break; buf[off + n] = String.fromCharCode(c); n++; }
    return n;
  }
  close() { this.in.close(); }
}
export default InputStreamReader;
