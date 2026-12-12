import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class PlayerDialogueData {
  message;

  getMessage() {
    return this.message;
  }

  setMessage(v) {
    this.message = v;
  }

  constructor(a0) {
    this.message = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (PlayerDialogueData.__clinitDone) return;
    PlayerDialogueData.__clinitDone = true;
  }

}

