import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { CookingData } from './CookingData.js';
import { ChatMessageType } from '../../../../api/ChatMessageType.js';
import { Client } from '../../../../api/Client.js';
import { ItemContainer } from '../../../../api/ItemContainer.js';
import { MenuAction } from '../../../../api/MenuAction.js';
import { Player } from '../../../../api/Player.js';
import { Skill } from '../../../../api/Skill.js';
import { ChatMessage } from '../../../../api/events/ChatMessage.js';
import { MenuOptionClicked } from '../../../../api/events/MenuOptionClicked.js';
import { InterfaceID } from '../../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { VarbitID } from '../../../../api/gameval/VarbitID.js';
import { CrowdsourcingManager } from '../CrowdsourcingManager.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class CrowdsourcingCooking {
  static __f_HOSIDIUS_KITCHEN_REGION_done = false;
  static get HOSIDIUS_KITCHEN_REGION() {
    if (!CrowdsourcingCooking.__f_HOSIDIUS_KITCHEN_REGION_done) { CrowdsourcingCooking.__f_HOSIDIUS_KITCHEN_REGION_done = true; CrowdsourcingCooking.__f_HOSIDIUS_KITCHEN_REGION = 6712; }
    return CrowdsourcingCooking.__f_HOSIDIUS_KITCHEN_REGION;
  }
  static set HOSIDIUS_KITCHEN_REGION(v) { CrowdsourcingCooking.__f_HOSIDIUS_KITCHEN_REGION = v; CrowdsourcingCooking.__f_HOSIDIUS_KITCHEN_REGION_done = true; }
  manager;
  client;
  lastGameObjectClicked = 0;

  static __fieldAnns = {
    manager: { type: "CrowdsourcingManager", anns: ["Inject"], ctor: () => CrowdsourcingManager },
    client: { type: "Client", anns: ["Inject"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (CrowdsourcingCooking.__clinitDone) return;
    CrowdsourcingCooking.__clinitDone = true;
  }

  hasCookingGauntlets() {
    let equipmentContainer = this.client.getItemContainer(InventoryID.WORN);
    if ((equipmentContainer == null))
    {
      return false;
    }
    return equipmentContainer.contains(ItemID.GAUNTLETS_OF_COOKING);
  }

  onChatMessage(event) {
    if ((event.getType() != ChatMessageType.SPAM))
    {
      return;
    }
    let message = event.getMessage();
    if ((((((((((((((((message.startsWith("You successfully cook") || message.startsWith("You successfully bake")) || message.startsWith("You successfully fry")) || message.startsWith("You manage to cook")) || message.startsWith("You roast a")) || message.startsWith("You spit-roast")) || message.startsWith("You cook")) || __eq(message, "You burn the mushroom in the fire.")) || message.startsWith("Eventually the Jubbly")) || message.startsWith("Unfortunately the Jubbly")) || message.startsWith("You accidentally burn")) || message.startsWith("You half-cook")) || message.startsWith("The undead meat is now cooked")) || message.startsWith("The undead chicken is now cooked")) || message.startsWith("You successfully scramble")) || message.startsWith("You accidentally spoil")))
    {
      let inHosidiusKitchen = false;
      let local = this.client.getLocalPlayer();
      if (((local != null) && (local.getWorldLocation().getRegionID() == CrowdsourcingCooking.HOSIDIUS_KITCHEN_REGION)))
      {
        (inHosidiusKitchen = true);
      }
      let cookingLevel = this.client.getBoostedSkillLevel(Skill.COOKING);
      let hasCookingGauntlets = hasCookingGauntlets();
      let kourendElite = (this.client.getVarbitValue(VarbitID.KOUREND_DIARY_ELITE_COMPLETE) == 1);
      let data = new CookingData(message, hasCookingGauntlets, inHosidiusKitchen, kourendElite, this.lastGameObjectClicked, cookingLevel);
      this.manager.storeEvent(data);
    }
  }

  onMenuOptionClicked(menuOptionClicked) {
    let action = menuOptionClicked.getMenuAction();
    if (((((((action == MenuAction.GAME_OBJECT_FIRST_OPTION) || (action == MenuAction.GAME_OBJECT_SECOND_OPTION)) || (action == MenuAction.GAME_OBJECT_THIRD_OPTION)) || (action == MenuAction.GAME_OBJECT_FOURTH_OPTION)) || (action == MenuAction.GAME_OBJECT_FIFTH_OPTION)) || (((action == MenuAction.WIDGET_TARGET_ON_GAME_OBJECT) && (this.client.getSelectedWidget() != null)) && (this.client.getSelectedWidget().getId() == InterfaceID.Inventory.ITEMS))))
    {
      (this.lastGameObjectClicked = menuOptionClicked.getId());
    }
  }

}

