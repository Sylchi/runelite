import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class WintertodtInterruptType {
  static COLD = Object.assign(new WintertodtInterruptType(), { __enumName: "COLD" });
  static SNOWFALL = Object.assign(new WintertodtInterruptType(), { __enumName: "SNOWFALL" });
  static BRAZIER = Object.assign(new WintertodtInterruptType(), { __enumName: "BRAZIER" });
  static INVENTORY_FULL = Object.assign(new WintertodtInterruptType(), { __enumName: "INVENTORY_FULL" });
  static OUT_OF_ROOTS = Object.assign(new WintertodtInterruptType(), { __enumName: "OUT_OF_ROOTS" });
  static FIXED_BRAZIER = Object.assign(new WintertodtInterruptType(), { __enumName: "FIXED_BRAZIER" });
  static LIT_BRAZIER = Object.assign(new WintertodtInterruptType(), { __enumName: "LIT_BRAZIER" });
  static BRAZIER_WENT_OUT = Object.assign(new WintertodtInterruptType(), { __enumName: "BRAZIER_WENT_OUT" });
  name() { return this.__enumName; }
  static values() { return [WintertodtInterruptType.COLD, WintertodtInterruptType.SNOWFALL, WintertodtInterruptType.BRAZIER, WintertodtInterruptType.INVENTORY_FULL, WintertodtInterruptType.OUT_OF_ROOTS, WintertodtInterruptType.FIXED_BRAZIER, WintertodtInterruptType.LIT_BRAZIER, WintertodtInterruptType.BRAZIER_WENT_OUT]; }

  interruptSourceString;

  getInterruptSourceString() {
    return this.interruptSourceString;
  }

  setInterruptSourceString(v) {
    this.interruptSourceString = v;
  }

  constructor(a0) {
    this.interruptSourceString = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (WintertodtInterruptType.__clinitDone) return;
    WintertodtInterruptType.__clinitDone = true;
  }

}

