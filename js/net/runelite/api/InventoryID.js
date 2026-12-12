import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class InventoryID {
  static FISHING_TRAWLER_REWARD = Object.assign(new InventoryID(), { __enumName: "FISHING_TRAWLER_REWARD" });
  static TRADE = Object.assign(new InventoryID(), { __enumName: "TRADE" });
  static TRADEOTHER = Object.assign(new InventoryID(), { __enumName: "TRADEOTHER" });
  static INVENTORY = Object.assign(new InventoryID(), { __enumName: "INVENTORY" });
  static EQUIPMENT = Object.assign(new InventoryID(), { __enumName: "EQUIPMENT" });
  static BANK = Object.assign(new InventoryID(), { __enumName: "BANK" });
  static PUZZLE_BOX = Object.assign(new InventoryID(), { __enumName: "PUZZLE_BOX" });
  static BARROWS_REWARD = Object.assign(new InventoryID(), { __enumName: "BARROWS_REWARD" });
  static MONKEY_MADNESS_PUZZLE_BOX = Object.assign(new InventoryID(), { __enumName: "MONKEY_MADNESS_PUZZLE_BOX" });
  static DRIFT_NET_FISHING_REWARD = Object.assign(new InventoryID(), { __enumName: "DRIFT_NET_FISHING_REWARD" });
  static KINGDOM_OF_MISCELLANIA = Object.assign(new InventoryID(), { __enumName: "KINGDOM_OF_MISCELLANIA" });
  static CHAMBERS_OF_XERIC_CHEST = Object.assign(new InventoryID(), { __enumName: "CHAMBERS_OF_XERIC_CHEST" });
  static THEATRE_OF_BLOOD_CHEST = Object.assign(new InventoryID(), { __enumName: "THEATRE_OF_BLOOD_CHEST" });
  static SEED_VAULT = Object.assign(new InventoryID(), { __enumName: "SEED_VAULT" });
  static GROUP_STORAGE = Object.assign(new InventoryID(), { __enumName: "GROUP_STORAGE" });
  static GROUP_STORAGE_INV = Object.assign(new InventoryID(), { __enumName: "GROUP_STORAGE_INV" });
  static WILDERNESS_LOOT_CHEST = Object.assign(new InventoryID(), { __enumName: "WILDERNESS_LOOT_CHEST" });
  static TOA_REWARD_CHEST = Object.assign(new InventoryID(), { __enumName: "TOA_REWARD_CHEST" });
  static LUNAR_CHEST = Object.assign(new InventoryID(), { __enumName: "LUNAR_CHEST" });
  static FORTIS_COLOSSEUM_REWARD_CHEST = Object.assign(new InventoryID(), { __enumName: "FORTIS_COLOSSEUM_REWARD_CHEST" });
  name() { return this.__enumName; }
  static values() { return [InventoryID.FISHING_TRAWLER_REWARD, InventoryID.TRADE, InventoryID.TRADEOTHER, InventoryID.INVENTORY, InventoryID.EQUIPMENT, InventoryID.BANK, InventoryID.PUZZLE_BOX, InventoryID.BARROWS_REWARD, InventoryID.MONKEY_MADNESS_PUZZLE_BOX, InventoryID.DRIFT_NET_FISHING_REWARD, InventoryID.KINGDOM_OF_MISCELLANIA, InventoryID.CHAMBERS_OF_XERIC_CHEST, InventoryID.THEATRE_OF_BLOOD_CHEST, InventoryID.SEED_VAULT, InventoryID.GROUP_STORAGE, InventoryID.GROUP_STORAGE_INV, InventoryID.WILDERNESS_LOOT_CHEST, InventoryID.TOA_REWARD_CHEST, InventoryID.LUNAR_CHEST, InventoryID.FORTIS_COLOSSEUM_REWARD_CHEST]; }

  id = 0;

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(id) {
    (this.id = id);
  }

  static __clinitDone = false;
  static __clinit() {
    if (InventoryID.__clinitDone) return;
    InventoryID.__clinitDone = true;
  }

  getId() {
    return this.id;
  }

}

