import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class XpProgressBarLabel {
  static PERCENTAGE = Object.assign(new XpProgressBarLabel(), { __enumName: "PERCENTAGE" });
  static TIME_TO_LEVEL = Object.assign(new XpProgressBarLabel(), { __enumName: "TIME_TO_LEVEL" });
  static HOURS_TO_LEVEL = Object.assign(new XpProgressBarLabel(), { __enumName: "HOURS_TO_LEVEL" });
  name() { return this.__enumName; }
  static values() { return [XpProgressBarLabel.PERCENTAGE, XpProgressBarLabel.TIME_TO_LEVEL, XpProgressBarLabel.HOURS_TO_LEVEL]; }

  valueFunc;

  getValueFunc() {
    return this.valueFunc;
  }

  setValueFunc(v) {
    this.valueFunc = v;
  }

  constructor(a0) {
    this.valueFunc = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (XpProgressBarLabel.__clinitDone) return;
    XpProgressBarLabel.__clinitDone = true;
  }

}

