/** com.google.common.escape.Escaper — hand-written escape/unescape. */

export class Escaper {
  constructor(escapes) {
    // escapes: Map<character, replacementString>
    this.escapes = escapes;
    this.reverse = new Map();
    for (const [ch, rep] of escapes) this.reverse.set(rep, ch);
  }

  escape(s) {
    if (s === null || s === undefined) return null;
    let out = '';
    for (const ch of String(s)) {
      const rep = this.escapes.get(ch);
      out += rep !== undefined ? rep : ch;
    }
    return out;
  }

  unescape(s) {
    if (s === null || s === undefined) return null;
    let out = '';
    let i = 0;
    const str = String(s);
    while (i < str.length) {
      let matched = false;
      // Longest replacement first.
      for (const [rep, ch] of [...this.reverse].sort((a, b) => b[0].length - a[0].length)) {
        if (str.startsWith(rep, i)) { out += ch; i += rep.length; matched = true; break; }
      }
      if (!matched) { out += str[i]; i++; }
    }
    return out;
  }
}