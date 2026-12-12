/** java.lang.RuntimeException — hand-written base unchecked exception. */

import { Exception } from './Exception.js';

export class RuntimeException extends Exception {
  constructor(message) {
    super(message);
    this.name = 'RuntimeException';
  }
}