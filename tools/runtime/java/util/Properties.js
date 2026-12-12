/** java.util.Properties — hand-written string-keyed properties (Map subset). */

import { LinkedHashMap } from './LinkedHashMap.js';

export class Properties {
  constructor() { this.map = new LinkedHashMap(); }

  /** java.util.Properties.load(InputStream) — parse key=value lines. */
  load(stream) {
    if (!stream) return;
    const out = [];
    let b;
    while ((b = stream.read()) !== -1) out.push(b);
    const text = Buffer.from(out).toString('latin1');
    for (let line of text.split('\n')) {
      line = line.trim();
      if (!line || line[0] === '#' || line[0] === '!') continue;
      const i = line.search(/[=:]|\s/);
      const k = i < 0 ? line : line.slice(0, i).trim();
      const v = i < 0 ? '' : line.slice(i).replace(/^[=:]\s*/, '');
      this.map.put(k, v);
    }
  }

  setProperty(k, v) { this.map.put(k, String(v)); return this.map.get(k); }
  getProperty(k) { return this.map.get(k); }
  getPropertyOrDefault(k, d) { const v = this.map.get(k); return v === undefined ? d : v; }
  remove(k) { return this.map.remove(k); }
  contains(k) { return this.map.containsKey(k); }
  stringPropertyNames() { return this.map.keySet(); }
  size() { return this.map.size(); }
  isEmpty() { return this.map.isEmpty(); }
  entries() { return this.map.entrySet(); }
  forEach(fn) { this.map.forEach(fn); }
  toString() { return this.map.toString(); }
}