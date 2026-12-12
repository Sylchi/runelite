/**
 * com.google.gson.GsonBuilder / Gson — the subset the port uses.
 * toJson/fromJson delegate to JSON; pretty printing uses 2-space indent.
 */

export class GsonBuilder {
  setPrettyPrinting() { this.pretty = true; return this; }
  serializeNulls() { return this; }
  disableHtmlEscaping() { return this; }
  create() { return new Gson(this.pretty); }
}

export class Gson {
  constructor(pretty = false) { this.pretty = pretty; }

  toJson(obj) {
    if (obj === undefined) return 'null';
    return JSON.stringify(obj, null, this.pretty ? 2 : 0);
  }

  fromJson(str, type) {
    return JSON.parse(str);
  }
}