/** java.util.function.BooleanSupplier — functional interface stand-in. */

export class BooleanSupplier {
  constructor(fn) {
    if (fn) this.get = fn;
  }
  get() { return false; }
}

export default BooleanSupplier;
