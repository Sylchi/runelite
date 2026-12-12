/** java.io.IOException — hand-written IO exception. */

import { Exception } from '../lang/Exception.js';

export class IOException extends Exception {
  constructor(message) {
    super(message);
    this.name = 'IOException';
  }
}