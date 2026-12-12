/**
 * org.junit.Assert — hand-written JUnit 4 assertions.
 *
 * Java overloads like assertEquals(Object, Object) and
 * assertEquals(String, Object, Object) are distinguished by argument arity and
 * the runtime type of the first argument, mirroring Java overload resolution
 * closely enough for the ported tests.
 */

function fail(msg) {
  throw new Error(msg === undefined ? 'assertion failed' : String(msg));
}

/** Split (message?, expected, actual) from JUnit's overloads by arity. */
function twoPlus(len, a, b, c) {
  if (len === 3) return { msg: a, expected: b, actual: c };
  return { msg: undefined, expected: a, actual: b };
}

export function fail_(msg) { fail(msg); }
export { fail };

export function assertTrue(a, b) {
  const [msg, cond] = arguments.length === 2 ? [a, b] : [undefined, a];
  if (!cond) fail(typeof msg === 'string' ? msg : 'expected true');
}

export function assertFalse(a, b) {
  const [msg, cond] = arguments.length === 2 ? [a, b] : [undefined, a];
  if (cond) fail(typeof msg === 'string' ? msg : 'expected false');
}

export function assertEquals(a, b, c) {
  const { msg, expected, actual } = twoPlus(arguments.length, a, b, c);
  const eq = expected === actual ||
    (typeof expected === 'number' && typeof actual === 'number' &&
      Number.isNaN(expected) && Number.isNaN(actual));
  if (!eq) {
    fail(`${msg ? msg + ' ' : ''}expected:<${expected}> but was:<${actual}>`);
  }
}

export function assertNotEquals(a, b, c) {
  const { msg, expected, actual } = twoPlus(arguments.length, a, b, c);
  const eq = expected === actual ||
    (Number.isNaN(expected) && Number.isNaN(actual));
  if (eq) fail(`${msg ? msg + ' ' : ''}unexpectedly equal`);
}

export function assertNull(a, b) {
  const [msg, actual] = arguments.length === 2 ? [a, b] : [undefined, a];
  if (actual != null) fail(`${msg ? msg + ' ' : ''}expected null but was:<${actual}>`);
}

export function assertNotNull(a, b) {
  const [msg, actual] = arguments.length === 2 ? [a, b] : [undefined, a];
  if (actual == null) fail(`${msg ? msg + ' ' : ''}expected not null`);
}

/** Java byte equality is bit-pattern equality: -117 and 139 are the same byte. */
function elemEq(a, b) {
  if (a === b) return true;
  if (typeof a !== 'number' || typeof b !== 'number') return false;
  if (a >= -128 && a <= 255 && b >= -128 && b <= 255) return (a & 0xff) === (b & 0xff);
  return false;
}

export function assertArrayEquals(a, b, c) {
  const { msg, expected, actual } = twoPlus(arguments.length, a, b, c);
  if (expected == null || actual == null) {
    if (expected !== actual) fail(`${msg ? msg + ' ' : ''}arrays differ`);
    return;
  }
  if (expected.length !== actual.length) {
    fail(`${msg ? msg + ' ' : ''}array lengths differ: ${expected.length} vs ${actual.length}`);
  }
  for (let i = 0; i < expected.length; i++) {
    if (!elemEq(expected[i], actual[i])) {
      fail(`${msg ? msg + ' ' : ''}arrays differ at index ${i}: ${expected[i]} vs ${actual[i]}`);
    }
  }
}

export function assertSame(a, b, c) {
  const { msg, expected, actual } = twoPlus(arguments.length, a, b, c);
  if (expected !== actual) fail(`${msg ? msg + ' ' : ''}expected same`);
}

export function assertNotSame(a, b, c) {
  const { msg, expected, actual } = twoPlus(arguments.length, a, b, c);
  if (expected === actual) fail(`${msg ? msg + ' ' : ''}expected not same`);
}

export function assertThrows(expectedClass, executable, msg) {
  try {
    executable();
  } catch (e) {
    if (expectedClass && !(e instanceof expectedClass) && e.name !== expectedClass.name) {
      fail(`${msg ? msg + ' ' : ''}unexpected exception type: ${e}`);
    }
    return e;
  }
  fail(`${msg ? msg + ' ' : ''}expected exception ${expectedClass ? expectedClass.name : ''}`);
}

/** org.junit.Assert.assertThat — hamcrest-style assertion. */
export function assertThat(actual, matcher, msg) {
  const ok = matcher && typeof matcher.matches === 'function'
    ? matcher.matches(actual)
    : actual === matcher;
  if (!ok) {
    const desc = matcher && matcher.describe ? matcher.describe() : JSON.stringify(matcher);
    fail(`${msg ? msg + ' ' : ''}Expected: ${desc}\n     Got: ${JSON.stringify(actual)}`);
  }
}

/** Aggregate object for `import org.junit.Assert;` / qualified use. */
export const Assert = {
  fail: fail_,
  assertTrue, assertFalse, assertEquals, assertNotEquals,
  assertNull, assertNotNull, assertArrayEquals, assertSame, assertNotSame, assertThrows,
  assertThat,
};
export default Assert;