/** com.google.common.collect.ArrayListMultimap — hand-written multimap backed
 *  by a key -> ArrayList structure. */

import { Multimap } from './Multimap.js';

export class ArrayListMultimap extends Multimap {
  constructor(listFactory = () => []) {
    super();
    this.map = new Map();
    this.listFactory = listFactory;
  }

  static create() { return new ArrayListMultimap(); }

  static createOrdered() { return new ArrayListMultimap(); }

  listFor(key, create) {
    let l = this.map.get(key);
    if (!l && create) { l = this.listFactory(); this.map.set(key, l); }
    return l;
  }

  put(key, value) {
    let l = this.listFor(key, true);
    if (!l.includes(value)) l.push(value);
    return true;
  }

  putAll(other) {
    for (const [k, vals] of other.entries()) for (const v of vals) this.put(k, v);
  }

  getAll(key) { return this.listFor(key, false) || []; }

  get(key) { const l = this.listFor(key, false); return l && l.length ? l[0] : null; }

  containsKey(key) { return this.map.has(key); }

  containsValue(value) { for (const l of this.map.values()) if (l.includes(value)) return true; return false; }

  containsEntry(key, value) { const l = this.listFor(key, false); return !!l && l.includes(value); }

  remove(key, value) {
    // remove(key) drops all values for the key; remove(key, value) drops one.
    if (arguments.length < 2) return this.removeAll(key) > 0;
    const l = this.listFor(key, false);
    if (!l) return false;
    const i = l.indexOf(value);
    if (i < 0) return false;
    l.splice(i, 1);
    if (!l.length) this.map.delete(key);
    return true;
  }

  removeAll(key) {
    const l = this.listFor(key, false);
    const n = l ? l.length : 0;
    this.map.delete(key);
    return n;
  }

  replaceValues(key, values) {
    const old = this.listFor(key, false) || [];
    const arr = Array.isArray(values) ? values : Array.from(values);
    this.map.set(key, arr);
    return old;
  }

  keys() { return this.keySet(); }

  keySet() { return Array.from(this.map.keys()); }

  values() { const out = []; for (const l of this.map.values()) out.push(...l); return out; }

  entries() {
    const out = [];
    for (const [k, l] of this.map) for (const v of l) out.push([k, v]);
    return out;
  }

  isEmpty() { return this.map.size === 0; }

  size() { let n = 0; for (const l of this.map.values()) n += l.length; return n; }

  asMap() {
    const out = new Map();
    for (const [k, l] of this.map) out.set(k, l);
    return out;
  }

  toString() { return this.entries().map(([k, v]) => `${k}=${v}`).join(', '); }
}