import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class PartyDataType {
  static CHARACTER_NAME = Object.assign(new PartyDataType(), { __enumName: "CHARACTER_NAME" });
  static COORD = Object.assign(new PartyDataType(), { __enumName: "COORD" });
  static ENERGY = Object.assign(new PartyDataType(), { __enumName: "ENERGY" });
  static SPEC = Object.assign(new PartyDataType(), { __enumName: "SPEC" });
  static VENGEANCE = Object.assign(new PartyDataType(), { __enumName: "VENGEANCE" });
  static INV = Object.assign(new PartyDataType(), { __enumName: "INV" });
  static WORN = Object.assign(new PartyDataType(), { __enumName: "WORN" });
  static ACTIVE_PRAYERS = Object.assign(new PartyDataType(), { __enumName: "ACTIVE_PRAYERS" });
  static RUNE_POUCH = Object.assign(new PartyDataType(), { __enumName: "RUNE_POUCH" });
  static QUIVER = Object.assign(new PartyDataType(), { __enumName: "QUIVER" });
  name() { return this.__enumName; }
  static values() { return [PartyDataType.CHARACTER_NAME, PartyDataType.COORD, PartyDataType.ENERGY, PartyDataType.SPEC, PartyDataType.VENGEANCE, PartyDataType.INV, PartyDataType.WORN, PartyDataType.ACTIVE_PRAYERS, PartyDataType.RUNE_POUCH, PartyDataType.QUIVER]; }

  static __clinitDone = false;
  static __clinit() {
    if (PartyDataType.__clinitDone) return;
    PartyDataType.__clinitDone = true;
  }

}

