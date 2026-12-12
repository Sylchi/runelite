/** java.lang.NumberFormatException — hand-written unchecked exception. */

import { RuntimeException } from './RuntimeException.js';

export class NumberFormatException extends RuntimeException {
  constructor(message) {
    super(message);
    this.name = 'NumberFormatException';
  }
}
