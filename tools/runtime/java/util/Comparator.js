/** java.util.Comparator — hand-written comparator with static factories. */

export class Comparator {
  constructor(compareFn) { this._cmp = compareFn; }

  compare(a, b) { return this._cmp(a, b); }

  thenCompare(other) {
    return new Comparator((a, b) => {
      const c = this._cmp(a, b);
      return c !== 0 ? c : other.compare(a, b);
    });
  }

  thenComparing(keyExtractor) {
    const next = Comparator.comparing(keyExtractor);
    return this.thenCompare(next);
  }

  thenComparingInt(keyExtractor) {
    return this.thenCompare(Comparator.comparingInt(keyExtractor));
  }

  thenComparingLong(keyExtractor) {
    return this.thenCompare(Comparator.comparingLong(keyExtractor));
  }

  reversed() {
    return new Comparator((a, b) => -this._cmp(a, b));
  }

  static comparingInt(keyExtractor) {
    return new Comparator((a, b) => {
      const x = keyExtractor(a);
      const y = keyExtractor(b);
      return x < y ? -1 : x > y ? 1 : 0;
    });
  }

  static comparing(keyExtractor) {
    return new Comparator((a, b) => {
      const x = keyExtractor(a);
      const y = keyExtractor(b);
      return x < y ? -1 : x > y ? 1 : 0;
    });
  }

  static comparingLong(keyExtractor) {
    return Comparator.comparingInt(keyExtractor);
  }

  static naturalOrder() {
    return new Comparator((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  }

  static reverseOrder() {
    return new Comparator((a, b) => (a < b ? 1 : a > b ? -1 : 0));
  }

  static nullsFirst(natural) {
    return new Comparator((a, b) => {
      if (a === null || a === undefined) return b === null || b === undefined ? 0 : -1;
      if (b === null || b === undefined) return 1;
      return natural.compare(a, b);
    });
  }

  static nullsLast(natural) {
    return new Comparator((a, b) => {
      if (a === null || a === undefined) return b === null || b === undefined ? 0 : 1;
      if (b === null || b === undefined) return -1;
      return natural.compare(a, b);
    });
  }
}