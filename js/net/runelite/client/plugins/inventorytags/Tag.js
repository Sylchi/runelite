import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';

export class Tag {
  color;

  getColor() {
    return this.color;
  }

  setColor(v) {
    this.color = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (Tag.__clinitDone) return;
    Tag.__clinitDone = true;
  }

}

