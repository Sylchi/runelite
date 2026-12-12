/** java.io.OutputStreamWriter — hand-written: encodes chars to bytes (UTF-8). */
export class OutputStreamWriter {
  constructor(out) { this.out = out; }
  write(c) {
    const code = typeof c === 'string' ? (c.length === 1 ? c.charCodeAt(0) : -1) : c;
    if (code >= 0) this.out.write(code);
    else for (const ch of String(c)) this.out.write(ch.codePointAt(0));
  }
  flush() { this.out.flush && this.out.flush(); }
  close() { this.out.close && this.out.close(); }
}
export default OutputStreamWriter;
