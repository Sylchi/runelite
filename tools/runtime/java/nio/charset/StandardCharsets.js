/** java.nio.charset.StandardCharsets — UTF-8 and friends. */

export const StandardCharsets = {
  UTF_8: { name: 'UTF-8' },
  US_ASCII: { name: 'US-ASCII' },
  ISO_8859_1: { name: 'ISO-8859-1' },
  UTF_16BE: { name: 'UTF-16BE' },
  UTF_16LE: { name: 'UTF-16LE' },
};

/** Encode a JS string to UTF-8 bytes (signed byte array, Java-style). */
export function utf8Bytes(s) {
  const out = [];
  for (let i = 0; i < s.length; i++) {
    let c = s.codePointAt(i);
    if (c > 0xffff) i++;
    if (c < 0x80) out.push(c);
    else if (c < 0x800) { out.push(0xc0 | (c >> 6)); out.push(0x80 | (c & 0x3f)); }
    else if (c < 0x10000) { out.push(0xe0 | (c >> 12)); out.push(0x80 | ((c >> 6) & 0x3f)); out.push(0x80 | (c & 0x3f)); }
    else { out.push(0xf0 | (c >> 18)); out.push(0x80 | ((c >> 12) & 0x3f)); out.push(0x80 | ((c >> 6) & 0x3f)); out.push(0x80 | (c & 0x3f)); }
  }
  const a = new Int8Array(out.length);
  for (let i = 0; i < out.length; i++) a[i] = out[i];
  return a;
}

/** Decode UTF-8 bytes to a JS string. */
export function utf8String(b, off = 0, len = b.length - off) {
  let s = '';
  for (let i = off; i < off + len; i++) {
    const c = b[i] & 0xff;
    if (c < 0x80) s += String.fromCharCode(c);
    else if ((c & 0xe0) === 0xc0) s += String.fromCharCode(((c & 0x1f) << 6) | (b[++i] & 0x3f));
    else if ((c & 0xf0) === 0xe0) s += String.fromCharCode(((c & 0x0f) << 12) | ((b[++i] & 0x3f) << 6) | (b[++i] & 0x3f));
    else {
      const cp = ((c & 0x07) << 18) | ((b[++i] & 0x3f) << 12) | ((b[++i] & 0x3f) << 6) | (b[++i] & 0x3f);
      s += String.fromCodePoint(cp);
    }
  }
  return s;
}