/**
 * com.google.common.collect.CharMatcher — the subset of Guava's API that
 * the ported code uses. Characters are treated as UTF-16 code units, which
 * matches Java char semantics.
 */

export class CharMatcher {
  constructor(pred, name = 'custom') {
    this.pred = pred;
    this.name = name;
  }

  matches(codePoint) { return this.pred(codePoint); }
  or(other) { return new CharMatcher((c) => this.pred(c) || other.pred(c), 'or'); }
  and(other) { return new CharMatcher((c) => this.pred(c) && other.pred(c), 'and');
  }
  negate() { return new CharMatcher((c) => !this.pred(c), 'negate'); }

  retainFrom(s) {
    let out = '';
    for (const c of String(s)) if (this.matches(c.codePointAt(0))) out += c;
    return out;
  }

  removeFrom(s) {
    let out = '';
    for (const c of String(s)) if (!this.matches(c.codePointAt(0))) out += c;
    return out;
  }

  indexOf(s, start = 0) {
    const str = String(s);
    for (let i = start; i < str.length; i++) if (this.matches(str.codePointAt(i))) return i;
    return -1;
  }

  matchesAllChars(s) {
    for (const c of String(s)) if (!this.matches(c.codePointAt(0))) return false;
    return true;
  }

  matchesAnyChars(s) {
    for (const c of String(s)) if (this.matches(c.codePointAt(0))) return true;
    return false;
  }

  toString() { return `CharMatcher.${this.name}`; }
}

CharMatcher.any = () => new CharMatcher(() => true, 'any');
CharMatcher.none = () => new CharMatcher(() => false, 'none');
CharMatcher.forPredicate = (p) => new CharMatcher(p, 'forPredicate');

CharMatcher.anyOf = (chars) => {
  const set = new Set(String(chars));
  return new CharMatcher((c) => set.has(String.fromCodePoint(c)), 'anyOf');
};

CharMatcher.noneOf = (chars) => CharMatcher.anyOf(chars).negate();

CharMatcher.ascii = () => new CharMatcher((c) => c < 128, 'ascii');
CharMatcher.javaLetter = () => new CharMatcher(isJavaLetter, 'javaLetter');
CharMatcher.javaDigit = () => new CharMatcher((c) => c >= 0x30 && c <= 0x39, 'javaDigit');
CharMatcher.javaUpperCase = () => new CharMatcher((c) => c >= 0x41 && c <= 0x5a, 'javaUpperCase');
CharMatcher.javaLowerCase = () => new CharMatcher((c) => c >= 0x61 && c <= 0x7a, 'javaLowerCase');
CharMatcher.javaWhitespace = () => new CharMatcher(isJavaWhitespace, 'javaWhitespace');
CharMatcher.digit = () => new CharMatcher((c) => c >= 0x30 && c <= 0x39, 'digit');
CharMatcher.letter = () => new CharMatcher(isJavaLetter, 'letter');
CharMatcher.inRange = (start, end) => new CharMatcher((c) => c >= start && c <= end, 'inRange');
CharMatcher.is = (c) => new CharMatcher((x) => x === c.codePointAt(0), 'is');

function isJavaLetter(c) {
  // Approximate Java's Character.isLetter: ASCII letters plus Latin-1 supplement
  // letters and common ranges.
  if ((c >= 0x41 && c <= 0x5a) || (c >= 0x61 && c <= 0x7a)) return true;
  if (c >= 0xc0 && c <= 0xff && !(c >= 0xd7 && c <= 0xf7)) return true;
  return false;
}

function isJavaWhitespace(c) {
  return c === 0x20 || (c >= 0x09 && c <= 0x0d) || c === 0x1c || c === 0x1d || c === 0x1e || c === 0x1f || c === 0x85;
}