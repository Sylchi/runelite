/** org.hamcrest.MatcherAssert — assertThat(actual, matcher). */
export function assertThat(actual, matcher, message) {
  const ok = matcher && typeof matcher.matches === 'function' ? matcher.matches(actual) : actual === matcher;
  if (!ok) {
    const desc = matcher && matcher.describe ? matcher.describe() : String(matcher);
    throw new Error(`${message ? message + ' ' : ''}Expected: ${desc}\n     Got: ${JSON.stringify(actual)}`);
  }
}
export default assertThat;
