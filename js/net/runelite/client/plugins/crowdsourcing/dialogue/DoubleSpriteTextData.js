import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class DoubleSpriteTextData {
  message;
  itemId1 = 0;
  itemId2 = 0;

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

  getItemId2() {
    return this.itemId2;
  }

  setItemId2(v) {
    this.itemId2 = v;
  }

  constructor(a0, a1, a2) {
    this.message = a0;
    this.itemId1 = a1;
    this.itemId2 = a2;
  }

  static __clinitDone = false;
  static __clinit() {
    if (DoubleSpriteTextData.__clinitDone) return;
    DoubleSpriteTextData.__clinitDone = true;
  }

}

