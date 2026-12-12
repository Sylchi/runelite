/** com.sun.jna.Memory — hand-written stub. */
import { Pointer } from './Pointer.js';
export class Memory extends Pointer {
  constructor(size = 0) {
    super(0);
    this.size = size;
    this.data = new Uint8Array(size);
  }
}
