import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class FontDefinition {
  advances = new Int32Array(256);
  ascent = 0;

  getAdvances() {
    return this.advances;
  }

  setAdvances(v) {
    this.advances = v;
  }

  getAscent() {
    return this.ascent;
  }

  setAscent(v) {
    this.ascent = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (FontDefinition.__clinitDone) return;
    FontDefinition.__clinitDone = true;
  }

  stringWidth(s) {
    let width = 0;
    for (let i = 0; (i < s.length); (i++))
    {
      let c = s.charCodeAt(i);
      (width += this.advances[c]);
    }
    return width;
  }

}

