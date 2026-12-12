import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class SubscriptionFilterMode {
  static BOTH = Object.assign(new SubscriptionFilterMode(), { __enumName: "BOTH" });
  static FREE = Object.assign(new SubscriptionFilterMode(), { __enumName: "FREE" });
  static MEMBERS = Object.assign(new SubscriptionFilterMode(), { __enumName: "MEMBERS" });
  name() { return this.__enumName; }
  static values() { return [SubscriptionFilterMode.BOTH, SubscriptionFilterMode.FREE, SubscriptionFilterMode.MEMBERS]; }

  static __clinitDone = false;
  static __clinit() {
    if (SubscriptionFilterMode.__clinitDone) return;
    SubscriptionFilterMode.__clinitDone = true;
  }

}

