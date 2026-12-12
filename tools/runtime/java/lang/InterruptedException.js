/** java.lang.InterruptedException — hand-written checked exception. */

import { Exception } from './Exception.js';

export class InterruptedException extends Exception {
  constructor(message) {
    super(message);
    this.name = 'InterruptedException';
  }
}
