/** com.google.common.collect.Multimap — hand-written marker interface. */

export class Multimap {
  put(key, value) { throw new Error('abstract'); }
  putAll(multimap) { throw new Error('abstract'); }
  getAll(key) { throw new Error('abstract'); }
  get(key) { throw new Error('abstract'); }
  containsKey(key) { throw new Error('abstract'); }
  containsEntry(key, value) { throw new Error('abstract'); }
  remove(key, value) { throw new Error('abstract'); }
  remove(key) { throw new Error('abstract'); }
  removeAll(key) { throw new Error('abstract'); }
  replaceValues(key, values) { throw new Error('abstract'); }
  keys() { throw new Error('abstract'); }
  keySet() { throw new Error('abstract'); }
  values() { throw new Error('abstract'); }
  entries() { throw new Error('abstract'); }
  isEmpty() { throw new Error('abstract'); }
  size() { throw new Error('abstract'); }
  asMap() { throw new Error('abstract'); }
}