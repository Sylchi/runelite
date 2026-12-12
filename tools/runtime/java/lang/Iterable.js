/** java.lang.Iterable — hand-written marker. */
export class Iterable {
  iterator() { throw new Error('abstract'); }
}
