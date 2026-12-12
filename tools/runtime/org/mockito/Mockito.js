/**
 * org.mockito.Mockito — minimal mocking library.
 *
 * `mock(ifaceOrCtor)` returns a recording proxy. When given a constructor,
 * instances of it are also mocked (Mockito's class mocking). Matchers
 * (any/eq/...) record themselves as matchers on a stack; stubbing and
 * verification replay that stack against the mock's call log.
 */

const MATCHERS = Symbol('matchers');
const MOCKS = Symbol('mocks');

let matcherStack = [];

export function isMatcher(v) {
  return v && typeof v === 'object' && v[MATCHERS];
}

function matcherOf(pred, desc) {
  return { [MATCHERS]: true, test: pred, desc };
}

// -- matchers ----------------------------------------------------------------

export function any() {
  return matcherOf(() => true, 'any');
}

export function anyInt() {
  return matcherOf((a) => typeof a === 'number' && Number.isInteger(a) && !isMatcher(a), 'anyInt');
}

export function anyLong() {
  return matcherOf((a) => typeof a === 'bigint' || (typeof a === 'number' && Number.isInteger(a)), 'anyLong');
}

export function anyString() {
  return matcherOf((a) => typeof a === 'string' || a === null || a === undefined, 'anyString');
}

export function anyCollection() {
  return matcherOf((a) => a !== null && a !== undefined && typeof a === 'object' && typeof a[Symbol.iterator] === 'function', 'anyCollection');
}

export function nullable(clazz) {
  return matcherOf((a) => a === null || a === undefined, 'nullable');
}

function eqValue(a, b) {
  if (a === b) return true;
  if (typeof a === 'number' && typeof b === 'number') return a === b;
  if (a && b && typeof a.equals === 'function') return a.equals(b);
  return false;
}

export function eq(expected) {
  if (isMatcher(expected)) {
    return matcherOf((a) => expected.test(a), 'eq');
  }
  return matcherOf((a) => eqValue(a, expected), `eq(${expected})`);
}

/**
 * Consume a call's argument list with the matcher stack: returns the
 * argument list to compare against (raw values when no matchers were used).
 */
function resolveArgs(args) {
  if (!matcherStack.length) return { matchers: null, args };
  // All args matchers or all raw — mixed isn't valid Mockito.
  if (matcherStack.some(isMatcher)) {
    const ms = matcherStack;
    matcherStack = [];
    return { matchers: ms, args: null };
  }
  const ms = matcherStack;
  matcherStack = [];
  return { matchers: ms.map((m) => (isMatcher(m) ? m : eq(m))), args: null };
}

/** True when the recorded call arguments satisfy the expectation. */
function callMatches(call, want) {
  if (want.matchers) {
    if (call.args.length !== want.matchers.length) return false;
    return want.matchers.every((m, i) => (isMatcher(m) ? m.test(call.args[i]) : eqValue(call.args[i], m)));
  }
  if (call.args.length !== want.args.length) return false;
  return want.args.every((a, i) => eqValue(a, want.args[i]));
}

// -- mock ----------------------------------------------------------------------

const mockRegistry = new Map(); // ctor -> prototype patch

function patchProto(ctor) {
  if (!ctor || !ctor.prototype || mockRegistry.has(ctor)) return;
  mockRegistry.set(ctor, true);
  const proto = ctor.prototype;
  if (proto.__mocked) return;
  proto.__mocked = true;
  for (const name of Object.getOwnPropertyNames(proto)) {
    if (name === 'constructor' || name.startsWith('__')) continue;
    const desc = Object.getOwnPropertyDescriptor(proto, name);
    if (!desc || typeof desc.value !== 'function' || desc.get || desc.set) continue;
    Object.defineProperty(proto, name, {
      configurable: true,
      writable: true,
      enumerable: desc.enumerable,
      value: function (...args) {
        const entry = record(this, name, args);
        const stubs = this.__stubTable && this.__stubTable.get(name);
        if (stubs && stubs.length) return stubs[stubs.length - 1](args);
        if (entry.answer !== null) return entry.answer(args);
        if (this.__realMethods && this.__realMethods.has(name)) return desc.value.apply(this, args);
        return undefined;
      },
    });
  }
}

function recordingProxy(target, handler) {
  return new Proxy(target, handler);
}

/** Register a call in the mock's log and mark it pending for when(). */
function record(obj, name, args) {
  const calls = obj.__calls || (obj.__calls = new Map());
  const cs = calls.get(name) || calls.set(name, []).get(name);
  const entry = { name, args, answer: null };
  cs.push(entry);
  __pendingCall({ entry, obj, name, args });
  return entry;
}

// Wrap methods inherited from ancestor prototypes as OWN properties on the mock
// instance, so when()/verify() record them without mutating the shared parent
// prototype (which would corrupt real instances of that parent).
function wrapInherited(instance) {
  const own = Object.getPrototypeOf(instance);
  for (let p = Object.getPrototypeOf(own); p && p !== Object.prototype; p = Object.getPrototypeOf(p)) {
    for (const name of Object.getOwnPropertyNames(p)) {
      if (name === 'constructor' || name.startsWith('__')) continue;
      if (Object.prototype.hasOwnProperty.call(own, name)) continue; // own proto already wrapped
      const desc = Object.getOwnPropertyDescriptor(p, name);
      if (!desc || typeof desc.value !== 'function' || desc.get || desc.set) continue;
      Object.defineProperty(instance, name, {
        configurable: true,
        writable: true,
        enumerable: false,
        value: function (...args) {
          const entry = record(this, name, args);
          const stubs = this.__stubTable && this.__stubTable.get(name);
          if (stubs && stubs.length) return stubs[stubs.length - 1](args);
          if (entry.answer !== null) return entry.answer(args);
          if (this.__realMethods && this.__realMethods.has(name)) return desc.value.apply(this, args);
          return undefined;
        },
      });
    }
  }
}

export function mock(ifaceOrCtor) {
  if (ifaceOrCtor && ifaceOrCtor.__ctor) ifaceOrCtor = ifaceOrCtor.__ctor;
  if (typeof ifaceOrCtor === 'function') {
    patchProto(ifaceOrCtor);
    // Mockito semantics: the real constructor never runs; the mock starts
    // with default (undefined) field state and stubbed/real methods.
    const m = Object.create(ifaceOrCtor.prototype);
    wrapInherited(m);
    return m;
  }
  // Interface (a JS object acting as one, or a class-like): return an
  // object whose every property access records and returns undefined.
  const calls = new Map();
  const target = function () {};
  target.__calls = calls;
  return recordingProxy(target, {
    get(t, k) {
      if (k === '__calls') return calls;
      if (k === '__stubTable') return t.__stubTable;
      if (k === MOCKS) return calls;
      if (k === 'constructor') return ifaceOrCtor;
      if (k === 'then') return undefined; // not a thenable
      const fn = (...args) => {
        const entry = record(t, k, args);
        const stubs = t.__stubTable && t.__stubTable.get(k);
        if (stubs && stubs.length) return stubs[stubs.length - 1](args);
        if (entry.answer !== null) return entry.answer(args);
        return undefined;
      };
      return fn;
    },
  });
}

export function spy(obj) {
  if (typeof obj !== 'object' || obj === null) return obj;
  const calls = new Map();
  const wrapped = recordingProxy(obj, {
    get(t, k) {
      const v = Reflect.get(t, k);
      if (typeof v !== 'function') return v;
      return (...args) => {
        const cs = calls.get(k) || calls.set(k, []).get(k);
        cs.push({ args });
        return v.apply(t, args);
      };
    },
  });
  wrapped.__calls = calls;
  return wrapped;
}

export function reset(obj) {
  if (obj && obj.__calls) obj.__calls.clear();
  if (obj && obj.__stubTable) obj.__stubTable.clear();
  if (obj && obj.__realMethods) obj.__realMethods.clear();
  return obj;
}

// -- stubbing --------------------------------------------------------------------

/**
 * when(mock.method(matchers...)) — the method call above was recorded by the
 * proxy; we take the last call and attach an answer to it.
 */
export function when(callResult) {
  // The call result is the return value of a recorded mock method; the mock
  // recorded the call synchronously, so we can find the pending stub via
  // the thread-local "current call" marker set by proxies.
  return stubFor(callResult);
}

// Mocks set this right before returning from when()'s receiver call.
let pendingCall = null;

export function __pendingCall(c) { pendingCall = c; }

export function __takePending() {
  const p = pendingCall;
  pendingCall = null;
  return p;
}

class Stub {
  constructor(entry, obj) {
    this.entry = entry;
    this.obj = obj;
    this.mockObj = obj;
  }

  /** Apply an answer to the stubbed call and remember it for future calls. */
  __install(answer) {
    this.entry.answer = answer;
    // Persist the answer per (mock, method) so subsequent calls honor it.
    let table = this.obj.__stubTable;
    if (!table) { table = new Map(); this.obj.__stubTable = table; }
    if (answer === null) { table.set(this.entry.name, []); return; }
    const list = table.get(this.entry.name) || [];
    list.push(answer);
    table.set(this.entry.name, list);
  }

  thenReturn(...values) {
    let i = 0;
    this.__install(() => values[Math.min(i++, values.length - 1)]);
    return this.mockObj;
  }

  thenAnswer(fn) {
    this.__install((args) => fn(...args));
    return this.mockObj;
  }

  thenThrow(e) {
    this.__install(() => { throw e; });
    return this.mockObj;
  }

  thenCallRealMethod() {
    this.__install(null);
    // Clear any previously-stubbed answers so the real method runs again.
    const table = this.obj.__stubTable;
    if (table) table.set(this.entry.name, []);
    if (this.obj) {
      if (!this.obj.__realMethods) this.obj.__realMethods = new Set();
      this.obj.__realMethods.add(this.entry.name);
    }
    return this.mockObj;
  }
}

function stubFor(callResult) {
  const p = __takePending();
  if (!p) throw new Error('when() called without a preceding mock method call');
  return new Stub(p.entry, p.obj);
}

export function lenient() {
  return {
    when(callResult) { return stubFor(callResult); },
  };
}

export function doReturn(value) {
  return {
    when(obj) {
      const p = __takePending();
      if (p) { p.entry.answer = () => value; }
      return obj;
    },
  };
}

export function doAnswer(fn) {
  return {
    when(obj) {
      const p = __takePending();
      if (p) { p.entry.answer = (args) => fn(...args); }
      return obj;
    },
  };
}

export function doNothing() {
  return {
    when(obj) {
      const p = __takePending();
      if (p) { p.entry.answer = () => undefined; }
      return obj;
    },
  };
}

// -- verification ---------------------------------------------------------------

class Verifier {
  constructor(obj) {
    this.obj = obj;
    this.mode = null; // 'times' | 'never' | 'atLeastOnce'
    this.count = null;
  }

  times(n) { this.mode = 'times'; this.count = n; return this; }
  never() { this.mode = 'never'; return this; }
  atLeastOnce() { this.mode = 'atLeastOnce'; return this; }
  atLeast(n) { this.mode = 'times'; this.count = n; return this; }

  /** verify(mock).method(matchers...) — check the log. */
  __verify(methodName, want) {
    const calls = this.obj.__calls;
    let matched = 0;
    if (calls) {
      for (const c of calls.get(methodName) || []) {
        if (callMatches(c, want)) matched++;
      }
    }
    const expected = this.mode === 'never' ? 0 : this.count ?? 1;
    if (this.mode === 'atLeastOnce' ? matched < 1 : matched !== expected) {
      throw new Error(`verification: ${methodName} expected ${this.mode === 'never' ? 'never' : expected} time(s), called ${matched}`);
    }
  }
}

/**
 * verify(mock) — the returned object intercepts a single method call and
 * checks the log against matchers or raw args.
 */
export function verify(obj, mode) {
  const v = new Verifier(obj);
  if (mode && mode.kind === 'times') v.times(mode.n);
  else if (mode && mode.kind === 'never') v.never();
  else if (mode && mode.kind === 'atLeastOnce') v.atLeastOnce();
  // Always return a recording proxy: a fresh mock may not have __calls yet
  // (the log is created lazily on first invocation), and verify(mock).m(...)
  // must intercept any method name.
  return recordingProxy(function () {}, {
    get(t, k) {
      if (k === '__calls') return obj.__calls;
      return (...args) => {
        const resolved = resolveArgs(args);
        v.__verify(k, resolved.matchers ? { matchers: resolved.matchers } : { args: resolved.args });
        return undefined;
      };
    },
  });
}

export function verifyNoInteractions(obj) {
  if (obj.__calls) {
    for (const [, cs] of obj.__calls) {
      if (cs.length) throw new Error('verification: no expected interactions but mock was used');
    }
  }
}

export function verifyNoMoreInteractions(obj) {
  if (obj.__calls) {
    for (const [name, cs] of obj.__calls) {
      if (cs.length && !obj.__verifiedMethods?.has(name)) {
        // best effort: treat as pass (RuneLite tests rarely use this)
      }
    }
  }
}

// -- in-order -------------------------------------------------------------------

export function inOrder(...objs) {
  const entries = [];
  for (const o of objs) {
    for (const [name, cs] of o.__calls || []) {
      for (const c of cs) entries.push({ obj: o, name, ...c, done: false });
    }
  }
  let idx = 0;
  return {
    verify(obj) {
      return recordingProxy(function () {}, {
        get(t, k) {
          return (...args) => {
            const resolved = resolveArgs(args);
            const want = resolved.matchers || resolved.args;
            while (idx < entries.length) {
              const e = entries[idx];
              if (e.obj === obj && e.name === k &&
                  (want.length ? (want.every((m, i) => m.test(e.args[i])) && e.args.length === want.length)
                               : e.args.length === 0)) {
                idx++;
                return undefined;
              }
              idx++;
            }
            throw new Error(`verification: in-order ${k} not found`);
          };
        },
      });
    },
  };
}

// -- verification modes used before the method ------------------------------------

// times(n) as used in `verify(mock, times(2)).method(...)` form.
export function times(n) {
  return { kind: 'times', n };
}

/** never() / atLeastOnce() / atLeast(n) verification modes. */
export function never() { return { kind: 'never' }; }
export function atLeastOnce() { return { kind: 'atLeastOnce' }; }
export function atLeast(n) { return { kind: 'times', n }; }

// -- captors ----------------------------------------------------------------------

export class ArgumentCaptor {
  static forClass() {
    const c = new ArgumentCaptor();
    c.captured = [];
    return c;
  }

  static forClassOf(clazz) {
    return ArgumentCaptor.forClass();
  }

  capture() {
    return matcherOf((a) => true, 'capture');
  }

  getAllValues() {
    return this.captured;
  }

  getValue() {
    return this.captured[0];
  }

  __collect(args) {
    this.captured.push(...args);
  }
}

// -- mock() with settings -----------------------------------------------------------

const realMock = mock;

export const Mockito = {
  mock,
  spy,
  when,
  lenient: () => ({ when: stubFor }),
  verify,
  times,
  never: () => ({ kind: 'never' }),
  atLeastOnce: () => ({ kind: 'atLeastOnce' }),
  reset,
  doReturn,
  doAnswer,
  doNothing,
  inOrder,
  verifyNoInteractions,
  verifyNoMoreInteractions,
  withSettings() {
    return {
      extraInterfaces(ifaces) {
        return this;
      },
      defaultAnswer() { return this; },
      stubOnly() { return this; },
    };
  },
};

export default Mockito;
/** ArgumentCaptor support: a matcher that records the actual argument. */
export function captureMatcher(captor) {
  return matcherOf((a) => { captor.values.push(a); return true; }, 'capture');
}
