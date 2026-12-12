/** java.lang.IllegalArgumentException — hand-written unchecked exception. */

import { RuntimeException } from './RuntimeException.js';

export class IllegalArgumentException extends RuntimeException {
  constructor(message) {
    super(message);
    this.name = 'IllegalArgumentException';
  }
}
