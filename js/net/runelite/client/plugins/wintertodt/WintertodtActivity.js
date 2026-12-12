import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class WintertodtActivity {
  static IDLE = Object.assign(new WintertodtActivity(), { __enumName: "IDLE" });
  static WOODCUTTING = Object.assign(new WintertodtActivity(), { __enumName: "WOODCUTTING" });
  static FLETCHING = Object.assign(new WintertodtActivity(), { __enumName: "FLETCHING" });
  static FEEDING_BRAZIER = Object.assign(new WintertodtActivity(), { __enumName: "FEEDING_BRAZIER" });
  static FIXING_BRAZIER = Object.assign(new WintertodtActivity(), { __enumName: "FIXING_BRAZIER" });
  static LIGHTING_BRAZIER = Object.assign(new WintertodtActivity(), { __enumName: "LIGHTING_BRAZIER" });
  name() { return this.__enumName; }
  static values() { return [WintertodtActivity.IDLE, WintertodtActivity.WOODCUTTING, WintertodtActivity.FLETCHING, WintertodtActivity.FEEDING_BRAZIER, WintertodtActivity.FIXING_BRAZIER, WintertodtActivity.LIGHTING_BRAZIER]; }

  actionString;

  getActionString() {
    return this.actionString;
  }

  setActionString(v) {
    this.actionString = v;
  }

  constructor(a0) {
    this.actionString = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (WintertodtActivity.__clinitDone) return;
    WintertodtActivity.__clinitDone = true;
  }

}

