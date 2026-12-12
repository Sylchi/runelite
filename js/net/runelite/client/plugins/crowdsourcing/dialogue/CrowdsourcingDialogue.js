import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ChatMessageData } from './ChatMessageData.js';
import { DialogueOptionsData } from './DialogueOptionsData.js';
import { DoubleSpriteTextData } from './DoubleSpriteTextData.js';
import { NpcDialogueData } from './NpcDialogueData.js';
import { PlayerDialogueData } from './PlayerDialogueData.js';
import { SpriteTextData } from './SpriteTextData.js';
import { StartEndData } from './StartEndData.js';
import { ChatMessageType } from '../../../../api/ChatMessageType.js';
import { Client } from '../../../../api/Client.js';
import { ChatMessage } from '../../../../api/events/ChatMessage.js';
import { GameTick } from '../../../../api/events/GameTick.js';
import { InterfaceID } from '../../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../../api/widgets/Widget.js';
import { CrowdsourcingManager } from '../CrowdsourcingManager.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class CrowdsourcingDialogue {
  static __f_USERNAME_TOKEN_done = false;
  static get USERNAME_TOKEN() {
    if (!CrowdsourcingDialogue.__f_USERNAME_TOKEN_done) { CrowdsourcingDialogue.__f_USERNAME_TOKEN_done = true; CrowdsourcingDialogue.__f_USERNAME_TOKEN = "%USERNAME%"; }
    return CrowdsourcingDialogue.__f_USERNAME_TOKEN;
  }
  static set USERNAME_TOKEN(v) { CrowdsourcingDialogue.__f_USERNAME_TOKEN = v; CrowdsourcingDialogue.__f_USERNAME_TOKEN_done = true; }
  client;
  manager;
  inDialogue = false;
  lastDialogueText = null;
  lastItemId1 = (-1);
  lastItemId2 = (-1);
  dialogueOptions;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    manager: { type: "CrowdsourcingManager", anns: ["Inject"], ctor: () => CrowdsourcingManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (CrowdsourcingDialogue.__clinitDone) return;
    CrowdsourcingDialogue.__clinitDone = true;
  }

  sanitize(dialogue) {
    let username = this.client.getLocalPlayer().getName();
    return dialogue.replace(" ", " ").replace(username, CrowdsourcingDialogue.USERNAME_TOKEN);
  }

  onGameTick(tick) {
    let npcDialogueTextWidget = this.client.getWidget(InterfaceID.ChatLeft.TEXT);
    let playerDialogueTextWidget = this.client.getWidget(InterfaceID.ChatRight.TEXT);
    let playerDialogueOptionsWidget = this.client.getWidget(InterfaceID.Chatmenu.OPTIONS);
    let spriteWidget = this.client.getWidget(InterfaceID.Objectbox.ITEM);
    let spriteTextWidget = this.client.getWidget(InterfaceID.Objectbox.TEXT);
    let doubleSpriteTextWidget = this.client.getWidget(InterfaceID.ObjectboxDouble.TEXT);
    let doubleSprite1Widget = this.client.getWidget(InterfaceID.ObjectboxDouble.MODEL1);
    let doubleSprite2Widget = this.client.getWidget(InterfaceID.ObjectboxDouble.MODEL2);
    if (((!this.inDialogue) && (((((npcDialogueTextWidget != null) || (playerDialogueTextWidget != null)) || (playerDialogueOptionsWidget != null)) || (spriteTextWidget != null)) || (doubleSpriteTextWidget != null))))
    {
      (this.inDialogue = true);
      this.manager.storeEvent(new StartEndData(true));
    }
    else
    if ((((((this.inDialogue && (npcDialogueTextWidget == null)) && (playerDialogueTextWidget == null)) && (playerDialogueOptionsWidget == null)) && (spriteTextWidget == null)) && (doubleSpriteTextWidget == null)))
    {
      (this.inDialogue = false);
      this.manager.storeEvent(new StartEndData(false));
      (this.lastDialogueText = null);
    }
    if (((npcDialogueTextWidget != null) && (!__eq(npcDialogueTextWidget.getText(), this.lastDialogueText))))
    {
      (this.lastDialogueText = npcDialogueTextWidget.getText());
      let npcName = this.client.getWidget(InterfaceID.ChatLeft.NAME).getText();
      let data = new NpcDialogueData(this.sanitize(this.lastDialogueText), npcName);
      this.manager.storeEvent(data);
    }
    if (((playerDialogueTextWidget != null) && (!__eq(playerDialogueTextWidget.getText(), this.lastDialogueText))))
    {
      (this.lastDialogueText = playerDialogueTextWidget.getText());
      let data = new PlayerDialogueData(this.sanitize(this.lastDialogueText));
      this.manager.storeEvent(data);
    }
    if (((playerDialogueOptionsWidget != null) && (playerDialogueOptionsWidget.getChildren() != this.dialogueOptions)))
    {
      (this.lastDialogueText = null);
      (this.dialogueOptions = playerDialogueOptionsWidget.getChildren());
      let optionsText = new Array(this.dialogueOptions.length);
      for (let i = 0; (i < this.dialogueOptions.length); (i++))
      {
        (optionsText[i] = this.sanitize(this.dialogueOptions[i].getText()));
      }
      let data = new DialogueOptionsData(optionsText);
      this.manager.storeEvent(data);
    }
    if ((((spriteWidget != null) && (spriteTextWidget != null)) && ((!__eq(spriteTextWidget.getText(), this.lastDialogueText)) || (spriteWidget.getItemId() != this.lastItemId1))))
    {
      (this.lastItemId1 = spriteWidget.getItemId());
      (this.lastDialogueText = spriteTextWidget.getText());
      let data = new SpriteTextData(this.sanitize(this.lastDialogueText), this.lastItemId1);
      this.manager.storeEvent(data);
    }
    if ((((doubleSprite1Widget != null) && (doubleSpriteTextWidget != null)) && (((!__eq(doubleSpriteTextWidget.getText(), this.lastDialogueText)) || (doubleSprite1Widget.getItemId() != this.lastItemId1)) || (doubleSprite2Widget.getItemId() != this.lastItemId2))))
    {
      (this.lastItemId1 = doubleSprite1Widget.getItemId());
      (this.lastItemId2 = doubleSprite2Widget.getItemId());
      (this.lastDialogueText = doubleSpriteTextWidget.getText());
      let data = new DoubleSpriteTextData(this.sanitize(this.lastDialogueText), this.lastItemId1, this.lastItemId2);
      this.manager.storeEvent(data);
    }
  }

  onChatMessage(chatMessage) {
    if ((((chatMessage.getType() == ChatMessageType.DIALOG) || (chatMessage.getType() == ChatMessageType.MESBOX)) && (this.client.getLocalPlayer().getName() != null)))
    {
      let data = new ChatMessageData(this.sanitize(chatMessage.getMessage()), chatMessage.getType());
      this.manager.storeEvent(data);
    }
  }

}

