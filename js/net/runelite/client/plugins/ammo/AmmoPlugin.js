import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { AmmoCounter } from './AmmoCounter.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Client } from '../../../api/Client.js';
import { EquipmentInventorySlot } from '../../../api/EquipmentInventorySlot.js';
import { Item } from '../../../api/Item.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { ParamID } from '../../../api/ParamID.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Plugin } from '../Plugin.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';

export class AmmoPlugin extends Plugin {
  client;
  clientThread;
  infoBoxManager;
  itemManager;
  counterBox;
  quiverBox;
  isWearingQuiver;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (AmmoPlugin.__clinitDone) return;
    AmmoPlugin.__clinitDone = true;
  }

  startUp() {
    this.clientThread.invokeLater(() => {
      let container = this.client.getItemContainer(InventoryID.WORN);
      if ((container != null))
      {
        this.checkInventory(container);
      }
});
  }

  shutDown() {
    this.infoBoxManager.removeInfoBox(this.counterBox);
    (this.counterBox = null);
    this.removeQuiverInfobox();
  }

  onItemContainerChanged(event) {
    if ((event.getItemContainer() != this.client.getItemContainer(InventoryID.WORN)))
    {
      return;
    }
    this.checkInventory(event.getItemContainer());
  }

  onVarbitChanged(event) {
    if (((event.getVarpId() == VarPlayerID.DIZANAS_QUIVER_TEMP_AMMO_AMOUNT) || (event.getVarpId() == VarPlayerID.DIZANAS_QUIVER_TEMP_AMMO)))
    {
      this.checkQuiver();
    }
  }

  checkInventory(equipment) {
    let cape = equipment.getItem(EquipmentInventorySlot.CAPE.getSlotIdx());
    (this.isWearingQuiver = ((cape != null) && (this.itemManager.getItemComposition(cape.getId()).getIntValue(ParamID.QUIVER_AMMO_AVAILABLE) == 1)));
    this.checkQuiver();
    let weapon = equipment.getItem(EquipmentInventorySlot.WEAPON.getSlotIdx());
    if ((weapon != null))
    {
      let weaponComp = this.itemManager.getItemComposition(weapon.getId());
      if (weaponComp.isStackable())
      {
        this.updateInfobox(weapon, weaponComp);
        return;
      }
    }
    let ammo = equipment.getItem(EquipmentInventorySlot.AMMO.getSlotIdx());
    if ((ammo == null))
    {
      this.removeInfobox();
      return;
    }
    let comp = this.itemManager.getItemComposition(ammo.getId());
    if ((!comp.isStackable()))
    {
      this.removeInfobox();
      return;
    }
    this.updateInfobox(ammo, comp);
  }

  updateInfobox(item, comp) {
    if (((this.counterBox != null) && (this.counterBox.getItemID() == item.getId())))
    {
      this.counterBox.setCount(item.getQuantity());
      return;
    }
    this.removeInfobox();
    let image = this.itemManager.getImage(item.getId(), 5, false);
    (this.counterBox = new AmmoCounter(this, item.getId(), item.getQuantity(), comp.getName(), image));
    this.infoBoxManager.addInfoBox(this.counterBox);
  }

  removeInfobox() {
    this.infoBoxManager.removeInfoBox(this.counterBox);
    (this.counterBox = null);
  }

  checkQuiver() {
    if ((!this.isWearingQuiver))
    {
      this.removeQuiverInfobox();
      return;
    }
    let quiverAmmoId = this.client.getVarpValue(VarPlayerID.DIZANAS_QUIVER_TEMP_AMMO);
    let quiverAmmoCount = this.client.getVarpValue(VarPlayerID.DIZANAS_QUIVER_TEMP_AMMO_AMOUNT);
    if (((quiverAmmoId == (-1)) || (quiverAmmoCount == 0)))
    {
      this.removeQuiverInfobox();
      return;
    }
    this.updateQuiverInfobox(quiverAmmoId, quiverAmmoCount);
  }

  updateQuiverInfobox(itemId, count) {
    if (((this.quiverBox != null) && (this.quiverBox.getItemID() == itemId)))
    {
      this.quiverBox.setCount(count);
      return;
    }
    let comp = this.itemManager.getItemComposition(itemId);
    this.removeQuiverInfobox();
    let image = this.itemManager.getImage(itemId, 5, false);
    (this.quiverBox = new AmmoCounter(this, itemId, count, comp.getName(), image));
    this.infoBoxManager.addInfoBox(this.quiverBox);
  }

  removeQuiverInfobox() {
    this.infoBoxManager.removeInfoBox(this.quiverBox);
    (this.quiverBox = null);
  }

}

