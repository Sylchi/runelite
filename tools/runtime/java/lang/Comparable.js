/** java.lang.Comparable — hand-written marker. */
export class Comparable {
  compareTo(o) { throw new Error('abstract'); }
}
