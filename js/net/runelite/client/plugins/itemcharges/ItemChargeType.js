import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class ItemChargeType {
  static ABYSSAL_BRACELET = Object.assign(new ItemChargeType(), { __enumName: "ABYSSAL_BRACELET" });
  static AMULET_OF_CHEMISTRY = Object.assign(new ItemChargeType(), { __enumName: "AMULET_OF_CHEMISTRY" });
  static AMULET_OF_BOUNTY = Object.assign(new ItemChargeType(), { __enumName: "AMULET_OF_BOUNTY" });
  static BELLOWS = Object.assign(new ItemChargeType(), { __enumName: "BELLOWS" });
  static BRACELET_OF_SLAUGHTER = Object.assign(new ItemChargeType(), { __enumName: "BRACELET_OF_SLAUGHTER" });
  static EXPEDITIOUS_BRACELET = Object.assign(new ItemChargeType(), { __enumName: "EXPEDITIOUS_BRACELET" });
  static FUNGICIDE_SPRAY = Object.assign(new ItemChargeType(), { __enumName: "FUNGICIDE_SPRAY" });
  static IMPBOX = Object.assign(new ItemChargeType(), { __enumName: "IMPBOX" });
  static TELEPORT = Object.assign(new ItemChargeType(), { __enumName: "TELEPORT" });
  static WATERCAN = Object.assign(new ItemChargeType(), { __enumName: "WATERCAN" });
  static WATERSKIN = Object.assign(new ItemChargeType(), { __enumName: "WATERSKIN" });
  static DODGY_NECKLACE = Object.assign(new ItemChargeType(), { __enumName: "DODGY_NECKLACE" });
  static BINDING_NECKLACE = Object.assign(new ItemChargeType(), { __enumName: "BINDING_NECKLACE" });
  static EXPLORER_RING = Object.assign(new ItemChargeType(), { __enumName: "EXPLORER_RING" });
  static FRUIT_BASKET = Object.assign(new ItemChargeType(), { __enumName: "FRUIT_BASKET" });
  static SACK = Object.assign(new ItemChargeType(), { __enumName: "SACK" });
  static RING_OF_FORGING = Object.assign(new ItemChargeType(), { __enumName: "RING_OF_FORGING" });
  static POTION = Object.assign(new ItemChargeType(), { __enumName: "POTION" });
  static GUTHIX_REST = Object.assign(new ItemChargeType(), { __enumName: "GUTHIX_REST" });
  static BLOOD_ESSENCE = Object.assign(new ItemChargeType(), { __enumName: "BLOOD_ESSENCE" });
  static BRACELET_OF_CLAY = Object.assign(new ItemChargeType(), { __enumName: "BRACELET_OF_CLAY" });
  name() { return this.__enumName; }
  static values() { return [ItemChargeType.ABYSSAL_BRACELET, ItemChargeType.AMULET_OF_CHEMISTRY, ItemChargeType.AMULET_OF_BOUNTY, ItemChargeType.BELLOWS, ItemChargeType.BRACELET_OF_SLAUGHTER, ItemChargeType.EXPEDITIOUS_BRACELET, ItemChargeType.FUNGICIDE_SPRAY, ItemChargeType.IMPBOX, ItemChargeType.TELEPORT, ItemChargeType.WATERCAN, ItemChargeType.WATERSKIN, ItemChargeType.DODGY_NECKLACE, ItemChargeType.BINDING_NECKLACE, ItemChargeType.EXPLORER_RING, ItemChargeType.FRUIT_BASKET, ItemChargeType.SACK, ItemChargeType.RING_OF_FORGING, ItemChargeType.POTION, ItemChargeType.GUTHIX_REST, ItemChargeType.BLOOD_ESSENCE, ItemChargeType.BRACELET_OF_CLAY]; }

  enabled;

  getEnabled() {
    return this.enabled;
  }

  setEnabled(v) {
    this.enabled = v;
  }

  constructor(a0) {
    this.enabled = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemChargeType.__clinitDone) return;
    ItemChargeType.__clinitDone = true;
  }

}

export const POTION = ItemChargeType.POTION;
export const ABYSSAL_BRACELET = ItemChargeType.ABYSSAL_BRACELET;
export const AMULET_OF_CHEMISTRY = ItemChargeType.AMULET_OF_CHEMISTRY;
export const AMULET_OF_BOUNTY = ItemChargeType.AMULET_OF_BOUNTY;
export const BELLOWS = ItemChargeType.BELLOWS;
export const BRACELET_OF_SLAUGHTER = ItemChargeType.BRACELET_OF_SLAUGHTER;
export const EXPEDITIOUS_BRACELET = ItemChargeType.EXPEDITIOUS_BRACELET;
export const FUNGICIDE_SPRAY = ItemChargeType.FUNGICIDE_SPRAY;
export const IMPBOX = ItemChargeType.IMPBOX;
export const TELEPORT = ItemChargeType.TELEPORT;
export const WATERCAN = ItemChargeType.WATERCAN;
export const WATERSKIN = ItemChargeType.WATERSKIN;
export const DODGY_NECKLACE = ItemChargeType.DODGY_NECKLACE;
export const BINDING_NECKLACE = ItemChargeType.BINDING_NECKLACE;
export const EXPLORER_RING = ItemChargeType.EXPLORER_RING;
export const FRUIT_BASKET = ItemChargeType.FRUIT_BASKET;
export const SACK = ItemChargeType.SACK;
export const RING_OF_FORGING = ItemChargeType.RING_OF_FORGING;
export const GUTHIX_REST = ItemChargeType.GUTHIX_REST;
export const BLOOD_ESSENCE = ItemChargeType.BLOOD_ESSENCE;
export const BRACELET_OF_CLAY = ItemChargeType.BRACELET_OF_CLAY;

