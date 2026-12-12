/** org.hamcrest.CoreMatchers — hand-written matcher subset. */
const describe = (m) => (m && m.describe ? m.describe() : String(m));

function eq(expected) {
  return {
    matches: (a) => {
      if (Array.isArray(a) && !Array.isArray(expected)) return false;
      if (Array.isArray(expected)) return Array.isArray(a) && a.length === expected.length && expected.every((e, i) => eq(e).matches(a[i]));
      if (expected && typeof expected === 'object' && typeof expected.equals === 'function') return expected.equals(a);
      return a === expected || (Number.isNaN(a) && Number.isNaN(expected));
    },
    describe: () => `is ${JSON.stringify(expected)}`,
  };
}

export function equalTo(expected) { return eq(expected); }
export function sameInstance(expected) { return { matches: (a) => a === expected, describe: () => `same instance` }; }
export function notNullValue() { return { matches: (a) => a !== null && a !== undefined, describe: () => 'not null' }; }
export function nullValue() { return { matches: (a) => a === null || a === undefined, describe: () => 'null' }; }
export function not(inner) { return { matches: (a) => !inner.matches(a), describe: () => `not ${describe(inner)}` }; }
export function instanceOf(cls) { return { matches: (a) => a instanceof cls, describe: () => `instance of` }; }
export function anything() { return { matches: () => true, describe: () => 'anything' }; }
export function is(other) {
  if (other && typeof other === 'object' && typeof other.matches === 'function') return other;
  return eq(other);
}
export function contains(item) {
  return {
    matches: (a) => (Array.isArray(a) || (a && typeof a[Symbol.iterator] === 'function') ? [...a].some((x) => eq(item).matches(x)) : String(a || '').includes(String(item))),
    describe: () => `contains ${describe(item)}`,
  };
}
export function containsString(sub) { return { matches: (a) => String(a || '').includes(String(sub)), describe: () => `contains string` }; }
export function startsWith(prefix) { return { matches: (a) => String(a || '').startsWith(String(prefix)), describe: () => 'starts with' }; }
export function endsWith(suffix) { return { matches: (a) => String(a || '').endsWith(String(suffix)), describe: () => 'ends with' }; }
export function hasItem(item) {
  return {
    matches: (a) => [...(a || [])].some((x) => eq(item).matches(x)),
    describe: () => `has item ${describe(item)}`,
  };
}
export function hasItems(...items) {
  return { matches: (a) => items.every((it) => hasItem(it).matches(a)), describe: () => `has items` };
}
export function hasSize(n) {
  return { matches: (a) => [...(a || [])].length === n, describe: () => `has size ${n}` };
}
export function containsInAnyOrder(...items) {
  return {
    matches: (a) => {
      const arr = [...(a || [])];
      if (arr.length !== items.length) return false;
      const used = new Array(arr.length).fill(false);
      return items.every((it) => {
        const i = arr.findIndex((x, j) => !used[j] && eq(it).matches(x));
        if (i < 0) return false;
        used[i] = true;
        return true;
      });
    },
    describe: () => 'contains in any order',
  };
}
export function empty() { return { matches: (a) => (a && a.size !== undefined ? a.size === 0 : [...(a || [])].length === 0), describe: () => 'empty' }; }
export const emptyCollection = empty;
export function anEmptyCollection() { return empty(); }
export function hasEntry(k, v) {
  return { matches: (a) => (a.get ? eq(v).matches(a.get(k)) : false), describe: () => 'has entry' };
}
export function hasKey(k) { return { matches: (a) => (a.containsKey ? a.containsKey(k) : false), describe: () => 'has key' }; }
export function hasValue(v) { return { matches: (a) => (a.values ? [...a.values()].some((x) => eq(v).matches(x)) : false), describe: () => 'has value' }; }
export function iterableWithSize(n) { return hasSize(n); }
export function anyOf(...ms) { return { matches: (a) => ms.some((m) => m.matches(a)), describe: () => 'any of' }; }
export function allOf(...ms) { return { matches: (a) => ms.every((m) => m.matches(a)), describe: () => 'all of' }; }
export function greaterThan(v) { return { matches: (a) => a > v, describe: () => `greater than` }; }
export function lessThan(v) { return { matches: (a) => a < v, describe: () => `less than` }; }
export function greaterThanOrEqualTo(v) { return { matches: (a) => a >= v, describe: () => '>=' }; }
export function lessThanOrEqualTo(v) { return { matches: (a) => a <= v, describe: () => '<=' }; }
export function closeTo(target, offset) { return { matches: (a) => Math.abs(a - target) <= offset, describe: () => 'close to' }; }
export function arrayContaining(...items) { return containsInAnyOrder(...items); }
export function emptyArray() { return { matches: (a) => [...(a || [])].length === 0, describe: () => 'empty array' }; }
export function hasItemInArray(item) { return hasItem(item); }

export const CoreMatchers = {
  equalTo, sameInstance, notNullValue, nullValue, not, instanceOf, anything, is,
  contains, containsString, startsWith, endsWith, hasItem, hasItems, hasSize,
  containsInAnyOrder, empty, emptyCollection, anEmptyCollection, hasEntry, hasKey,
  hasValue, iterableWithSize, anyOf, allOf, greaterThan, lessThan,
  greaterThanOrEqualTo, lessThanOrEqualTo, closeTo, arrayContaining, emptyArray, hasItemInArray,
};
export default CoreMatchers;
