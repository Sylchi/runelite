import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { RuneScapeProfileType } from './RuneScapeProfileType.js';

export class RuneScapeProfile {
  static __f_ACCOUNT_HASH_INVALID_done = false;
  static get ACCOUNT_HASH_INVALID() {
    if (!RuneScapeProfile.__f_ACCOUNT_HASH_INVALID_done) { RuneScapeProfile.__f_ACCOUNT_HASH_INVALID_done = true; RuneScapeProfile.__f_ACCOUNT_HASH_INVALID = (-1); }
    return RuneScapeProfile.__f_ACCOUNT_HASH_INVALID;
  }
  static set ACCOUNT_HASH_INVALID(v) { RuneScapeProfile.__f_ACCOUNT_HASH_INVALID = v; RuneScapeProfile.__f_ACCOUNT_HASH_INVALID_done = true; }
  displayName;
  type;
  accountHash;
  key;

  getDisplayName() {
    return this.displayName;
  }

  setDisplayName(v) {
    this.displayName = v;
  }

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  getAccountHash() {
    return this.accountHash;
  }

  setAccountHash(v) {
    this.accountHash = v;
  }

  getKey() {
    return this.key;
  }

  setKey(v) {
    this.key = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (RuneScapeProfile.__clinitDone) return;
    RuneScapeProfile.__clinitDone = true;
  }

}

