/** com.sun.jna.Pointer — hand-written stub. */
export class Pointer {
  constructor(address = 0) { this.address = address; }
  equals(o) { return o instanceof Pointer && o.address === this.address; }
  hashCode() { return this.address | 0; }
  toString() { return `0x${this.address.toString(16)}`; }
}
Pointer.NULL = new Pointer(0);
