/** java.lang.ClassCastException — hand-written unchecked exception. */

import { RuntimeException } from './RuntimeException.js';

export class ClassCastException extends RuntimeException {
  constructor(message) {
    super(message);
    this.name = 'ClassCastException';
  }
}
