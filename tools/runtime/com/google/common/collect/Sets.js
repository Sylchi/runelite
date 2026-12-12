/** com.google.common.collect.Sets — hand-written subset. */
export const Sets = {
  newHashSet(...args) {
    // Java: newHashSet(E...) or newHashSet(Iterable).
    if (args.length === 1 && args[0] && typeof args[0][Symbol.iterator] === 'function' && !Array.isArray(args[0])) return new Set(args[0]);
    return new Set(args.flat ? args.flat() : args);
  },
  newLinkedHashSet(iter) { return new Set(iter || []); },
  newTreeSet(iter) { return new Set([...(iter || [])].sort()); },
  newIdentityHashSet(iter) { return new Set(iter || []); },
  newConcurrentHashSet(iter) { return new Set(iter || []); },
  newEnumSet(e) { return new Set(); },
  immutableEnumSet(...args) {
    const items = args.length === 1 && args[0] && typeof args[0][Symbol.iterator] === 'function' && !Array.isArray(args[0]) ? args[0] : args;
    return new Set(items);
  },
  immutableEnumSetOf(...args) { return new Set(args); },
  union(a, b) { return new Set([...a, ...b]); },
  difference(a, b) { return new Set([...a].filter((x) => !b.has(x))); },
  intersection(a, b) { return new Set([...a].filter((x) => b.has(x))); },
  symmetricDifference(a, b) { return new Set([...[...a].filter((x) => !b.has(x)), ...[...b].filter((x) => !a.has(x))]); },
  cartesianProduct(a, b) { const out = []; for (const x of a) for (const y of b) out.push([x, y]); return out; },
  powerset(s) { const arr = [...s]; const out = [[]]; for (const x of arr) for (const set of [...out]) out.push([...set, x]); return out; },
};
export default Sets;
