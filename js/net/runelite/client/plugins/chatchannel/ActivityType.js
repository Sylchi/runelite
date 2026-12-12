import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class ActivityType {
  static JOINED = Object.assign(new ActivityType(), { __enumName: "JOINED" });
  static LEFT = Object.assign(new ActivityType(), { __enumName: "LEFT" });
  name() { return this.__enumName; }
  static values() { return [ActivityType.JOINED, ActivityType.LEFT]; }

  static __clinitDone = false;
  static __clinit() {
    if (ActivityType.__clinitDone) return;
    ActivityType.__clinitDone = true;
  }

}

