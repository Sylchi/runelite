import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Client } from '../../../../api/Client.js';
import { EquipmentInventorySlot } from '../../../../api/EquipmentInventorySlot.js';
import { Item } from '../../../../api/Item.js';
import { ItemContainer } from '../../../../api/ItemContainer.js';
import { InventoryID } from '../../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { ItemVariationMapping } from '../../../game/ItemVariationMapping.js';
import { StatBoost } from '../StatBoost.js';
import { PRAYER } from '../stats/Stats.js';

export class PrayerPotion extends StatBoost {
  static __f_BASE_PERC_done = false;
  static get BASE_PERC() {
    if (!PrayerPotion.__f_BASE_PERC_done) { PrayerPotion.__f_BASE_PERC_done = true; PrayerPotion.__f_BASE_PERC = 0.25; }
    return PrayerPotion.__f_BASE_PERC;
  }
  static set BASE_PERC(v) { PrayerPotion.__f_BASE_PERC = v; PrayerPotion.__f_BASE_PERC_done = true; }
  delta = 0;
  perc;
  static __f_RING_SLOT_done = false;
  static get RING_SLOT() {
    if (!PrayerPotion.__f_RING_SLOT_done) { PrayerPotion.__f_RING_SLOT_done = true; PrayerPotion.__f_RING_SLOT = EquipmentInventorySlot.RING.getSlotIdx(); }
    return PrayerPotion.__f_RING_SLOT;
  }
  static set RING_SLOT(v) { PrayerPotion.__f_RING_SLOT = v; PrayerPotion.__f_RING_SLOT_done = true; }
  static __f_CAPE_SLOT_done = false;
  static get CAPE_SLOT() {
    if (!PrayerPotion.__f_CAPE_SLOT_done) { PrayerPotion.__f_CAPE_SLOT_done = true; PrayerPotion.__f_CAPE_SLOT = EquipmentInventorySlot.CAPE.getSlotIdx(); }
    return PrayerPotion.__f_CAPE_SLOT;
  }
  static set CAPE_SLOT(v) { PrayerPotion.__f_CAPE_SLOT = v; PrayerPotion.__f_CAPE_SLOT_done = true; }

  static __ctorParams = {
    1: [{ type: "int" }],
    2: [{ type: "int" }, { type: "double" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'number') {
      super(...__args);
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number') {
      super(PRAYER, false);
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done) super(...__args);
  }

  __ctor0(delta) {
    this.__ctor1(delta, PrayerPotion.BASE_PERC);
  }

  __ctor1(delta, perc) {
    (this.delta = delta);
    (this.perc = perc);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PrayerPotion.__clinitDone) return;
    PrayerPotion.__clinitDone = true;
  }

  heals(client) {
    let hasHolyWrench = false;
    let equipContainer = client.getItemContainer(InventoryID.WORN);
    if ((equipContainer != null))
    {
      let cape = equipContainer.getItem(PrayerPotion.CAPE_SLOT);
      let ring = equipContainer.getItem(PrayerPotion.RING_SLOT);
      (hasHolyWrench = ((ring != null) && ItemVariationMapping.getVariations(ItemID.ROTG).stream().filter((itemId) => (itemId != ItemID.ROTG)).anyMatch((itemId) => (itemId == ring.getId()))));
      if ((cape != null))
      {
        let capeId = cape.getId();
        (hasHolyWrench |= ItemVariationMapping.getVariations(ItemID.SKILLCAPE_PRAYER).contains(capeId));
        (hasHolyWrench |= ItemVariationMapping.getVariations(ItemID.SKILLCAPE_MAX).contains(capeId));
      }
    }
    if ((!hasHolyWrench))
    {
      let invContainer = client.getItemContainer(InventoryID.INV);
      if ((invContainer != null))
      {
        for (const itemStack of invContainer.getItems())
        {
          let item = itemStack.getId();
          (hasHolyWrench = (item == ItemID.DEAL_WRENCH_BLESSED));
          (hasHolyWrench |= ItemVariationMapping.getVariations(ItemID.SKILLCAPE_PRAYER).contains(item));
          (hasHolyWrench |= ItemVariationMapping.getVariations(ItemID.SKILLCAPE_MAX).contains(item));
          if (hasHolyWrench)
          {
            break;
          }
        }
      }
    }
    let percent = (hasHolyWrench ? (this.perc + 0.02) : this.perc);
    let max = getStat().getMaximum(client);
    return (((((max * percent)) | 0) * ((this.delta >= 0) ? 1 : (-1))) + this.delta);
  }

}

