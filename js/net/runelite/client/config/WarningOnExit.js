import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class WarningOnExit {
  static ALWAYS = Object.assign(new WarningOnExit(), { __enumName: "ALWAYS" });
  static LOGGED_IN = Object.assign(new WarningOnExit(), { __enumName: "LOGGED_IN" });
  static NEVER = Object.assign(new WarningOnExit(), { __enumName: "NEVER" });
  name() { return this.__enumName; }
  static values() { return [WarningOnExit.ALWAYS, WarningOnExit.LOGGED_IN, WarningOnExit.NEVER]; }

  type;

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (WarningOnExit.__clinitDone) return;
    WarningOnExit.__clinitDone = true;
  }

  toString() {
    return this.type;
  }

}

