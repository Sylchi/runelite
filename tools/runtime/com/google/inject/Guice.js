/** com.google.inject.Guice — minimal injector driven by __fieldAnns metadata.
 *  createInjector(modules).injectMembers(target) resolves @Inject fields from
 *  @Bind/@Mock bindings captured by BoundFieldModule. */

function ctorParams(cls) {
  const fn = cls.prototype && cls.prototype.constructor;
  if (!fn) return [];
  const src = Function.prototype.toString.call(fn);
  const m = src.match(/\(([^)]*)\)/);
  if (!m || !m[1].trim() || m[1].trim().startsWith('...')) return [];
  return m[1].split(',').map((s) => s.trim().split('=')[0].trim());
}

export const Guice = {
  createInjector(...mods) {
    const bindings = new Map();
    for (const m of mods) {
      for (const [k, v] of Object.entries((m && m.__bindings) || {})) bindings.set(k, v);
    }
    return {
      getBinding(name) { return bindings.get(name); },
      injectMembers(target) {
        const anns = target.constructor.__fieldAnns || {};
        for (const [name, info] of Object.entries(anns)) {
          if (!info.anns.includes('Inject')) continue;
          if (target[name] != null) continue; // already built by the runner
          if (bindings.has(name)) { target[name] = bindings.get(name); continue; }
          if (info.ctor) {
            const T = info.ctor();
            const args = ctorParams(T).map((p) => bindings.get(p));
            target[name] = new T(...args);
          }
        }
      },
    };
  },
};
export default Guice;
