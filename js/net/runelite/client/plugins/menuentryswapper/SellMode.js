import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class SellMode {
  static OFF = Object.assign(new SellMode(), { __enumName: "OFF" });
  static SELL_1 = Object.assign(new SellMode(), { __enumName: "SELL_1" });
  static SELL_5 = Object.assign(new SellMode(), { __enumName: "SELL_5" });
  static SELL_10 = Object.assign(new SellMode(), { __enumName: "SELL_10" });
  static SELL_50 = Object.assign(new SellMode(), { __enumName: "SELL_50" });
  name() { return this.__enumName; }
  static values() { return [SellMode.OFF, SellMode.SELL_1, SellMode.SELL_5, SellMode.SELL_10, SellMode.SELL_50]; }

  static __clinitDone = false;
  static __clinit() {
    if (SellMode.__clinitDone) return;
    SellMode.__clinitDone = true;
  }

}

