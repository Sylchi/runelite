import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class DialogueOptionsData {
  options;

  getOptions() {
    return this.options;
  }

  setOptions(v) {
    this.options = v;
  }

  constructor(a0) {
    this.options = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (DialogueOptionsData.__clinitDone) return;
    DialogueOptionsData.__clinitDone = true;
  }

}

