/** java.lang.ConcurrentModificationException — hand-written unchecked exception. */

import { RuntimeException } from './RuntimeException.js';

export class ConcurrentModificationException extends RuntimeException {
  constructor(message) {
    super(message);
    this.name = 'ConcurrentModificationException';
  }
}
