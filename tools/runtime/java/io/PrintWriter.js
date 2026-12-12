/** java.io.PrintWriter — hand-written. Buffers to an inner Writer (default: a
 *  simple collecting writer) and supports print/println/printf/flush/close. */
import { FilterWriter } from './FilterWriter.js';
import { Writer } from './Writer.js';

class CollectingWriter extends Writer {
  constructor() { super(); this.parts = []; }
  write(c) { this.parts.push(typeof c === 'string' ? c : String.fromCharCode(c)); }
  text() { return this.parts.join(''); }
}

function fmt(tpl, args) {
  let i = 0;
  return String(tpl).replace(/%[sdxfbeoxXnc%]/g, (m) => {
    if (m === '%%') return '%';
    if (m === '%n') return '\n';
    if (i >= args.length) return m;
    const a = args[i++];
    if (m === '%d') return String(Math.trunc(Number(a)));
    if (m === '%x') return Number(a).toString(16);
    if (m === '%X') return Number(a).toString(16).toUpperCase();
    return a === null || a === undefined ? 'null' : String(a);
  });
}

export class PrintWriter extends FilterWriter {
  constructor(out) {
    super(out instanceof Writer ? out : new CollectingWriter());
    this.__collector = out instanceof Writer ? null : out;
  }
  print(v) { if (v !== null && v !== undefined) this.out.write(String(v)); }
  println(v) {
    if (v !== undefined && v !== null) this.out.write(String(v));
    this.out.write('\n');
  }
  printf(tpl, ...args) { this.print(fmt(tpl, args)); }
  flush() { this.out.flush(); }
  close() { this.out.close(); }
  checkError() { return true; }
}
export default PrintWriter;
