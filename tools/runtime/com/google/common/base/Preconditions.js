/** com.google.common.base.Preconditions — hand-written subset. */

export function checkArgument(expr, message) {
  if (!expr) throw new Error(message || 'Argument was null');
  return expr;
}

export function checkNotNull(ref, message) {
  if (ref === null || ref === undefined) throw new Error(message || 'Null reference');
  return ref;
}

export function checkState(expr, message) {
  if (!expr) throw new Error(message || 'State does not match precondition');
  return expr;
}

export function checkElementIndex(index, size, desc) {
  if (index < 0 || index >= size) throw new Error(`${desc || 'index'} (${index}) must not be outside the range [0,${size})`);
  return index;
}

export function checkPositionIndex(index, size, desc) {
  if (index < 0 || index > size) throw new Error(`${desc || 'index'} (${index}) must not be outside the range [0,${size}]`);
  return index;
}

export const Preconditions = {
  checkArgument,
  checkNotNull,
  checkState,
  checkElementIndex,
  checkPositionIndex,
};