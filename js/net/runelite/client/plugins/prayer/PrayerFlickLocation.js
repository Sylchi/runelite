import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class PrayerFlickLocation {
  static NONE = Object.assign(new PrayerFlickLocation(), { __enumName: "NONE" });
  static PRAYER_ORB = Object.assign(new PrayerFlickLocation(), { __enumName: "PRAYER_ORB" });
  static PRAYER_BAR = Object.assign(new PrayerFlickLocation(), { __enumName: "PRAYER_BAR" });
  static BOTH = Object.assign(new PrayerFlickLocation(), { __enumName: "BOTH" });
  name() { return this.__enumName; }
  static values() { return [PrayerFlickLocation.NONE, PrayerFlickLocation.PRAYER_ORB, PrayerFlickLocation.PRAYER_BAR, PrayerFlickLocation.BOTH]; }

  static __clinitDone = false;
  static __clinit() {
    if (PrayerFlickLocation.__clinitDone) return;
    PrayerFlickLocation.__clinitDone = true;
  }

}

