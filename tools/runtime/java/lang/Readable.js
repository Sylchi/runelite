/** java.lang.Readable — hand-written marker. */
export class Readable {
  read(c) { throw new Error('abstract'); }
  ready() { return false; }
  skip(n) { return 0; }
}
