import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ItemChargeType } from './ItemChargeType.js';

export class ItemWithConfig {
  static DODGY_NECKLACE = Object.assign(new ItemWithConfig(), { __enumName: "DODGY_NECKLACE" });
  static BINDING_NECKLACE = Object.assign(new ItemWithConfig(), { __enumName: "BINDING_NECKLACE" });
  static EXPLORERS_RING_1 = Object.assign(new ItemWithConfig(), { __enumName: "EXPLORERS_RING_1" });
  static EXPLORERS_RING_2 = Object.assign(new ItemWithConfig(), { __enumName: "EXPLORERS_RING_2" });
  static EXPLORERS_RING_3 = Object.assign(new ItemWithConfig(), { __enumName: "EXPLORERS_RING_3" });
  static EXPLORERS_RING_4 = Object.assign(new ItemWithConfig(), { __enumName: "EXPLORERS_RING_4" });
  static RING_OF_FORGING = Object.assign(new ItemWithConfig(), { __enumName: "RING_OF_FORGING" });
  static AMULET_OF_CHEMISTRY = Object.assign(new ItemWithConfig(), { __enumName: "AMULET_OF_CHEMISTRY" });
  static AMULET_OF_BOUNTY = Object.assign(new ItemWithConfig(), { __enumName: "AMULET_OF_BOUNTY" });
  static BRACELET_OF_SLAUGHTER = Object.assign(new ItemWithConfig(), { __enumName: "BRACELET_OF_SLAUGHTER" });
  static EXPEDITIOUS_BRACELET = Object.assign(new ItemWithConfig(), { __enumName: "EXPEDITIOUS_BRACELET" });
  static CHRONICLE = Object.assign(new ItemWithConfig(), { __enumName: "CHRONICLE" });
  static BLOOD_ESSENCE = Object.assign(new ItemWithConfig(), { __enumName: "BLOOD_ESSENCE" });
  static BRACELET_OF_CLAY = Object.assign(new ItemWithConfig(), { __enumName: "BRACELET_OF_CLAY" });
  name() { return this.__enumName; }
  static values() { return [ItemWithConfig.DODGY_NECKLACE, ItemWithConfig.BINDING_NECKLACE, ItemWithConfig.EXPLORERS_RING_1, ItemWithConfig.EXPLORERS_RING_2, ItemWithConfig.EXPLORERS_RING_3, ItemWithConfig.EXPLORERS_RING_4, ItemWithConfig.RING_OF_FORGING, ItemWithConfig.AMULET_OF_CHEMISTRY, ItemWithConfig.AMULET_OF_BOUNTY, ItemWithConfig.BRACELET_OF_SLAUGHTER, ItemWithConfig.EXPEDITIOUS_BRACELET, ItemWithConfig.CHRONICLE, ItemWithConfig.BLOOD_ESSENCE, ItemWithConfig.BRACELET_OF_CLAY]; }

  itemId = 0;
  configKey;
  type;
  static ID_MAP;

  getItemId() {
    return this.itemId;
  }

  setItemId(v) {
    this.itemId = v;
  }

  getConfigKey() {
    return this.configKey;
  }

  setConfigKey(v) {
    this.configKey = v;
  }

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  constructor(a0, a1, a2) {
    this.itemId = a0;
    this.configKey = a1;
    this.type = a2;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemWithConfig.__clinitDone) return;
    ItemWithConfig.__clinitDone = true;
    let builder = new ImmutableMap.Builder();
    for (const item of values())
    {
      builder.put(item.getItemId(), item);
    }
    (ItemWithConfig.ID_MAP = builder.build());
  }

  static findItem(itemId) {
    ItemWithConfig.__clinit();
    return ItemWithConfig.ID_MAP.get_(itemId);
  }

}

