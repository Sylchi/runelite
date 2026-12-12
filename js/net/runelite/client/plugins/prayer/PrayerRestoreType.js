import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class PrayerRestoreType {
  static RESTOREPOT = Object.assign(new PrayerRestoreType(), { __enumName: "RESTOREPOT" });
  static PRAYERPOT = Object.assign(new PrayerRestoreType(), { __enumName: "PRAYERPOT" });
  static SANFEWPOT = Object.assign(new PrayerRestoreType(), { __enumName: "SANFEWPOT" });
  static HOLYWRENCH = Object.assign(new PrayerRestoreType(), { __enumName: "HOLYWRENCH" });
  name() { return this.__enumName; }
  static values() { return [PrayerRestoreType.RESTOREPOT, PrayerRestoreType.PRAYERPOT, PrayerRestoreType.SANFEWPOT, PrayerRestoreType.HOLYWRENCH]; }

  static prayerRestores;
  items = 0;

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(items) {
    (this.items = items);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PrayerRestoreType.__clinitDone) return;
    PrayerRestoreType.__clinitDone = true;
    let builder = new ImmutableMap.Builder();
    for (const prayerRestoreType of values())
    {
      for (const itemId of prayerRestoreType.items)
      {
        builder.put(itemId, prayerRestoreType);
      }
    }
    (PrayerRestoreType.prayerRestores = builder.build());
  }

  static getType(itemId) {
    PrayerRestoreType.__clinit();
    return PrayerRestoreType.prayerRestores.get_(itemId);
  }

}

