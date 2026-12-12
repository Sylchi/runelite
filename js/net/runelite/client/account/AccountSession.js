import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Instant } from '../../../../../tools/runtime/java/time/Instant.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class AccountSession {
  uuid;
  created;
  username;

  getUuid() {
    return this.uuid;
  }

  setUuid(v) {
    this.uuid = v;
  }

  getCreated() {
    return this.created;
  }

  setCreated(v) {
    this.created = v;
  }

  getUsername() {
    return this.username;
  }

  setUsername(v) {
    this.username = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (AccountSession.__clinitDone) return;
    AccountSession.__clinitDone = true;
  }

}

