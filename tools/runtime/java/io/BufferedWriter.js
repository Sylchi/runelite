/** java.io.BufferedWriter — hand-written: line-buffering writer. */
export class BufferedWriter {
  constructor(out) { this.out = out; this.__buf = ''; }
  write(c) {
    this.__buf += typeof c === 'string' ? c : String.fromCharCode(c);
    const lines = this.__buf.split('\n');
    this.__buf = lines.pop();
    for (const l of lines) this.out.write(l + '\n');
  }
  newLine() { this.out.write('\n'); }
  flush() { if (this.__buf) { this.out.write(this.__buf); this.__buf = ''; } this.out.flush && this.out.flush(); }
  close() { this.flush(); this.out.close && this.out.close(); }
}
export default BufferedWriter;
