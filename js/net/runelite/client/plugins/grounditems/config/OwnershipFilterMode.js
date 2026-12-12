import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class OwnershipFilterMode {
  static ALL = Object.assign(new OwnershipFilterMode(), { __enumName: "ALL" });
  static TAKEABLE = Object.assign(new OwnershipFilterMode(), { __enumName: "TAKEABLE" });
  static DROPS = Object.assign(new OwnershipFilterMode(), { __enumName: "DROPS" });
  name() { return this.__enumName; }
  static values() { return [OwnershipFilterMode.ALL, OwnershipFilterMode.TAKEABLE, OwnershipFilterMode.DROPS]; }

  name;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (OwnershipFilterMode.__clinitDone) return;
    OwnershipFilterMode.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

