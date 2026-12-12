import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';

export class DriftNetStatus {
  static UNSET = Object.assign(new DriftNetStatus(), { __enumName: "UNSET" });
  static SET = Object.assign(new DriftNetStatus(), { __enumName: "SET" });
  static CATCH = Object.assign(new DriftNetStatus(), { __enumName: "CATCH" });
  static FULL = Object.assign(new DriftNetStatus(), { __enumName: "FULL" });
  name() { return this.__enumName; }
  static values() { return [DriftNetStatus.UNSET, DriftNetStatus.SET, DriftNetStatus.CATCH, DriftNetStatus.FULL]; }

  color;

  getColor() {
    return this.color;
  }

  setColor(v) {
    this.color = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (DriftNetStatus.__clinitDone) return;
    DriftNetStatus.__clinitDone = true;
  }

  static of_(varbitValue) {
    DriftNetStatus.__clinit();
    switch (varbitValue) {
      case 0:
      case 1:
      case 2:
      case 3:
      default:
    }
  }

}

