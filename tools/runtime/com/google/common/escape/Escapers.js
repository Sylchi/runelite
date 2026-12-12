/** com.google.common.escape.Escapers — hand-written escaper factory. */

import { Escaper } from './Escaper.js';

export class EscaperBuilder {
  constructor() { this.escapes = new Map(); }

  addEscape(ch, replacement) {
    this.escapes.set(typeof ch === 'string' ? ch : String.fromCharCode(ch), replacement);
    return this;
  }

  addEscapeRanges(...args) { return this; }

  withEscapeMaps(...maps) {
    for (const m of maps) for (const [k, v] of m) this.escapes.set(k, v);
    return this;
  }

  build() { return new Escaper(this.escapes); }
}

export const Escapers = {
  builder() { return new EscaperBuilder(); },
  forPlatformDefaultCharset() { return new EscaperBuilder(); },
};