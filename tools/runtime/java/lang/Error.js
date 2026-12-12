/** java.lang.Error — hand-written error (shadows the JS global when imported). */

export class Error extends globalThis.Error {
  constructor(message) {
    super(message);
    this.name = 'Error';
  }
}
