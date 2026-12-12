import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class BuyMode {
  static OFF = Object.assign(new BuyMode(), { __enumName: "OFF" });
  static BUY_1 = Object.assign(new BuyMode(), { __enumName: "BUY_1" });
  static BUY_5 = Object.assign(new BuyMode(), { __enumName: "BUY_5" });
  static BUY_10 = Object.assign(new BuyMode(), { __enumName: "BUY_10" });
  static BUY_50 = Object.assign(new BuyMode(), { __enumName: "BUY_50" });
  name() { return this.__enumName; }
  static values() { return [BuyMode.OFF, BuyMode.BUY_1, BuyMode.BUY_5, BuyMode.BUY_10, BuyMode.BUY_50]; }

  static __clinitDone = false;
  static __clinit() {
    if (BuyMode.__clinitDone) return;
    BuyMode.__clinitDone = true;
  }

}

