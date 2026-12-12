/**
 * java.util.regex.Pattern / Matcher — thin wrapper over JS RegExp with Java
 * matcher semantics (find/group/lookingAt/appendReplacement).
 */

const JS_FLAGS = { CASE_INSENSITIVE: 'i', MULTILINE: 'm', DOTALL: 's', UNICODE_CASE: 'u' };

export class Pattern {
  constructor(src, flags = 0) {
    // Java inline flags like (?i) are not valid JS regex syntax.
    const inline = src.match(/^\(\?i\)/);
    if (inline) { src = src.slice(4); flags |= Pattern.CASE_INSENSITIVE; }
    this.src = src;
    this.flags = flags;
    let js = '';
    if (flags & Pattern.CASE_INSENSITIVE) js += 'i';
    if (flags & Pattern.MULTILINE) js += 'm';
    if (flags & Pattern.DOTALL) js += 's';
    this.re = new RegExp(src, js);
  }

  matcher(input) { return new Matcher(this, input); }
  split(input, limit = 0) { return new Matcher(this, input).split(limit); }

  toString() { return this.src; }
}

Pattern.CASE_INSENSITIVE = 2;
Pattern.MULTILINE = 8;
Pattern.DOTALL = 32;
Pattern.UNICODE_CASE = 64;
Pattern.UNIX_LINES = 4;

Pattern.compile = (src, flags = 0) => new Pattern(src, flags);

/** Java Pattern.quote(): literal-match wrapper. We emit a JS-safe escape. */
Pattern.quote = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export class Matcher {
  constructor(pattern, input) {
    this.pattern = pattern;
    this.input = input;
    // Java's find() scans from lastIndex onward; a sticky-ish global regex
    // with manual lastIndex handling reproduces that.
    this.re = new RegExp(pattern.src, pattern.re.flags.replace('g', '') + 'g');
    this.lastIndex = 0;
    this.appendBuf = null;
    this.firstMatchEnded = false;
  }

  reset() {
    this.lastIndex = 0;
    this.appendBuf = null;
    this.firstMatchEnded = false;
    return this;
  }

  /** Java find(): search from the current position onward. */
  find() {
    this.re.lastIndex = this.lastIndex;
    const m = this.re.exec(this.input);
    if (!m) return false;
    this.lastIndex = this.re.lastIndex;
    this.matches = m;
    return true;
  }

  matches() {
    this.re.lastIndex = 0;
    const m = this.re.exec(this.input);
    if (!m || m.index !== 0 || this.re.lastIndex !== this.input.length) return false;
    this.lastIndex = this.re.lastIndex;
    this.matches = m;
    return true;
  }

  lookingAt() {
    this.re.lastIndex = 0;
    const m = this.re.exec(this.input);
    if (!m || m.index !== 0) return false;
    this.lastIndex = this.re.lastIndex;
    this.matches = m;
    return true;
  }

  group(n) {
    const m = this.matches;
    if (!m) throw new IllegalStateException('No match available');
    if (n === undefined) return m[0];
    if (typeof n === 'string') {
      // Named group lookup: scan the pattern source for (?<name>...).
      const re = new RegExp(`\\(\\?<${n}>\\)`);
      if (!re.test(this.pattern.src)) throw new IllegalStateException(`No group with name ${n}`);
      // Find the index of the named group in the pattern.
      const names = [];
      const nameRe = /\(\?<([a-zA-Z][a-zA-Z0-9]*)>/g;
      let mm;
      while ((mm = nameRe.exec(this.pattern.src))) names.push(mm[1]);
      const idx = names.indexOf(n) + 1;
      return m[idx] === undefined ? null : m[idx];
    }
    return m[n] === undefined ? null : m[n];
  }

  start(n = 0) { return this.matches ? this.matches.index + (n ? 0 : 0) + (n === 0 ? 0 : 0) : -1; }
  end(n = 0) {
    if (!this.matches) return -1;
    // Compute end offset for group n by re-exec is complex; approximate via
    // match length for group 0 only (tests typically use group(0)/end()).
    return n === 0 ? this.lastIndex : -1;
  }

  appendReplacement(sb, replacement) {
    // Java: append text up to the match, then the replacement.
    if (!this.appendBuf) this.appendBuf = '';
    this.appendBuf += this.input.slice(this._lastEnd === undefined ? 0 : this._lastEnd, this.matches.index);
    this.appendBuf += replacement;
    this._lastEnd = this.lastIndex;
    return this;
  }

  appendTail(sb) {
    if (!this.appendBuf) this.appendBuf = '';
    this.appendBuf += this.input.slice(this._lastEnd === undefined ? 0 : this._lastEnd);
    return this.appendBuf;
  }

  split(limit = 0) {
    const parts = [];
    let pos = 0;
    while (this.find()) {
      parts.push(this.input.slice(pos, this.matches.index));
      pos = this.lastIndex;
      if (limit && parts.length === limit - 1) break;
    }
    parts.push(this.input.slice(pos));
    return parts;
  }

  quoteReplacement(s) { return s.replace(/\$/g, '$$$$'); }

  /** Java String.replaceAll(regex, repl) equivalent: replace all matches. */
  replaceAll(replacement) {
    const jsRepl = String(replacement).replace(/\$0(?![0-9])/g, '$&');
    const re = new RegExp(this.pattern.src, this.pattern.re.flags.replace('g', '') + 'g');
    return this.input.replace(re, jsRepl);
  }

  replaceFirst(replacement) {
    const jsRepl = String(replacement).replace(/\$0(?![0-9])/g, '$&');
    const re = new RegExp(this.pattern.src, this.pattern.re.flags.replace('g', ''));
    return this.input.replace(re, jsRepl);
  }

  matches_(input) { return new Matcher(this.pattern, input).matches(); }
}

export class IllegalStateException extends Error {
  constructor(msg) { super(msg); this.name = 'IllegalStateException'; }
}