import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Comparable } from '../../../../tools/runtime/java/lang/Comparable.js';

export class Nameable extends Comparable {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (Nameable.__clinitDone) return;
    Nameable.__clinitDone = true;
  }

  getName() {
  }

  getPrevName() {
  }

}

