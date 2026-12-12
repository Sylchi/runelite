import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class HeadIcon {
  static MELEE = Object.assign(new HeadIcon(), { __enumName: "MELEE" });
  static RANGED = Object.assign(new HeadIcon(), { __enumName: "RANGED" });
  static MAGIC = Object.assign(new HeadIcon(), { __enumName: "MAGIC" });
  static RETRIBUTION = Object.assign(new HeadIcon(), { __enumName: "RETRIBUTION" });
  static SMITE = Object.assign(new HeadIcon(), { __enumName: "SMITE" });
  static REDEMPTION = Object.assign(new HeadIcon(), { __enumName: "REDEMPTION" });
  static RANGE_MAGE = Object.assign(new HeadIcon(), { __enumName: "RANGE_MAGE" });
  static RANGE_MELEE = Object.assign(new HeadIcon(), { __enumName: "RANGE_MELEE" });
  static MAGE_MELEE = Object.assign(new HeadIcon(), { __enumName: "MAGE_MELEE" });
  static RANGE_MAGE_MELEE = Object.assign(new HeadIcon(), { __enumName: "RANGE_MAGE_MELEE" });
  static WRATH = Object.assign(new HeadIcon(), { __enumName: "WRATH" });
  static SOUL_SPLIT = Object.assign(new HeadIcon(), { __enumName: "SOUL_SPLIT" });
  static DEFLECT_MELEE = Object.assign(new HeadIcon(), { __enumName: "DEFLECT_MELEE" });
  static DEFLECT_RANGE = Object.assign(new HeadIcon(), { __enumName: "DEFLECT_RANGE" });
  static DEFLECT_MAGE = Object.assign(new HeadIcon(), { __enumName: "DEFLECT_MAGE" });
  name() { return this.__enumName; }
  static values() { return [HeadIcon.MELEE, HeadIcon.RANGED, HeadIcon.MAGIC, HeadIcon.RETRIBUTION, HeadIcon.SMITE, HeadIcon.REDEMPTION, HeadIcon.RANGE_MAGE, HeadIcon.RANGE_MELEE, HeadIcon.MAGE_MELEE, HeadIcon.RANGE_MAGE_MELEE, HeadIcon.WRATH, HeadIcon.SOUL_SPLIT, HeadIcon.DEFLECT_MELEE, HeadIcon.DEFLECT_RANGE, HeadIcon.DEFLECT_MAGE]; }

  static __clinitDone = false;
  static __clinit() {
    if (HeadIcon.__clinitDone) return;
    HeadIcon.__clinitDone = true;
  }

}

