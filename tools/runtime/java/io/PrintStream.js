/** java.io.PrintStream — hand-written. */
export class PrintStream {
  constructor(out) { this.out = out; }
  print(v) { if (v !== null && v !== undefined && typeof v !== 'object') this.out.write(String(v)); }
  println(v) { if (v !== undefined && v !== null) this.out.write(String(v)); this.out.write('\n'); }
  printf(tpl, ...args) { this.print(__fmt(tpl, args)); }
  flush() { this.out.flush && this.out.flush(); }
  close() { this.out.close && this.out.close(); }
}
function __fmt(tpl, args) {
  let i = 0;
  return String(tpl).replace(/%[sdxfbeoxXnc%]/g, (m) => {
    if (m === '%%') return '%';
    if (m === '%n') return '\n';
    if (i >= args.length) return m;
    const a = args[i++];
    return a === null || a === undefined ? 'null' : String(a);
  });
}
export default PrintStream;
