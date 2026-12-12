/** com.google.common.base.Strings — hand-written subset. */

export function isNullOrEmpty(s) { return s === null || s === undefined || s.length === 0; }
export function nullToEmpty(s) { return s === null || s === undefined ? '' : s; }
export function emptyIfNull(s) { return s === null || s === undefined ? '' : s; }
export function repeat(s, count) { return s.repeat(Math.max(0, count)); }
export function padEnd(s, minLen, padChar) { return s.padEnd(minLen, padChar || ' '); }
export function padStart(s, minLen, padChar) { return s.padStart(minLen, padChar || ' '); }

export const Strings = { isNullOrEmpty, nullToEmpty, emptyIfNull, repeat, padEnd, padStart };