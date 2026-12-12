/** java.lang.String — hand-written statics layered onto the JS global String.
 *  String values are JS string primitives; only the static helpers live here. */
const S = globalThis.String;
const SP = S.prototype;

// Java String instance methods that JS lacks or spells differently.
if (!SP.contains) {
  SP.contains = function (s) { return String(this).includes(String(s)); };
}
if (!SP.repeat) {
  SP.repeat = function (n) {
    if (n < 0) throw new RangeError('String.repeat count is negative');
    return n === 0 ? '' : String(this).repeat(n);
  };
}
if (!SP.isEmpty) {
  SP.isEmpty = function () { return String(this).length === 0; };
}
if (!SP.isBlank) {
  SP.isBlank = function () { return /^\s*$/.test(String(this)); };
}
if (!SP.strip) {
  SP.strip = function () { return String(this).trim(); };
  SP.stripLeading = function () { return String(this).replace(/^\s+/, ''); };
  SP.stripTrailing = function () { return String(this).replace(/\s+$/, ''); };
}
if (!SP.lines) {
  SP.lines = function* () {
    const s = String(this);
    if (s.length === 0) return;
    const parts = s.split(/\r\n|\r|\n/);
    yield* parts;
  };
}
if (!SP.matches) {
  SP.matches = function (regex) { return new RegExp('^(?:' + regex + ')$').test(String(this)); };
}
if (!SP.replaceAll) {
  SP.replaceAll = function (regex, repl) { return String(this).replace(new RegExp(regex, 'g'), repl); };
}
if (!SP.replaceFirst) {
  SP.replaceFirst = function (regex, repl) { return String(this).replace(new RegExp('^(?:' + regex + ')'), repl); };
}
if (!SP.equalsIgnoreCase) {
  SP.equalsIgnoreCase = function (o) { return String(this).toLowerCase() === String(o).toLowerCase(); };
}
if (!SP.contentEquals) {
  SP.contentEquals = function (o) { return String(this) === String(o); };
}
if (!SP.toCharArray) {
  SP.toCharArray = function () { return [...String(this)]; };
}
if (!SP.codePoints) {
  SP.codePoints = function* () {
    const s = String(this);
    for (let i = 0; i < s.length; ) {
      const cp = s.codePointAt(i);
      i += cp > 0xffff ? 2 : 1;
      yield cp;
    }
  };
}
if (!SP.chars) {
  // Java's IntStream over chars — the port only iterates it.
  SP.chars = function () { const s = String(this); return { [Symbol.iterator]: () => [...s].map((c) => c.charCodeAt(0))[Symbol.iterator]() }; };
}

/** Java's String.format: supports %s %d %f %b %c %x %X %o %e %g %n %% and
 *  optional flags/width/precision (basic subset). */
S.format = function (template, ...args) {
  let argIndex = 0;
  const out = template.replace(/%(-)?(0)?(\d+)?(\.\d+)?([sdxfbeoxXnc%])/g, (m, leftPad, zeroPad, width, precision, conv) => {
    if (conv === '%') return '%';
    if (conv === 'n') return '\n';
    if (argIndex >= args.length) return m;
    const a = args[argIndex++];
    let v;
    switch (conv) {
      case 's': v = a === null ? 'null' : String(a); break;
      case 'd': v = String(Math.trunc(Number(a))); break;
      case 'f': v = Number(a).toFixed(parseInt((precision || '.6').slice(1), 10)); break;
      case 'b': v = String(Boolean(a)); break;
      case 'c': v = String(a); break;
      case 'x': v = Number(a).toString(16); break;
      case 'X': v = Number(a).toString(16).toUpperCase(); break;
      case 'o': v = Number(a).toString(8); break;
      case 'e': v = Number(a).toExponent ? Number(a).toExponent() : Number(a).toExponential(); break;
      case 'g': v = String(Number(a)); break;
      default: v = String(a);
    }
    if (width) {
      const w = parseInt(width, 10);
      if (v.length < w) v = leftPad ? v.padEnd(w, zeroPad ? '0' : ' ') : v.padStart(w, zeroPad ? '0' : ' ');
    }
    return v;
  });
  return out;
};
S.valueOf = function (v) {
  if (v === null) return 'null';
  if (v === undefined) return 'null';
  if (typeof v === 'string') return v;
  if (Array.isArray(v)) return v.join('');
  return String(v);
};
S.join = function (sep, arr) { return arr === null || arr === undefined ? 'null' : Array.prototype.join.call(arr, sep === undefined ? ',' : sep); };
S.copyValueOf = function (v) { return String(v); };

export { S as String };
export default S;
