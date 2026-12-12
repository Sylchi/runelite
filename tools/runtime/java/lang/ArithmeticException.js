/** java.lang.ArithmeticException — hand-written unchecked exception. */

import { RuntimeException } from './RuntimeException.js';

export class ArithmeticException extends RuntimeException {
  constructor(message) {
    super(message);
    this.name = 'ArithmeticException';
  }
}
