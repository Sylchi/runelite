/** java.lang.Exception — hand-written base checked exception. */

export class Exception extends Error {
  constructor(message) {
    super(message);
    this.name = 'Exception';
  }
}