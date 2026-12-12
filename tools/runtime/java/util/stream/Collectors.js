/** java.util.stream.Collectors — the collectors the ported code uses. */
import { streamOf } from './Stream.js';

export const Collectors = {
  toList() {
    return { accumulate: (s) => [...streamOf(s)] };
  },
  toSet() {
    return { accumulate: (s) => new Set([...streamOf(s)]) };
  },
  toUnmodifiableSet() {
    return { accumulate: (s) => new Set([...streamOf(s)]) };
  },
  toMap(keyFn, valFn, mergeFn) {
    return {
      accumulate: (s) => {
        const m = new Map();
        for (const e of streamOf(s)) {
          const k = keyFn(e);
          const v = valFn(e);
          if (m.has(k) && mergeFn) m.set(k, mergeFn(m.get(k), v));
          else if (!m.has(k)) m.set(k, v);
        }
        return m;
      },
    };
  },
  toUnmodifiableMap(keyFn, valFn, mergeFn) {
    return Collectors.toMap(keyFn, valFn, mergeFn);
  },
  joining(sep = ',', prefix = '', suffix = '') {
    return { accumulate: (s) => prefix + [...streamOf(s)].join(sep) + suffix };
  },
  groupingBy(classifier, downstream) {
    return {
      accumulate: (s) => {
        const m = new Map();
        for (const e of streamOf(s)) {
          const k = classifier(e);
          if (!m.has(k)) m.set(k, []);
          m.get(k).push(e);
        }
        if (downstream && downstream.accumulate) {
          for (const [k, v] of m) m.set(k, downstream.accumulate(v));
        }
        return m;
      },
    };
  },
  partitioningBy(predicate) {
    return {
      accumulate: (s) => {
        const t = [], f = [];
        for (const e of streamOf(s)) (predicate(e) ? t : f).push(e);
        return [t, f];
      },
    };
  },
  counting() {
    return { accumulate: (s) => streamOf(s).count() };
  },
  toCollection(supplier) {
    return {
      accumulate: (s) => {
        const c = supplier();
        for (const e of streamOf(s)) c.add ? c.add(e) : c.push(e);
        return c;
      },
    };
  },
  collectingAndThen(downstream, finisher) {
    return { accumulate: (s) => finisher(downstream.accumulate(s)) };
  },
};

export default Collectors;