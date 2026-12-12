/**
 * com.google.common.collect.HashBasedTable — minimal Guava Table stand-in.
 * Backed by a Map<rowKey, Map<columnKey, value>>.
 */

export class HashBasedTable {
  constructor() {
    this.rows = new Map();
  }

  static create() { return new HashBasedTable(); }

  put(rowKey, columnKey, value) {
    let cols = this.rows.get(rowKey);
    if (!cols) { cols = new Map(); this.rows.set(rowKey, cols); }
    cols.set(columnKey, value);
    return this;
  }

  get(rowKey, columnKey) {
    const cols = this.rows.get(rowKey);
    return cols ? cols.get(columnKey) : undefined;
  }

  contains(rowKey, columnKey) {
    const cols = this.rows.get(rowKey);
    return !!cols && cols.has(columnKey);
  }

  remove(rowKey, columnKey) {
    const cols = this.rows.get(rowKey);
    if (!cols) return null;
    const v = cols.get(columnKey);
    cols.delete(columnKey);
    if (cols.size === 0) this.rows.delete(rowKey);
    return v;
  }

  row(rowKey) { return this.rows.get(rowKey); }
  rowMap() { return this.rows; }
  columnMap() {
    const cols = new Map();
    for (const [rk, cm] of this.rows) {
      for (const [ck, v] of cm) {
        let col = cols.get(ck);
        if (!col) { col = new Map(); cols.set(ck, col); }
        col.set(rk, v);
      }
    }
    return cols;
  }

  cellSet() {
    const set = new Set();
    for (const [rk, cm] of this.rows) {
      for (const [ck, v] of cm) set.add({ rowKey: rk, columnKey: ck, value: v });
    }
    return set;
  }

  rowKeySet() { return new Set(this.rows.keys()); }
  columnKeySet() {
    const s = new Set();
    for (const cm of this.rows.values()) for (const ck of cm.keys()) s.add(ck);
    return s;
  }

  values() {
    const out = [];
    for (const cm of this.rows.values()) for (const v of cm.values()) out.push(v);
    return out;
  }

  isEmpty() { return this.rows.size === 0; }
  clear() { this.rows.clear(); return this; }

  *[Symbol.iterator]() {
    for (const [rk, cm] of this.rows) {
      for (const [ck, v] of cm) yield { rowKey: rk, columnKey: ck, value: v };
    }
  }
}

export default HashBasedTable;
