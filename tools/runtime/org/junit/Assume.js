/** org.junit.Assume — hand-written assumption helpers. A failed assumption
 *  aborts the test as "skipped", modelled by AssumeError. */

export class AssumeError extends Error {
  constructor(message) {
    super(message);
    this.name = 'AssumeError';
    this.isAssumeError = true;
  }
}

export function assumeTrue(condition, message) {
  if (!condition) throw new AssumeError(message || 'assumption failed');
}

export function assumeFalse(condition, message) {
  if (condition) throw new AssumeError(message || 'assumption failed');
}

export function assumeNotNull(message, ...refs) {
  for (const r of refs) if (r === null || r === undefined) throw new AssumeError(message || 'assumption failed');
}

export function assumeThat(message, condition) {
  if (!condition) throw new AssumeError(message || 'assumption failed');
}

export function assumeNoException(a, b) {
  // Support both (Throwable) and (String message, Throwable) forms.
  const throwable = b === undefined ? a : b;
  if (throwable) throw new AssumeError(b === undefined ? String(throwable) : (a || 'assumption failed: ' + throwable));
}

export const Assume = { assumeTrue, assumeFalse, assumeNotNull, assumeThat, assumeNoException };