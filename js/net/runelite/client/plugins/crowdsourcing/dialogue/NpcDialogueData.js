import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class NpcDialogueData {
  message;
  name;

  getMessage() {
    return this.message;
  }

  setMessage(v) {
    this.message = v;
  }

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  constructor(a0, a1) {
    this.message = a0;
    this.name = a1;
  }

  static __clinitDone = false;
  static __clinit() {
    if (NpcDialogueData.__clinitDone) return;
    NpcDialogueData.__clinitDone = true;
  }

}

