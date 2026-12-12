/** java.io.InputStream — hand-written abstract input stream. */

export class InputStream {
  read() { throw new Error('abstract'); }
  readAll() {
    const out = [];
    let b;
    while ((b = this.read()) !== -1) out.push(b);
    return new Uint8Array(out);
  }
  readBytes(off, len) {
    const out = [];
    for (let i = 0; i < len; i++) {
      const b = this.read();
      if (b === -1) break;
      out.push(b);
    }
    return new Uint8Array(out);
  }
  readAt(off, b, roff, len) {
    let i = 0;
    let total = 0;
    while (i < len) {
      const r = this.read();
      if (r === -1) break;
      b[roff + i] = r;
      i++; total++;
    }
    return total;
  }
  skip(n) {
    for (let i = 0; i < n; i++) if (this.read() === -1) return i;
    return n;
  }
  available() { return 0; }
  mark(readlimit) { this.__mark = 0; }
  reset() {}
  close() {}
  /** java.io.InputStream.transferTo(OutputStream) — Java 9+. */
  transferTo(out) {
    let b;
    while ((b = this.read()) !== -1) out.write(b);
  }
  readAllBytes() { return this.readAll(); }
}

/** java.io.Reader bridge: read a char stream as bytes is not modeled; streams
 *  in the port are byte-oriented, so Reader subclasses are thin wrappers. */
export class Reader {
  read() { throw new Error('abstract'); }
  close() {}
}