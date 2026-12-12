/** java.lang.System — hand-written subset. */

import os from 'node:os';

const props = new Map();
const env = new Map();

export const System = {
  getProperty(key, def) {
    if (props.has(key)) return props.get(key);
    if (key === 'file.encoding') return 'UTF-8';
    if (key === 'java.io.tmpdir') return os.tmpdir(); // JVM default tmp dir
    if (key === 'line.separator') return '\n';
    if (key === 'user.dir') return process.cwd();
    if (key === 'java.version') return process.version;
    if (key === 'os.name') return process.platform;
    if (key === 'os.version') return process.release?.version || '';
    if (key === 'os.arch') return process.arch;
    return def;
  },
  setProperty(key, value) { const old = props.get(key); props.set(key, String(value)); return old; },
  getenv(key) {
    if (key === undefined) return Object.fromEntries(process.env);
    return process.env[key];
  },
  currentTimeMillis() { return Date.now(); },
  nanoTime() { const [s, ns] = process.hrtime(); return s * 1e9 + ns; },
  arraycopy(src, srcPos, dest, destPos, length) {
    for (let i = 0; i < length; i++) dest[destPos + i] = src[srcPos + i];
  },
  identityHashCode(o) {
    if (!o.__idHashCode) Object.defineProperty(o, '__idHashCode', { value: (Math.random() * 0xffffffff) | 0 });
    return o.__idHashCode;
  },
  exit(code) { process.exit(code); },
  lineSeparator() { return '\n'; },
};