import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class KitType {
  static HEAD = Object.assign(new KitType(), { __enumName: "HEAD" });
  static CAPE = Object.assign(new KitType(), { __enumName: "CAPE" });
  static AMULET = Object.assign(new KitType(), { __enumName: "AMULET" });
  static WEAPON = Object.assign(new KitType(), { __enumName: "WEAPON" });
  static TORSO = Object.assign(new KitType(), { __enumName: "TORSO" });
  static SHIELD = Object.assign(new KitType(), { __enumName: "SHIELD" });
  static ARMS = Object.assign(new KitType(), { __enumName: "ARMS" });
  static LEGS = Object.assign(new KitType(), { __enumName: "LEGS" });
  static HAIR = Object.assign(new KitType(), { __enumName: "HAIR" });
  static HANDS = Object.assign(new KitType(), { __enumName: "HANDS" });
  static BOOTS = Object.assign(new KitType(), { __enumName: "BOOTS" });
  static JAW = Object.assign(new KitType(), { __enumName: "JAW" });
  name() { return this.__enumName; }
  static values() { return [KitType.HEAD, KitType.CAPE, KitType.AMULET, KitType.WEAPON, KitType.TORSO, KitType.SHIELD, KitType.ARMS, KitType.LEGS, KitType.HAIR, KitType.HANDS, KitType.BOOTS, KitType.JAW]; }

  static __clinitDone = false;
  static __clinit() {
    if (KitType.__clinitDone) return;
    KitType.__clinitDone = true;
  }

  getIndex() {
    return ordinal();
  }

}

