import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class WintertodtNotifyDamage {
  static OFF = Object.assign(new WintertodtNotifyDamage(), { __enumName: "OFF" });
  static INTERRUPT = Object.assign(new WintertodtNotifyDamage(), { __enumName: "INTERRUPT" });
  static ALWAYS = Object.assign(new WintertodtNotifyDamage(), { __enumName: "ALWAYS" });
  name() { return this.__enumName; }
  static values() { return [WintertodtNotifyDamage.OFF, WintertodtNotifyDamage.INTERRUPT, WintertodtNotifyDamage.ALWAYS]; }

  name;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (WintertodtNotifyDamage.__clinitDone) return;
    WintertodtNotifyDamage.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

export const ALWAYS = WintertodtNotifyDamage.ALWAYS;
export const INTERRUPT = WintertodtNotifyDamage.INTERRUPT;

