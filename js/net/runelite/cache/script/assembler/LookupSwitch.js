import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';

export class LookupSwitch {
  cases = new ArrayList();

  getCases() {
    return this.cases;
  }

  setCases(v) {
    this.cases = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (LookupSwitch.__clinitDone) return;
    LookupSwitch.__clinitDone = true;
  }

}

