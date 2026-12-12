import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { PickpocketData } from './PickpocketData.js';
import { Pattern } from '../../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { ChatMessageType } from '../../../../api/ChatMessageType.js';
import { Client } from '../../../../api/Client.js';
import { ItemContainer } from '../../../../api/ItemContainer.js';
import { NPC } from '../../../../api/NPC.js';
import { Skill } from '../../../../api/Skill.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { ChatMessage } from '../../../../api/events/ChatMessage.js';
import { MenuOptionClicked } from '../../../../api/events/MenuOptionClicked.js';
import { InventoryID } from '../../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { VarbitID } from '../../../../api/gameval/VarbitID.js';
import { CrowdsourcingManager } from '../CrowdsourcingManager.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class CrowdsourcingThieving {
  static __f_BLACKJACK_SUCCESS_done = false;
  static get BLACKJACK_SUCCESS() {
    if (!CrowdsourcingThieving.__f_BLACKJACK_SUCCESS_done) { CrowdsourcingThieving.__f_BLACKJACK_SUCCESS_done = true; CrowdsourcingThieving.__f_BLACKJACK_SUCCESS = "You smack the bandit over the head and render them unconscious."; }
    return CrowdsourcingThieving.__f_BLACKJACK_SUCCESS;
  }
  static set BLACKJACK_SUCCESS(v) { CrowdsourcingThieving.__f_BLACKJACK_SUCCESS = v; CrowdsourcingThieving.__f_BLACKJACK_SUCCESS_done = true; }
  static __f_BLACKJACK_FAIL_done = false;
  static get BLACKJACK_FAIL() {
    if (!CrowdsourcingThieving.__f_BLACKJACK_FAIL_done) { CrowdsourcingThieving.__f_BLACKJACK_FAIL_done = true; CrowdsourcingThieving.__f_BLACKJACK_FAIL = "Your blow only glances off the bandit's head."; }
    return CrowdsourcingThieving.__f_BLACKJACK_FAIL;
  }
  static set BLACKJACK_FAIL(v) { CrowdsourcingThieving.__f_BLACKJACK_FAIL = v; CrowdsourcingThieving.__f_BLACKJACK_FAIL_done = true; }
  static __f_PICKPOCKET_SUCCESS_done = false;
  static get PICKPOCKET_SUCCESS() {
    if (!CrowdsourcingThieving.__f_PICKPOCKET_SUCCESS_done) { CrowdsourcingThieving.__f_PICKPOCKET_SUCCESS_done = true; CrowdsourcingThieving.__f_PICKPOCKET_SUCCESS = Pattern.compile("You pick .*'s pocket\\."); }
    return CrowdsourcingThieving.__f_PICKPOCKET_SUCCESS;
  }
  static set PICKPOCKET_SUCCESS(v) { CrowdsourcingThieving.__f_PICKPOCKET_SUCCESS = v; CrowdsourcingThieving.__f_PICKPOCKET_SUCCESS_done = true; }
  static __f_PICKPOCKET_FAIL_done = false;
  static get PICKPOCKET_FAIL() {
    if (!CrowdsourcingThieving.__f_PICKPOCKET_FAIL_done) { CrowdsourcingThieving.__f_PICKPOCKET_FAIL_done = true; CrowdsourcingThieving.__f_PICKPOCKET_FAIL = Pattern.compile("You fail to pick .*'s pocket\\."); }
    return CrowdsourcingThieving.__f_PICKPOCKET_FAIL;
  }
  static set PICKPOCKET_FAIL(v) { CrowdsourcingThieving.__f_PICKPOCKET_FAIL = v; CrowdsourcingThieving.__f_PICKPOCKET_FAIL_done = true; }
  client;
  manager;
  lastPickpocketTarget = 0;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    manager: { type: "CrowdsourcingManager", anns: ["Inject"], ctor: () => CrowdsourcingManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (CrowdsourcingThieving.__clinitDone) return;
    CrowdsourcingThieving.__clinitDone = true;
  }

  hasGlovesOfSilence() {
    let equipmentContainer = this.client.getItemContainer(InventoryID.WORN);
    if ((equipmentContainer == null))
    {
      return false;
    }
    return equipmentContainer.contains(ItemID.HUNTING_SILENT_GLOVES);
  }

  hasThievingCape() {
    let equipmentContainer = this.client.getItemContainer(InventoryID.WORN);
    if ((equipmentContainer == null))
    {
      return false;
    }
    return ((equipmentContainer.contains(ItemID.SKILLCAPE_THIEVING) || equipmentContainer.contains(ItemID.SKILLCAPE_THIEVING_TRIMMED)) || equipmentContainer.contains(ItemID.SKILLCAPE_MAX_WORN));
  }

  getArdougneDiary() {
    let easy = this.client.getVarbitValue(VarbitID.ARDOUGNE_DIARY_EASY_COMPLETE);
    let medium = this.client.getVarbitValue(VarbitID.ARDOUGNE_DIARY_MEDIUM_COMPLETE);
    let hard = this.client.getVarbitValue(VarbitID.ARDOUGNE_DIARY_HARD_COMPLETE);
    let elite = this.client.getVarbitValue(VarbitID.ARDOUGNE_DIARY_ELITE_COMPLETE);
    return (((easy + (2 * medium)) + (4 * hard)) + (8 * elite));
  }

  onChatMessage(event) {
    if ((event.getType() != ChatMessageType.SPAM))
    {
      return;
    }
    let message = event.getMessage();
    if ((((__eq(CrowdsourcingThieving.BLACKJACK_SUCCESS, message) || __eq(CrowdsourcingThieving.BLACKJACK_FAIL, message)) || CrowdsourcingThieving.PICKPOCKET_FAIL.matcher(message).matches()) || CrowdsourcingThieving.PICKPOCKET_SUCCESS.matcher(message).matches()))
    {
      let location = this.client.getLocalPlayer().getWorldLocation();
      let ardougneDiary = this.getArdougneDiary();
      let silence = this.hasGlovesOfSilence();
      let thievingCape = this.hasThievingCape();
      let thievingLevel = this.client.getBoostedSkillLevel(Skill.THIEVING);
      let data = new PickpocketData(thievingLevel, this.lastPickpocketTarget, message, location, silence, thievingCape, ardougneDiary);
      this.manager.storeEvent(data);
    }
  }

  onMenuOptionClicked(event) {
    if ((__eq(event.getMenuOption(), "Pickpocket") || __eq(event.getMenuOption(), "Knock-Out")))
    {
      let npc = event.getMenuEntry().getNpc();
      (this.lastPickpocketTarget = ((npc != null) ? npc.getId() : (-1)));
    }
  }

}

