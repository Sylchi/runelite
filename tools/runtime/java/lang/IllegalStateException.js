/** java.lang.IllegalStateException — hand-written unchecked exception. */

import { RuntimeException } from './RuntimeException.js';

export class IllegalStateException extends RuntimeException {
  constructor(message) {
    super(message);
    this.name = 'IllegalStateException';
  }
}
