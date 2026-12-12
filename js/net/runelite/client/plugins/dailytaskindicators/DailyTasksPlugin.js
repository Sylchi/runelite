import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DailyTasksConfig } from './DailyTasksConfig.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { ChatColorType } from '../../chat/ChatColorType.js';
import { ChatMessageBuilder } from '../../chat/ChatMessageBuilder.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';

export class DailyTasksPlugin extends Plugin {
  static __f_ONE_DAY_done = false;
  static get ONE_DAY() {
    if (!DailyTasksPlugin.__f_ONE_DAY_done) { DailyTasksPlugin.__f_ONE_DAY_done = true; DailyTasksPlugin.__f_ONE_DAY = 86400000; }
    return DailyTasksPlugin.__f_ONE_DAY;
  }
  static set ONE_DAY(v) { DailyTasksPlugin.__f_ONE_DAY = v; DailyTasksPlugin.__f_ONE_DAY_done = true; }
  static __f_HERB_BOX_MESSAGE_done = false;
  static get HERB_BOX_MESSAGE() {
    if (!DailyTasksPlugin.__f_HERB_BOX_MESSAGE_done) { DailyTasksPlugin.__f_HERB_BOX_MESSAGE_done = true; DailyTasksPlugin.__f_HERB_BOX_MESSAGE = "You have herb boxes waiting to be collected at NMZ."; }
    return DailyTasksPlugin.__f_HERB_BOX_MESSAGE;
  }
  static set HERB_BOX_MESSAGE(v) { DailyTasksPlugin.__f_HERB_BOX_MESSAGE = v; DailyTasksPlugin.__f_HERB_BOX_MESSAGE_done = true; }
  static __f_HERB_BOX_MAX_done = false;
  static get HERB_BOX_MAX() {
    if (!DailyTasksPlugin.__f_HERB_BOX_MAX_done) { DailyTasksPlugin.__f_HERB_BOX_MAX_done = true; DailyTasksPlugin.__f_HERB_BOX_MAX = 15; }
    return DailyTasksPlugin.__f_HERB_BOX_MAX;
  }
  static set HERB_BOX_MAX(v) { DailyTasksPlugin.__f_HERB_BOX_MAX = v; DailyTasksPlugin.__f_HERB_BOX_MAX_done = true; }
  static __f_HERB_BOX_COST_done = false;
  static get HERB_BOX_COST() {
    if (!DailyTasksPlugin.__f_HERB_BOX_COST_done) { DailyTasksPlugin.__f_HERB_BOX_COST_done = true; DailyTasksPlugin.__f_HERB_BOX_COST = 9500; }
    return DailyTasksPlugin.__f_HERB_BOX_COST;
  }
  static set HERB_BOX_COST(v) { DailyTasksPlugin.__f_HERB_BOX_COST = v; DailyTasksPlugin.__f_HERB_BOX_COST_done = true; }
  static __f_STAVES_MESSAGE_done = false;
  static get STAVES_MESSAGE() {
    if (!DailyTasksPlugin.__f_STAVES_MESSAGE_done) { DailyTasksPlugin.__f_STAVES_MESSAGE_done = true; DailyTasksPlugin.__f_STAVES_MESSAGE = "You have battlestaves waiting to be collected from Zaff."; }
    return DailyTasksPlugin.__f_STAVES_MESSAGE;
  }
  static set STAVES_MESSAGE(v) { DailyTasksPlugin.__f_STAVES_MESSAGE = v; DailyTasksPlugin.__f_STAVES_MESSAGE_done = true; }
  static __f_ESSENCE_MESSAGE_done = false;
  static get ESSENCE_MESSAGE() {
    if (!DailyTasksPlugin.__f_ESSENCE_MESSAGE_done) { DailyTasksPlugin.__f_ESSENCE_MESSAGE_done = true; DailyTasksPlugin.__f_ESSENCE_MESSAGE = "You have essence waiting to be collected from Wizard Cromperty."; }
    return DailyTasksPlugin.__f_ESSENCE_MESSAGE;
  }
  static set ESSENCE_MESSAGE(v) { DailyTasksPlugin.__f_ESSENCE_MESSAGE = v; DailyTasksPlugin.__f_ESSENCE_MESSAGE_done = true; }
  static __f_RUNES_MESSAGE_done = false;
  static get RUNES_MESSAGE() {
    if (!DailyTasksPlugin.__f_RUNES_MESSAGE_done) { DailyTasksPlugin.__f_RUNES_MESSAGE_done = true; DailyTasksPlugin.__f_RUNES_MESSAGE = "You have random runes waiting to be collected from Lundail."; }
    return DailyTasksPlugin.__f_RUNES_MESSAGE;
  }
  static set RUNES_MESSAGE(v) { DailyTasksPlugin.__f_RUNES_MESSAGE = v; DailyTasksPlugin.__f_RUNES_MESSAGE_done = true; }
  static __f_SAND_MESSAGE_done = false;
  static get SAND_MESSAGE() {
    if (!DailyTasksPlugin.__f_SAND_MESSAGE_done) { DailyTasksPlugin.__f_SAND_MESSAGE_done = true; DailyTasksPlugin.__f_SAND_MESSAGE = "You have sand waiting to be collected from Bert."; }
    return DailyTasksPlugin.__f_SAND_MESSAGE;
  }
  static set SAND_MESSAGE(v) { DailyTasksPlugin.__f_SAND_MESSAGE = v; DailyTasksPlugin.__f_SAND_MESSAGE_done = true; }
  static __f_SAND_QUEST_COMPLETE_done = false;
  static get SAND_QUEST_COMPLETE() {
    if (!DailyTasksPlugin.__f_SAND_QUEST_COMPLETE_done) { DailyTasksPlugin.__f_SAND_QUEST_COMPLETE_done = true; DailyTasksPlugin.__f_SAND_QUEST_COMPLETE = 160; }
    return DailyTasksPlugin.__f_SAND_QUEST_COMPLETE;
  }
  static set SAND_QUEST_COMPLETE(v) { DailyTasksPlugin.__f_SAND_QUEST_COMPLETE = v; DailyTasksPlugin.__f_SAND_QUEST_COMPLETE_done = true; }
  static __f_FLAX_MESSAGE_done = false;
  static get FLAX_MESSAGE() {
    if (!DailyTasksPlugin.__f_FLAX_MESSAGE_done) { DailyTasksPlugin.__f_FLAX_MESSAGE_done = true; DailyTasksPlugin.__f_FLAX_MESSAGE = "You have bowstrings waiting to be converted from flax from the Flax keeper."; }
    return DailyTasksPlugin.__f_FLAX_MESSAGE;
  }
  static set FLAX_MESSAGE(v) { DailyTasksPlugin.__f_FLAX_MESSAGE = v; DailyTasksPlugin.__f_FLAX_MESSAGE_done = true; }
  static __f_ARROWS_MESSAGE_done = false;
  static get ARROWS_MESSAGE() {
    if (!DailyTasksPlugin.__f_ARROWS_MESSAGE_done) { DailyTasksPlugin.__f_ARROWS_MESSAGE_done = true; DailyTasksPlugin.__f_ARROWS_MESSAGE = "You have ogre arrows waiting to be collected from Rantz."; }
    return DailyTasksPlugin.__f_ARROWS_MESSAGE;
  }
  static set ARROWS_MESSAGE(v) { DailyTasksPlugin.__f_ARROWS_MESSAGE = v; DailyTasksPlugin.__f_ARROWS_MESSAGE_done = true; }
  static __f_BONEMEAL_MESSAGE_done = false;
  static get BONEMEAL_MESSAGE() {
    if (!DailyTasksPlugin.__f_BONEMEAL_MESSAGE_done) { DailyTasksPlugin.__f_BONEMEAL_MESSAGE_done = true; DailyTasksPlugin.__f_BONEMEAL_MESSAGE = "You have bonemeal and slime waiting to be collected from Robin."; }
    return DailyTasksPlugin.__f_BONEMEAL_MESSAGE;
  }
  static set BONEMEAL_MESSAGE(v) { DailyTasksPlugin.__f_BONEMEAL_MESSAGE = v; DailyTasksPlugin.__f_BONEMEAL_MESSAGE_done = true; }
  static __f_BONEMEAL_PER_DIARY_done = false;
  static get BONEMEAL_PER_DIARY() {
    if (!DailyTasksPlugin.__f_BONEMEAL_PER_DIARY_done) { DailyTasksPlugin.__f_BONEMEAL_PER_DIARY_done = true; DailyTasksPlugin.__f_BONEMEAL_PER_DIARY = 13; }
    return DailyTasksPlugin.__f_BONEMEAL_PER_DIARY;
  }
  static set BONEMEAL_PER_DIARY(v) { DailyTasksPlugin.__f_BONEMEAL_PER_DIARY = v; DailyTasksPlugin.__f_BONEMEAL_PER_DIARY_done = true; }
  static __f_DYNAMITE_MESSAGE_done = false;
  static get DYNAMITE_MESSAGE() {
    if (!DailyTasksPlugin.__f_DYNAMITE_MESSAGE_done) { DailyTasksPlugin.__f_DYNAMITE_MESSAGE_done = true; DailyTasksPlugin.__f_DYNAMITE_MESSAGE = "You have dynamite waiting to be collected from Thirus."; }
    return DailyTasksPlugin.__f_DYNAMITE_MESSAGE;
  }
  static set DYNAMITE_MESSAGE(v) { DailyTasksPlugin.__f_DYNAMITE_MESSAGE = v; DailyTasksPlugin.__f_DYNAMITE_MESSAGE_done = true; }
  client;
  config;
  chatMessageManager;
  lastReset;
  loggingIn;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "DailyTasksConfig", anns: ["Inject"] },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Inject"], ctor: () => ChatMessageManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DailyTasksPlugin.__clinitDone) return;
    DailyTasksPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((DailyTasksConfig).class);
  }

  startUp() {
    (this.loggingIn = true);
  }

  shutDown() {
    (this.lastReset = 0);
  }

  onGameStateChanged(event) {
    if ((event.getGameState() == GameState.LOGGING_IN))
    {
      (this.loggingIn = true);
    }
  }

  onGameTick(event) {
    let currentTime = System.currentTimeMillis();
    let dailyReset = ((!this.loggingIn) && ((currentTime - this.lastReset) > DailyTasksPlugin.ONE_DAY));
    if (((dailyReset || this.loggingIn) && (this.client.getVarcIntValue(VarClientID.PLAYERMEMBER) == 1)))
    {
      (this.lastReset = (Math.floor((Math.trunc(currentTime / DailyTasksPlugin.ONE_DAY))) * DailyTasksPlugin.ONE_DAY));
      (this.loggingIn = false);
      if (this.config.showHerbBoxes())
      {
        this.checkHerbBoxes(dailyReset);
      }
      if (this.config.showStaves())
      {
        this.checkStaves(dailyReset);
      }
      if (this.config.showEssence())
      {
        this.checkEssence(dailyReset);
      }
      if (this.config.showRunes())
      {
        this.checkRunes(dailyReset);
      }
      if (this.config.showSand())
      {
        this.checkSand(dailyReset);
      }
      if (this.config.showFlax())
      {
        this.checkFlax(dailyReset);
      }
      if (this.config.showBonemeal())
      {
        this.checkBonemeal(dailyReset);
      }
      if (this.config.showDynamite())
      {
        this.checkDynamite(dailyReset);
      }
      if (this.config.showArrows())
      {
        this.checkArrows(dailyReset);
      }
    }
  }

  checkHerbBoxes(dailyReset) {
    if ((((this.client.getVarbitValue(VarbitID.IRONMAN) == 0) && (this.client.getVarpValue(VarPlayerID.NZONE_REWARDPOINTS) >= DailyTasksPlugin.HERB_BOX_COST)) && ((this.client.getVarbitValue(VarbitID.NZONE_HERBBOXES_PURCHASED) < DailyTasksPlugin.HERB_BOX_MAX) || dailyReset)))
    {
      this.sendChatMessage(DailyTasksPlugin.HERB_BOX_MESSAGE);
    }
  }

  checkStaves(dailyReset) {
    if (((this.client.getVarbitValue(VarbitID.VARROCK_DIARY_EASY_COMPLETE) == 1) && ((this.client.getVarbitValue(VarbitID.ZAFF_LAST_CLAIMED) == 0) || dailyReset)))
    {
      this.sendChatMessage(DailyTasksPlugin.STAVES_MESSAGE);
    }
  }

  checkEssence(dailyReset) {
    if (((this.client.getVarbitValue(VarbitID.ARDOUGNE_DIARY_MEDIUM_COMPLETE) == 1) && ((this.client.getVarbitValue(VarbitID.ARDOUGNE_FREE_ESSENCE) == 0) || dailyReset)))
    {
      this.sendChatMessage(DailyTasksPlugin.ESSENCE_MESSAGE);
    }
  }

  checkRunes(dailyReset) {
    if (((this.client.getVarbitValue(VarbitID.WILDERNESS_DIARY_EASY_COMPLETE) == 1) && ((this.client.getVarbitValue(VarbitID.LUNDAIL_LAST_CLAIMED) == 0) || dailyReset)))
    {
      this.sendChatMessage(DailyTasksPlugin.RUNES_MESSAGE);
    }
  }

  checkSand(dailyReset) {
    if ((((this.client.getVarbitValue(VarbitID.IRONMAN) != 2) && (this.client.getVarbitValue(VarbitID.HANDSAND_QUEST) >= DailyTasksPlugin.SAND_QUEST_COMPLETE)) && ((this.client.getVarbitValue(VarbitID.YANILLE_SAND_CLAIMED) == 0) || dailyReset)))
    {
      this.sendChatMessage(DailyTasksPlugin.SAND_MESSAGE);
    }
  }

  checkFlax(dailyReset) {
    if (((this.client.getVarbitValue(VarbitID.KANDARIN_DIARY_EASY_COMPLETE) == 1) && ((this.client.getVarbitValue(VarbitID.SEERS_FREE_FLAX) == 0) || dailyReset)))
    {
      this.sendChatMessage(DailyTasksPlugin.FLAX_MESSAGE);
    }
  }

  checkArrows(dailyReset) {
    if (((this.client.getVarbitValue(VarbitID.WESTERN_DIARY_EASY_COMPLETE) == 1) && ((this.client.getVarbitValue(VarbitID.WESTERN_RANTZ_ARROWS) == 0) || dailyReset)))
    {
      this.sendChatMessage(DailyTasksPlugin.ARROWS_MESSAGE);
    }
  }

  checkBonemeal(dailyReset) {
    if ((this.client.getVarbitValue(VarbitID.MORYTANIA_DIARY_MEDIUM_COMPLETE) == 1))
    {
      let collected = this.client.getVarbitValue(VarbitID.MORYTANIA_SLIME_CLAIMED);
      let max = DailyTasksPlugin.BONEMEAL_PER_DIARY;
      if ((this.client.getVarbitValue(VarbitID.MORYTANIA_DIARY_HARD_COMPLETE) == 1))
      {
        (max += DailyTasksPlugin.BONEMEAL_PER_DIARY);
        if ((this.client.getVarbitValue(VarbitID.MORYTANIA_DIARY_ELITE_COMPLETE) == 1))
        {
          (max += DailyTasksPlugin.BONEMEAL_PER_DIARY);
        }
      }
      if (((collected < max) || dailyReset))
      {
        this.sendChatMessage(DailyTasksPlugin.BONEMEAL_MESSAGE);
      }
    }
  }

  checkDynamite(dailyReset) {
    if (((this.client.getVarbitValue(VarbitID.KOUREND_DIARY_MEDIUM_COMPLETE) == 1) && ((this.client.getVarbitValue(VarbitID.KOUREND_FREE_DYNAMITE) == 0) || dailyReset)))
    {
      this.sendChatMessage(DailyTasksPlugin.DYNAMITE_MESSAGE);
    }
  }

  sendChatMessage(chatMessage) {
    let message = new ChatMessageBuilder().append(ChatColorType.HIGHLIGHT).append(chatMessage).build();
    this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
  }

}

