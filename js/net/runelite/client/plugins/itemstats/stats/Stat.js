import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Client } from '../../../../api/Client.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class Stat {
  name;

  static __ctorParams = {
    1: [{ type: "String", ctor: () => String }],
  };

  constructor(name) {
    (this.name = name);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Stat.__clinitDone) return;
    Stat.__clinitDone = true;
  }

  getName() {
    return this.name;
  }

  getValue(client) {
  }

  getMaximum(client) {
  }

}

