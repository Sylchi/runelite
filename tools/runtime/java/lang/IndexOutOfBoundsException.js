/** java.lang.IndexOutOfBoundsException — hand-written unchecked exception. */

import { RuntimeException } from './RuntimeException.js';

export class IndexOutOfBoundsException extends RuntimeException {
  constructor(message) {
    super(message);
    this.name = 'IndexOutOfBoundsException';
  }
}
