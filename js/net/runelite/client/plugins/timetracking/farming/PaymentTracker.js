import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { PatchImplementation } from './PatchImplementation.js';
import { ImmutableSet } from '../../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { ChatMessageType } from '../../../../api/ChatMessageType.js';
import { Client } from '../../../../api/Client.js';
import { MenuAction } from '../../../../api/MenuAction.js';
import { ScriptID } from '../../../../api/ScriptID.js';
import { ChatMessage } from '../../../../api/events/ChatMessage.js';
import { GameTick } from '../../../../api/events/GameTick.js';
import { MenuOptionClicked } from '../../../../api/events/MenuOptionClicked.js';
import { ScriptPreFired } from '../../../../api/events/ScriptPreFired.js';
import { InterfaceID } from '../../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../../api/widgets/Widget.js';
import { WidgetModelType } from '../../../../api/widgets/WidgetModelType.js';
import { ConfigManager } from '../../../config/ConfigManager.js';
import { TimeTrackingConfig } from '../TimeTrackingConfig.js';
import { Boolean } from '../../../../../../../tools/runtime/java/lang/Boolean.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { FarmingPatch } from './FarmingPatch.js';
import { FarmingRegion } from './FarmingRegion.js';
import { FarmingWorld } from './FarmingWorld.js';

export class PaymentTracker {
  static __f_PAYMENT_TEXT_done = false;
  static get PAYMENT_TEXT() {
    if (!PaymentTracker.__f_PAYMENT_TEXT_done) { PaymentTracker.__f_PAYMENT_TEXT_done = true; PaymentTracker.__f_PAYMENT_TEXT = ImmutableSet.of_("That'll do nicely, sir. Leave it with me - I'll make sure<br>that patch grows for you.", "That'll do nicely, madam. Leave it with me - I'll make<br>sure that patch grows for you.", "That'll do nicely. Leave it with me - I'll make sure that<br>patch grows for you.", "That'll do nicely, iknami. Leave it with me - I'll make<br>sure that patch grows for you.", "Alright, leave it with me. I'll look after that nursery for<br>you."); }
    return PaymentTracker.__f_PAYMENT_TEXT;
  }
  static set PAYMENT_TEXT(v) { PaymentTracker.__f_PAYMENT_TEXT = v; PaymentTracker.__f_PAYMENT_TEXT_done = true; }
  static __f_FALADOR_DIARY_TEXT_done = false;
  static get FALADOR_DIARY_TEXT() {
    if (!PaymentTracker.__f_FALADOR_DIARY_TEXT_done) { PaymentTracker.__f_FALADOR_DIARY_TEXT_done = true; PaymentTracker.__f_FALADOR_DIARY_TEXT = "The gardener protects your tree for you, free of charge, as a token of gratitude for completing the Falador elite diary."; }
    return PaymentTracker.__f_FALADOR_DIARY_TEXT;
  }
  static set FALADOR_DIARY_TEXT(v) { PaymentTracker.__f_FALADOR_DIARY_TEXT = v; PaymentTracker.__f_FALADOR_DIARY_TEXT_done = true; }
  client;
  configManager;
  farmingWorld;
  lastSelectedOption = 0;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (PaymentTracker.__clinitDone) return;
    PaymentTracker.__clinitDone = true;
  }

  onGameTick(gameTick) {
    let text = this.client.getWidget(InterfaceID.ChatLeft.TEXT);
    if (((text == null) || (!PaymentTracker.PAYMENT_TEXT.contains(text.getText()))))
    {
      return;
    }
    let name = this.client.getWidget(InterfaceID.ChatLeft.NAME);
    let head = this.client.getWidget(InterfaceID.ChatLeft.HEAD);
    if ((((name == null) || (head == null)) || (head.getModelType() != WidgetModelType.NPC_CHATHEAD)))
    {
      return;
    }
    let npcId = head.getModelId();
    let patch = this.findPatchForNpc(npcId);
    if ((patch == null))
    {
      return;
    }
    if (this.getProtectedState(patch))
    {
      return;
    }
    PaymentTracker.log.debug("Detected patch payment for {} ({}) patch {}", name.getText(), npcId, patch);
    this.setProtectedState(patch, true);
  }

  onMenuOptionClicked(opt) {
    let action = opt.getMenuAction();
    if ((action == MenuAction.WIDGET_CONTINUE))
    {
      let w = opt.getWidget();
      if (((((w != null) && (w.getId() == InterfaceID.Chatmenu.OPTIONS)) && (w.getIndex() > (-1))) && PaymentTracker.isPatchOption(w.getText())))
      {
        (this.lastSelectedOption = (w.getIndex() - 1));
        PaymentTracker.log.debug("Selected option via click: {}", this.lastSelectedOption);
      }
    }
    else
    if ((((action == MenuAction.NPC_THIRD_OPTION) || (action == MenuAction.NPC_FOURTH_OPTION)) && opt.getMenuOption().startsWith("Pay")))
    {
      (this.lastSelectedOption = ((action == MenuAction.NPC_THIRD_OPTION) ? 0 : 1));
      PaymentTracker.log.debug("Selected option via npc op: {}", this.lastSelectedOption);
    }
  }

  onChatMessage(event) {
    if (((event.getType() != ChatMessageType.GAMEMESSAGE) || (!__eq(event.getMessage(), PaymentTracker.FALADOR_DIARY_TEXT))))
    {
      return;
    }
    let p = null;
    for (const region of this.farmingWorld.getRegionsForLocation(this.client.getLocalPlayer().getWorldLocation()))
    {
      for (const patch of region.getPatches())
      {
        if ((__eq(region.getName(), "Falador") && (patch.getImplementation() == PatchImplementation.TREE)))
        {
          (p = patch);
        }
      }
    }
    if (((p == null) || this.getProtectedState(p)))
    {
      return;
    }
    PaymentTracker.log.debug("Detected patch protection for {}", p);
    this.setProtectedState(p, true);
  }

  onScriptPreFired(scriptPreFired) {
    if ((scriptPreFired.getScriptId() == ScriptID.CHATBOX_KEYINPUT_MATCHED))
    {
      let intStack = this.client.getIntStack();
      let componentId = intStack[0];
      let subId = intStack[1];
      let w = this.client.getWidget(componentId).getChild(subId);
      if ((((componentId == InterfaceID.Chatmenu.OPTIONS) && (subId > (-1))) && PaymentTracker.isPatchOption(w.getText())))
      {
        (this.lastSelectedOption = (subId - 1));
        PaymentTracker.log.debug("Selected option via keypress: {}", this.lastSelectedOption);
      }
    }
  }

  static isPatchOption(name) {
    PaymentTracker.__clinit();
    if ((name == null))
    {
      return false;
    }
    return (name.contains("Patch") || name.contains("allotment"));
  }

  static configKey(fp) {
    PaymentTracker.__clinit();
    return ((fp.configKey() + ".") + TimeTrackingConfig.PROTECTED);
  }

  setProtectedState(fp, state) {
    if ((!state))
    {
      this.configManager.unsetRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, PaymentTracker.configKey(fp));
    }
    else
    {
      this.configManager.setRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, PaymentTracker.configKey(fp), state);
    }
  }

  getProtectedState(fp) {
    return __eq(Boolean.TRUE, this.configManager.getRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, PaymentTracker.configKey(fp), (Boolean).class));
  }

  findPatchForNpc(npcId) {
    let p = null;
    for (const region of this.farmingWorld.getRegionsForLocation(this.client.getLocalPlayer().getWorldLocation()))
    {
      for (const patch of region.getPatches())
      {
        if ((patch.getFarmer() == npcId))
        {
          if (((patch.getPatchNumber() == (-1)) || (patch.getPatchNumber() == this.lastSelectedOption)))
          {
            (p = patch);
          }
        }
      }
    }
    return p;
  }

}

