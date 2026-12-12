/** java.lang.UnsupportedOperationException — hand-written unchecked exception. */

import { RuntimeException } from './RuntimeException.js';

export class UnsupportedOperationException extends RuntimeException {
  constructor(message) {
    super(message);
    this.name = 'UnsupportedOperationException';
  }
}
