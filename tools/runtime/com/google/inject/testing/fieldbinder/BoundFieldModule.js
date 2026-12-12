/** com.google.inject.testing.fieldbinder.BoundFieldModule — binds the
 *  annotated fields of an object by name (Java binds by type; the port has no
 *  type tokens, and field names are unique per test). */
export const BoundFieldModule = {
  of_(obj) {
    const bindings = {};
    const anns = obj.constructor.__fieldAnns || {};
    for (const [name, info] of Object.entries(anns)) {
      if (info.anns.some((a) => a === 'Bind' || a === 'Mock')) bindings[name] = obj[name];
    }
    return { __bindings: bindings };
  },
  of(obj) { return BoundFieldModule.of_(obj); },
};
export default BoundFieldModule;
