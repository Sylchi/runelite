import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class Account {
  accountId;
  displayName;

  getAccountId() {
    return this.accountId;
  }

  setAccountId(v) {
    this.accountId = v;
  }

  getDisplayName() {
    return this.displayName;
  }

  setDisplayName(v) {
    this.displayName = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (Account.__clinitDone) return;
    Account.__clinitDone = true;
  }

}

