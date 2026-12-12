import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ZMIData } from './ZMIData.js';
import { Arrays } from '../../../../../../../tools/runtime/java/util/Arrays.js';
import { Client } from '../../../../api/Client.js';
import { ItemContainer } from '../../../../api/ItemContainer.js';
import { MenuAction } from '../../../../api/MenuAction.js';
import { Skill } from '../../../../api/Skill.js';
import { ChatMessage } from '../../../../api/events/ChatMessage.js';
import { ItemContainerChanged } from '../../../../api/events/ItemContainerChanged.js';
import { MenuOptionClicked } from '../../../../api/events/MenuOptionClicked.js';
import { StatChanged } from '../../../../api/events/StatChanged.js';
import { InventoryID } from '../../../../api/gameval/InventoryID.js';
import { VarbitID } from '../../../../api/gameval/VarbitID.js';
import { CrowdsourcingManager } from '../CrowdsourcingManager.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class CrowdsourcingZMI {
  static __f_CHAT_MESSAGE_ZMI_done = false;
  static get CHAT_MESSAGE_ZMI() {
    if (!CrowdsourcingZMI.__f_CHAT_MESSAGE_ZMI_done) { CrowdsourcingZMI.__f_CHAT_MESSAGE_ZMI_done = true; CrowdsourcingZMI.__f_CHAT_MESSAGE_ZMI = "You bind the temple's power into runes."; }
    return CrowdsourcingZMI.__f_CHAT_MESSAGE_ZMI;
  }
  static set CHAT_MESSAGE_ZMI(v) { CrowdsourcingZMI.__f_CHAT_MESSAGE_ZMI = v; CrowdsourcingZMI.__f_CHAT_MESSAGE_ZMI_done = true; }
  manager;
  client;
  gameTickZMI = (-1);
  illegalActionTick = (-1);
  previousRunecraftXp = 0;
  runecraftXpGained = 0;
  previousInventorySnapshot;

  static __fieldAnns = {
    manager: { type: "CrowdsourcingManager", anns: ["Inject"], ctor: () => CrowdsourcingManager },
    client: { type: "Client", anns: ["Inject"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (CrowdsourcingZMI.__clinitDone) return;
    CrowdsourcingZMI.__clinitDone = true;
  }

  getInventorySnapshot() {
    let inventory = this.client.getItemContainer(InventoryID.INV);
    let inventorySnapshot = HashMultiset.create();
    if ((inventory != null))
    {
      Arrays.stream(inventory.getItems()).forEach((item) => inventorySnapshot.add(item.getId(), item.getQuantity()));
    }
    return inventorySnapshot;
  }

  onMenuOptionClicked(menuOptionClicked) {
    let action = menuOptionClicked.getMenuAction();
    if (menuOptionClicked.isItemOp())
    {
      (this.illegalActionTick = this.client.getTickCount());
      return;
    }
    switch (action) {
      case (typeof ITEM_FIRST_OPTION === 'undefined' ? null : ITEM_FIRST_OPTION):
      case (typeof ITEM_SECOND_OPTION === 'undefined' ? null : ITEM_SECOND_OPTION):
      case (typeof ITEM_THIRD_OPTION === 'undefined' ? null : ITEM_THIRD_OPTION):
      case (typeof ITEM_FOURTH_OPTION === 'undefined' ? null : ITEM_FOURTH_OPTION):
      case (typeof ITEM_FIFTH_OPTION === 'undefined' ? null : ITEM_FIFTH_OPTION):
      case (typeof GROUND_ITEM_FIRST_OPTION === 'undefined' ? null : GROUND_ITEM_FIRST_OPTION):
      case (typeof GROUND_ITEM_SECOND_OPTION === 'undefined' ? null : GROUND_ITEM_SECOND_OPTION):
      case (typeof GROUND_ITEM_THIRD_OPTION === 'undefined' ? null : GROUND_ITEM_THIRD_OPTION):
      case (typeof GROUND_ITEM_FOURTH_OPTION === 'undefined' ? null : GROUND_ITEM_FOURTH_OPTION):
      case (typeof GROUND_ITEM_FIFTH_OPTION === 'undefined' ? null : GROUND_ITEM_FIFTH_OPTION):
    }
  }

  onChatMessage(chatMessage) {
    if (__eq(chatMessage.getMessage(), CrowdsourcingZMI.CHAT_MESSAGE_ZMI))
    {
      (this.gameTickZMI = this.client.getTickCount());
      (this.previousRunecraftXp = this.client.getSkillExperience(Skill.RUNECRAFT));
      (this.previousInventorySnapshot = this.getInventorySnapshot());
    }
  }

  onStatChanged(statChanged) {
    if ((this.gameTickZMI == this.client.getTickCount()))
    {
      let currentRunecraftXp = statChanged.getXp();
      (this.runecraftXpGained = (currentRunecraftXp - this.previousRunecraftXp));
    }
  }

  onItemContainerChanged(event) {
    let itemContainerChangedTick = this.client.getTickCount();
    if (((event.getItemContainer() != this.client.getItemContainer(InventoryID.INV)) || (this.gameTickZMI != itemContainerChangedTick)))
    {
      return;
    }
    let tickDelta = (itemContainerChangedTick - this.illegalActionTick);
    let ardougneMedium = (this.client.getVarbitValue(VarbitID.ARDOUGNE_DIARY_MEDIUM_COMPLETE) == 1);
    let runecraftBoostedLevel = this.client.getBoostedSkillLevel(Skill.RUNECRAFT);
    let currentInventorySnapshot = this.getInventorySnapshot();
    let itemsReceived = Multisets.difference(currentInventorySnapshot, this.previousInventorySnapshot);
    let itemsRemoved = Multisets.difference(this.previousInventorySnapshot, currentInventorySnapshot);
    let data = new ZMIData(tickDelta, ardougneMedium, runecraftBoostedLevel, this.runecraftXpGained, itemsReceived, itemsRemoved);
    this.manager.storeEvent(data);
  }

}

