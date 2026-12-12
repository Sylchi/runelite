/** com.sun.jna.UnsatisfiedLinkError — hand-written stub. */
export class UnsatisfiedLinkError extends Error {
  constructor(message) {
    super(message);
    this.name = 'UnsatisfiedLinkError';
  }
}
