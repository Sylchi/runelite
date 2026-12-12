import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class SpriteTextData {
  message;
  itemId1 = 0;

  getMessage() {
    return this.message;
  }

  setMessage(v) {
    this.message = v;
  }

  getItemId1() {
    return this.itemId1;
  }

  setItemId1(v) {
    this.itemId1 = v;
  }

  constructor(a0, a1) {
    this.message = a0;
    this.itemId1 = a1;
  }

  static __clinitDone = false;
  static __clinit() {
    if (SpriteTextData.__clinitDone) return;
    SpriteTextData.__clinitDone = true;
  }

}

