/**
 * Hand-written Java runtime helpers for the ported JavaScript.
 *
 * Only the pieces the emitted code actually references live here; everything
 * else maps directly onto JS natives.
 */

/** Java .equals(): value equality for primitives, structural for collections. */
export function __eq(a, b) {
  if (a === b) return true;
  if (a == null || b == null) return false;
  if (typeof a.equals === 'function') return a.equals(b);
  if (typeof b.equals === 'function') return b.equals(a);
  return false;
}

/** Java String.equalsIgnoreCase. */
export function __eqIgnoreCase(a, b) {
  if (a === b) return true;
  if (a == null || b == null) return false;
  return String(a).toLowerCase() === String(b).toLowerCase();
}

/** Java Comparable.compareTo: negative/zero/positive. */
export function __cmp(a, b) {
  if (typeof a === 'string' || typeof b === 'string') {
    const x = String(a); const y = String(b);
    return x < y ? -1 : x > y ? 1 : 0;
  }
  return a < b ? -1 : a > b ? 1 : 0;
}

/** Java Object.hashCode: 31-based for strings, delegates to instance hashCode. */
export function __hash(x) {
  if (typeof x === 'string') {
    let h = 0;
    for (let i = 0; i < x.length; i++) h = (31 * h + x.charCodeAt(i)) | 0;
    return h;
  }
  if (typeof x === 'number') return x | 0;
  if (typeof x === 'boolean') return x ? 1231 : 1237;
  if (x && typeof x.hashCode === 'function') return x.hashCode();
  return 0;
}

/** Java String.isEmpty / Collection.isEmpty / array length. */
export function __isEmpty(x) {
  if (x == null) return true;
  if (typeof x === 'string' || Array.isArray(x)) return x.length === 0;
  if (typeof x.size === 'function') return x.size() === 0;
  return false;
}

/** Java method reference: obj::name or Type::staticName. */
export function __mref(obj, name) {
  return (...args) => obj[name](...args);
}

/** Java String.getBytes(charset): signed byte array. */
export function __getBytes(s) {
  const enc = new TextEncoder();
  const bytes = enc.encode(String(s));
  const out = new Int8Array(bytes.length);
  out.set(bytes);
  return out;
}

/** org.slf4j stand-in: logging is a no-op in the port. */
export class Logger {
  trace() {}
  debug() {}
  info() {}
  warn() {}
  error() {}
}

export const LoggerFactory = {
  getLogger: (name) => new Logger(),
};
// Java-style streams and collectors: patch Array.prototype.stream on load and
// expose Collectors globally (the port references it without an import).
import { streamOf } from '../tools/runtime/java/util/stream/Stream.js';
import { Collectors } from '../tools/runtime/java/util/stream/Collectors.js';

globalThis.Collectors = globalThis.Collectors || Collectors;
export { streamOf };

// Java class tokens: `X.class` yields a Class-like handle with resource
// loading and reflection-ish helpers.
import { read as __vfsRead } from '../tools/runtime/java/io/vfs.js';

if (!Object.prototype.hasOwnProperty.call(Function.prototype, 'class')) {
  Object.defineProperty(Function.prototype, 'class', {
    get() {
      const self = this;
      const tok = {
        __ctor: self,
        getName: () => self.name,
        getSimpleName: () => self.name,
        getCanonicalName: () => self.name,
        asSubclass: () => self,
        isInstance: (o) => o instanceof self,
        isAssignableFrom: (c) => c === self,
        isInterface: () => false,
        getMethods: () => Object.getOwnPropertyNames(self.prototype || {}).map((n) => ({ name: n })),
        getDeclaredFields: () => [],
        getResourceAsStream: (name) => {
          let d = __vfsRead(String(name));
          if (!d) d = __vfsRead(String(name).replace(/^\//, ''));
          if (!d) return null;
          let i = 0;
          return {
            read() { return i < d.length ? d[i++] : -1; },
            available: () => d.length - i,
            close() {},
          };
        },
        getResource: (name) => {
          const d = __vfsRead(String(name)) || __vfsRead(String(name).replace(/^\//, ''));
          return d ? { path: String(name) } : null;
        },
      };
      return tok;
    },
    configurable: true,
  });
}

// `obj.getClass()` — the runtime class of an object.
if (!Object.prototype.hasOwnProperty.call(Object.prototype, 'getClass')) {
  Object.defineProperty(Object.prototype, 'getClass', {
    value() { return this.constructor; },
    configurable: true,
    writable: true,
  });
}
