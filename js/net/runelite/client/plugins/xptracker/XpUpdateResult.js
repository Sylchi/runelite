import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class XpUpdateResult {
  static NO_CHANGE = Object.assign(new XpUpdateResult(), { __enumName: "NO_CHANGE" });
  static INITIALIZED = Object.assign(new XpUpdateResult(), { __enumName: "INITIALIZED" });
  static UPDATED = Object.assign(new XpUpdateResult(), { __enumName: "UPDATED" });
  name() { return this.__enumName; }
  static values() { return [XpUpdateResult.NO_CHANGE, XpUpdateResult.INITIALIZED, XpUpdateResult.UPDATED]; }

  static __clinitDone = false;
  static __clinit() {
    if (XpUpdateResult.__clinitDone) return;
    XpUpdateResult.__clinitDone = true;
  }

}

