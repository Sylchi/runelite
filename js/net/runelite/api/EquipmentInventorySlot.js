import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class EquipmentInventorySlot {
  static HEAD = Object.assign(new EquipmentInventorySlot(), { __enumName: "HEAD" });
  static CAPE = Object.assign(new EquipmentInventorySlot(), { __enumName: "CAPE" });
  static AMULET = Object.assign(new EquipmentInventorySlot(), { __enumName: "AMULET" });
  static WEAPON = Object.assign(new EquipmentInventorySlot(), { __enumName: "WEAPON" });
  static BODY = Object.assign(new EquipmentInventorySlot(), { __enumName: "BODY" });
  static SHIELD = Object.assign(new EquipmentInventorySlot(), { __enumName: "SHIELD" });
  static ARMS = Object.assign(new EquipmentInventorySlot(), { __enumName: "ARMS" });
  static LEGS = Object.assign(new EquipmentInventorySlot(), { __enumName: "LEGS" });
  static HAIR = Object.assign(new EquipmentInventorySlot(), { __enumName: "HAIR" });
  static GLOVES = Object.assign(new EquipmentInventorySlot(), { __enumName: "GLOVES" });
  static BOOTS = Object.assign(new EquipmentInventorySlot(), { __enumName: "BOOTS" });
  static JAW = Object.assign(new EquipmentInventorySlot(), { __enumName: "JAW" });
  static RING = Object.assign(new EquipmentInventorySlot(), { __enumName: "RING" });
  static AMMO = Object.assign(new EquipmentInventorySlot(), { __enumName: "AMMO" });
  name() { return this.__enumName; }
  static values() { return [EquipmentInventorySlot.HEAD, EquipmentInventorySlot.CAPE, EquipmentInventorySlot.AMULET, EquipmentInventorySlot.WEAPON, EquipmentInventorySlot.BODY, EquipmentInventorySlot.SHIELD, EquipmentInventorySlot.ARMS, EquipmentInventorySlot.LEGS, EquipmentInventorySlot.HAIR, EquipmentInventorySlot.GLOVES, EquipmentInventorySlot.BOOTS, EquipmentInventorySlot.JAW, EquipmentInventorySlot.RING, EquipmentInventorySlot.AMMO]; }

  slotIdx = 0;

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(slotIdx) {
    (this.slotIdx = slotIdx);
  }

  static __clinitDone = false;
  static __clinit() {
    if (EquipmentInventorySlot.__clinitDone) return;
    EquipmentInventorySlot.__clinitDone = true;
  }

  getSlotIdx() {
    return this.slotIdx;
  }

}

export const AMMO = EquipmentInventorySlot.AMMO;
export const AMULET = EquipmentInventorySlot.AMULET;
export const BODY = EquipmentInventorySlot.BODY;
export const BOOTS = EquipmentInventorySlot.BOOTS;
export const CAPE = EquipmentInventorySlot.CAPE;
export const GLOVES = EquipmentInventorySlot.GLOVES;
export const HEAD = EquipmentInventorySlot.HEAD;
export const LEGS = EquipmentInventorySlot.LEGS;
export const RING = EquipmentInventorySlot.RING;
export const SHIELD = EquipmentInventorySlot.SHIELD;
export const WEAPON = EquipmentInventorySlot.WEAPON;

