import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ItemEquipmentStats } from './ItemEquipmentStats.js';

export class ItemStats {
  equipable;
  weight;
  geLimit = 0;
  equipment;

  static __fieldAnns = {
    geLimit: { type: "int", anns: ["SerializedName(ge_limit)"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ItemStats.__clinitDone) return;
    ItemStats.__clinitDone = true;
  }

  toHttpApiFormat() {
    let equipment = ((this.equipment == null) ? null : this.equipment.toHttpApiFormat());
    return new net.runelite.http.api.item.ItemStats(this.equipable, this.weight, this.geLimit, equipment);
  }

}

