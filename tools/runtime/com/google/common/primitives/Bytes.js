/** com.google.common.primitives.Bytes — hand-written subset. */

export function concat(...arrays) {
  let total = 0;
  for (const a of arrays) total += a.length;
  const out = new Int8Array(total);
  let pos = 0;
  for (const a of arrays) { out.set(a, pos); pos += a.length; }
  return out;
}

export function toArray(...args) {
  const src = args.length === 1 && (Array.isArray(args[0]) || (args[0] && args[0][Symbol.iterator])) ? (Array.isArray(args[0]) ? args[0] : Array.from(args[0])) : args;
  const out = new Int8Array(src.length);
  for (let i = 0; i < src.length; i++) out[i] = src[i];
  return out;
}

export function indexOf(haystack, needle, from = 0) {
  for (let i = from; i + needle.length <= haystack.length; i++) {
    let ok = true;
    for (let j = 0; j < needle.length; j++) if (haystack[i + j] !== needle[j]) { ok = false; break; }
    if (ok) return i;
  }
  return -1;
}

export const Bytes = { concat, toArray, indexOf };