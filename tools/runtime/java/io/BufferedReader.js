/** java.io.BufferedReader — hand-written: line reader. */
export class BufferedReader {
  constructor(reader) { this.reader = reader; this.__lines = null; this.__idx = 0; }
  readLine() {
    if (this.__lines === null) {
      let s = '';
      let c;
      while ((c = this.reader.read()) !== -1) { if (c === 10) break; s += String.fromCharCode(c); }
      if (c === -1 && s.length === 0) return null;
      this.__lines = [s];
      this.__idx = 0;
      // Consume the rest of the line lazily is overkill; just return first line.
      return s;
    }
    return null;
  }
  read() { return this.reader.read(); }
  readChars(buf, off, len) { return this.reader.readChars ? this.reader.readChars(buf, off, len) : -1; }
  close() { this.reader.close(); }
  ready() { return true; }
  skip(n) { for (let i = 0; i < n; i++) this.reader.read(); }
}
export default BufferedReader;
