import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class XpGoalTimeType {
  static DAYS = Object.assign(new XpGoalTimeType(), { __enumName: "DAYS" });
  static HOURS = Object.assign(new XpGoalTimeType(), { __enumName: "HOURS" });
  static SHORT = Object.assign(new XpGoalTimeType(), { __enumName: "SHORT" });
  name() { return this.__enumName; }
  static values() { return [XpGoalTimeType.DAYS, XpGoalTimeType.HOURS, XpGoalTimeType.SHORT]; }

  static __clinitDone = false;
  static __clinit() {
    if (XpGoalTimeType.__clinitDone) return;
    XpGoalTimeType.__clinitDone = true;
  }

}

