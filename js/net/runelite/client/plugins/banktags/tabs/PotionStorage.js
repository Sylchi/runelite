import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Arrays } from '../../../../../../../tools/runtime/java/util/Arrays.js';
import { HashSet } from '../../../../../../../tools/runtime/java/util/HashSet.js';
import { Client } from '../../../../api/Client.js';
import { EnumComposition } from '../../../../api/EnumComposition.js';
import { EnumID } from '../../../../api/EnumID.js';
import { ScriptID } from '../../../../api/ScriptID.js';
import { ClientTick } from '../../../../api/events/ClientTick.js';
import { VarbitChanged } from '../../../../api/events/VarbitChanged.js';
import { WidgetClosed } from '../../../../api/events/WidgetClosed.js';
import { InterfaceID } from '../../../../api/gameval/InterfaceID.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { VarPlayerID } from '../../../../api/gameval/VarPlayerID.js';
import { Widget } from '../../../../api/widgets/Widget.js';
import { WidgetType } from '../../../../api/widgets/WidgetType.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { BankSearch } from '../../bank/BankSearch.js';
import { BankTag } from '../BankTag.js';
import { BankTagsPlugin } from '../BankTagsPlugin.js';

export class Potion {
  idx = 0;
  potionEnum;
  itemId = 0;
  doses = 0;
  withdrawDoses = 0;

  static __clinitDone = false;
  static __clinit() {
    if (Potion.__clinitDone) return;
    Potion.__clinitDone = true;
  }

  withdrawChildId() {
    return (this.idx * PotionStorage.COMPONENTS_PER_POTION);
  }

  dosesChildId() {
    return (this.withdrawChildId() + 1);
  }

}

export class PotionStorage {
  static __f_BANKTAB_POTIONSTORE_done = false;
  static get BANKTAB_POTIONSTORE() {
    if (!PotionStorage.__f_BANKTAB_POTIONSTORE_done) { PotionStorage.__f_BANKTAB_POTIONSTORE_done = true; PotionStorage.__f_BANKTAB_POTIONSTORE = 15; }
    return PotionStorage.__f_BANKTAB_POTIONSTORE;
  }
  static set BANKTAB_POTIONSTORE(v) { PotionStorage.__f_BANKTAB_POTIONSTORE = v; PotionStorage.__f_BANKTAB_POTIONSTORE_done = true; }
  static __f_COMPONENTS_PER_POTION_done = false;
  static get COMPONENTS_PER_POTION() {
    if (!PotionStorage.__f_COMPONENTS_PER_POTION_done) { PotionStorage.__f_COMPONENTS_PER_POTION_done = true; PotionStorage.__f_COMPONENTS_PER_POTION = 5; }
    return PotionStorage.__f_COMPONENTS_PER_POTION;
  }
  static set COMPONENTS_PER_POTION(v) { PotionStorage.__f_COMPONENTS_PER_POTION = v; PotionStorage.__f_COMPONENTS_PER_POTION_done = true; }
  client;
  plugin;
  itemManager;
  bankSearch;
  potions;
  cachePotions;
  layout;
  potionStoreVars;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (PotionStorage.__clinitDone) return;
    PotionStorage.__clinitDone = true;
  }

  onClientTick(event) {
    if (this.cachePotions)
    {
      PotionStorage.log.debug("Rebuilding potions");
      (this.cachePotions = false);
      this.rebuildPotions();
      let w = this.client.getWidget(InterfaceID.Bankmain.POTIONSTORE_ITEMS);
      if (((w != null) && (this.potionStoreVars == null)))
      {
        let trigger = w.getVarTransmitTrigger();
        (this.potionStoreVars = new HashSet());
        Arrays.stream(trigger).forEach(__mref(this.potionStoreVars, "add"));
      }
      if (this.layout)
      {
        (this.layout = false);
        let activeTag = this.plugin.getActiveBankTag();
        if ((activeTag != null))
        {
          this.bankSearch.layoutBank();
        }
      }
    }
  }

  onVarbitChanged(varbitChanged) {
    let id = varbitChanged.getVarpId();
    if (((((((((this.potionStoreVars != null) && this.potionStoreVars.contains(id)) || (id == VarPlayerID.POTIONSTORE_BASE_VAR_1)) || (id == VarPlayerID.POTIONSTORE_BASE_VAR_2)) || (id == VarPlayerID.POTIONSTORE_BASE_VAR_3)) || (id == VarPlayerID.POTIONSTORE_BASE_VAR_4)) || (id == VarPlayerID.POTIONSTORE_BASE_VAR_5)) || (id == VarPlayerID.POTIONSTORE_BASE_VAR_6)))
    {
      (this.cachePotions = true);
      (this.layout = true);
    }
  }

  onWidgetClosed(event) {
    if (((event.getGroupId() == InterfaceID.BANKMAIN) && event.isUnload()))
    {
      PotionStorage.log.debug("Invalidating potions");
      (this.potions = null);
    }
  }

  rebuildPotions() {
    let potionStorePotions = this.client.getEnum(EnumID.POTIONSTORE_POTIONS);
    let potionStoreUnfinishedPotions = this.client.getEnum(EnumID.POTIONSTORE_UNFINISHED_POTIONS);
    (this.potions = new Array((potionStorePotions.size() + potionStoreUnfinishedPotions.size())));
    let potionsIdx = 0;
    for (const e of [potionStorePotions, potionStoreUnfinishedPotions])
    {
      for (const potionEnumId of e.getIntVals())
      {
        let potionEnum = this.client.getEnum(potionEnumId);
        this.client.runScript(ScriptID.POTIONSTORE_DOSES, potionEnumId);
        let doses = this.client.getIntStack()[0];
        this.client.runScript(ScriptID.POTIONSTORE_WITHDRAW_DOSES, potionEnumId);
        let withdrawDoses = this.client.getIntStack()[0];
        /* unhandled stmt postinc */;
        potionsIdx;
      }
    }
  }

  matches(bank, itemId) {
    if ((itemId == ItemID.VIAL_EMPTY))
    {
      if (this.hasVialsInPotionStorage())
      {
        return ItemID.VIAL_EMPTY;
      }
      return (-1);
    }
    if ((this.potions == null))
    {
      return (-1);
    }
    for (const potion of this.potions)
    {
      if ((potion == null))
      {
        continue;
      }
      let potionEnum = potion.potionEnum;
      let potionItemId1 = potionEnum.getIntValue(1);
      let potionItemId2 = potionEnum.getIntValue(2);
      let potionItemId3 = potionEnum.getIntValue(3);
      let potionItemId4 = potionEnum.getIntValue(4);
      if (((((potionItemId1 == itemId) || (potionItemId2 == itemId)) || (potionItemId3 == itemId)) || (potionItemId4 == itemId)))
      {
        let potionStoreItem = potionEnum.getIntValue(potion.withdrawDoses);
        if (PotionStorage.log.isDebugEnabled())
        {
          PotionStorage.log.debug("Item {} matches a potion from potion store {}", itemId, this.itemManager.getItemComposition(potionStoreItem).getName());
        }
        return potionStoreItem;
      }
    }
    return (-1);
  }

  count(itemId) {
    if ((itemId == ItemID.VIAL_EMPTY))
    {
      return this.getVialsInPotionStorage();
    }
    if ((this.potions == null))
    {
      return 0;
    }
    for (const potion of this.potions)
    {
      if (((potion != null) && (potion.itemId == itemId)))
      {
        return (Math.trunc(potion.doses / potion.withdrawDoses));
      }
    }
    return 0;
  }

  findPotion(itemId) {
    if ((this.potions == null))
    {
      return null;
    }
    for (const potion of this.potions)
    {
      if (((potion != null) && (potion.itemId == itemId)))
      {
        return potion;
      }
    }
    return null;
  }

  hasVialsInPotionStorage() {
    return (this.getVialsInPotionStorage() > 0);
  }

  getVialsInPotionStorage() {
    return this.client.getVarpValue(VarPlayerID.POTIONSTORE_VIALS);
  }

  getVialsChildIdx() {
    return ((this.hasVialsInPotionStorage() && (this.potions != null)) ? ((this.potions.length * PotionStorage.COMPONENTS_PER_POTION) + 4) : (-1));
  }

  prepareWidgets() {
    let potStoreContent = this.client.getWidget(InterfaceID.Bankmain.POTIONSTORE_ITEMS);
    if ((potStoreContent.getChildren() == null))
    {
      let childIdx = 0;
      for (let i = 0; (i < this.potions.length); (i++))
      {
        for (let j = 0; (j < PotionStorage.COMPONENTS_PER_POTION); (j++))
        {
          potStoreContent.createChild((childIdx++), WidgetType.GRAPHIC);
        }
      }
      potStoreContent.createChild((childIdx++), WidgetType.GRAPHIC);
      potStoreContent.createChild((childIdx++), WidgetType.RECTANGLE);
      potStoreContent.createChild((childIdx++), WidgetType.TEXT);
      potStoreContent.createChild((childIdx++), WidgetType.RECTANGLE);
      potStoreContent.createChild((childIdx++), WidgetType.TEXT);
    }
  }

}

