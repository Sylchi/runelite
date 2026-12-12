import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class HitpointsDisplayStyle {
  static HITPOINTS = Object.assign(new HitpointsDisplayStyle(), { __enumName: "HITPOINTS" });
  static PERCENTAGE = Object.assign(new HitpointsDisplayStyle(), { __enumName: "PERCENTAGE" });
  static BOTH = Object.assign(new HitpointsDisplayStyle(), { __enumName: "BOTH" });
  name() { return this.__enumName; }
  static values() { return [HitpointsDisplayStyle.HITPOINTS, HitpointsDisplayStyle.PERCENTAGE, HitpointsDisplayStyle.BOTH]; }

  static __clinitDone = false;
  static __clinit() {
    if (HitpointsDisplayStyle.__clinitDone) return;
    HitpointsDisplayStyle.__clinitDone = true;
  }

}

