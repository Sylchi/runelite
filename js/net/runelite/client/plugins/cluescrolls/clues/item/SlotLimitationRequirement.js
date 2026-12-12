import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { ItemRequirement } from './ItemRequirement.js';
import { Client } from '../../../../../api/Client.js';
import { EquipmentInventorySlot } from '../../../../../api/EquipmentInventorySlot.js';
import { Item } from '../../../../../api/Item.js';
import { String } from '../../../../../../../../tools/runtime/java/lang/String.js';

export class SlotLimitationRequirement {
  description;
  slots;

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "EquipmentInventorySlot", ctor: () => EquipmentInventorySlot }],
  };

  constructor(description, slots) {
    (this.description = description);
    (this.slots = slots);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SlotLimitationRequirement.__clinitDone) return;
    SlotLimitationRequirement.__clinitDone = true;
  }

  fulfilledBy(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.fulfilledBy$1(...__args);
      if (__args[0] instanceof Item) return this.fulfilledBy$1(...__args);
    }
  }

  fulfilledBy$1(itemId) {
    return false;
  }

  fulfilledBy$1(items) {
    for (const slot of this.slots)
    {
      if ((slot.getSlotIdx() >= items.length))
      {
        continue;
      }
      if ((items[slot.getSlotIdx()].getId() != (-1)))
      {
        return false;
      }
    }
    return true;
  }

  getCollectiveName(client) {
    return this.description;
  }

}

