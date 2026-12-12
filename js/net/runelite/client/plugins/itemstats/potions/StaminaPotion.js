import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Client } from '../../../../api/Client.js';
import { EquipmentInventorySlot } from '../../../../api/EquipmentInventorySlot.js';
import { Item } from '../../../../api/Item.js';
import { ItemContainer } from '../../../../api/ItemContainer.js';
import { InventoryID } from '../../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { StatBoost } from '../StatBoost.js';
import { RUN_ENERGY } from '../stats/Stats.js';

export class StaminaPotion extends StatBoost {
  baseRestore = 0;

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(baseRestore) {
    super(RUN_ENERGY, false);
    (this.baseRestore = baseRestore);
  }

  static __clinitDone = false;
  static __clinit() {
    if (StaminaPotion.__clinitDone) return;
    StaminaPotion.__clinitDone = true;
  }

  heals(client) {
    let equipContainer = client.getItemContainer(InventoryID.WORN);
    if ((equipContainer != null))
    {
      let ring = equipContainer.getItem(EquipmentInventorySlot.RING.getSlotIdx());
      if (((ring != null) && (ring.getId() == ItemID.RING_OF_ENDURANCE)))
      {
        return (this.baseRestore * 2);
      }
    }
    return this.baseRestore;
  }

}

