import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class XpPanelLabel {
  static TIME_TO_LEVEL = Object.assign(new XpPanelLabel(), { __enumName: "TIME_TO_LEVEL" });
  static XP_GAINED = Object.assign(new XpPanelLabel(), { __enumName: "XP_GAINED" });
  static XP_HOUR = Object.assign(new XpPanelLabel(), { __enumName: "XP_HOUR" });
  static XP_LEFT = Object.assign(new XpPanelLabel(), { __enumName: "XP_LEFT" });
  static ACTIONS_LEFT = Object.assign(new XpPanelLabel(), { __enumName: "ACTIONS_LEFT" });
  static ACTIONS_HOUR = Object.assign(new XpPanelLabel(), { __enumName: "ACTIONS_HOUR" });
  static ACTIONS_DONE = Object.assign(new XpPanelLabel(), { __enumName: "ACTIONS_DONE" });
  name() { return this.__enumName; }
  static values() { return [XpPanelLabel.TIME_TO_LEVEL, XpPanelLabel.XP_GAINED, XpPanelLabel.XP_HOUR, XpPanelLabel.XP_LEFT, XpPanelLabel.ACTIONS_LEFT, XpPanelLabel.ACTIONS_HOUR, XpPanelLabel.ACTIONS_DONE]; }

  key;
  valueFunc;

  getKey() {
    return this.key;
  }

  setKey(v) {
    this.key = v;
  }

  getValueFunc() {
    return this.valueFunc;
  }

  setValueFunc(v) {
    this.valueFunc = v;
  }

  constructor(a0, a1) {
    this.key = a0;
    this.valueFunc = a1;
  }

  static __clinitDone = false;
  static __clinit() {
    if (XpPanelLabel.__clinitDone) return;
    XpPanelLabel.__clinitDone = true;
  }

  static format(val) {
    XpPanelLabel.__clinit();
    return ((val == Integer.MAX_VALUE) ? "N/A" : QuantityFormatter.quantityToRSDecimalStack(val, true));
  }

}

