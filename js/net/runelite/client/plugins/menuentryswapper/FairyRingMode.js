import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class FairyRingMode {
  static ZANARIS = Object.assign(new FairyRingMode(), { __enumName: "ZANARIS" });
  static LAST_DESTINATION = Object.assign(new FairyRingMode(), { __enumName: "LAST_DESTINATION" });
  static CONFIGURE = Object.assign(new FairyRingMode(), { __enumName: "CONFIGURE" });
  static OFF = Object.assign(new FairyRingMode(), { __enumName: "OFF" });
  name() { return this.__enumName; }
  static values() { return [FairyRingMode.ZANARIS, FairyRingMode.LAST_DESTINATION, FairyRingMode.CONFIGURE, FairyRingMode.OFF]; }

  name;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (FairyRingMode.__clinitDone) return;
    FairyRingMode.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

