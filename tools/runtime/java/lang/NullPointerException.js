/** java.lang.NullPointerException — hand-written unchecked exception. */

import { RuntimeException } from './RuntimeException.js';

export class NullPointerException extends RuntimeException {
  constructor(message) {
    super(message);
    this.name = 'NullPointerException';
  }
}
