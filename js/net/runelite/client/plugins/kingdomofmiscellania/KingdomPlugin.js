import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { KingdomConfig } from './KingdomConfig.js';
import { KingdomCounter } from './KingdomCounter.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ChronoUnit } from '../../../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { Quest } from '../../../api/Quest.js';
import { QuestState } from '../../../api/QuestState.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { ChatColorType } from '../../chat/ChatColorType.js';
import { ChatMessageBuilder } from '../../chat/ChatMessageBuilder.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Plugin } from '../Plugin.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class KingdomPlugin extends Plugin {
  static __f_KINGDOM_REGION_done = false;
  static get KINGDOM_REGION() {
    if (!KingdomPlugin.__f_KINGDOM_REGION_done) { KingdomPlugin.__f_KINGDOM_REGION_done = true; KingdomPlugin.__f_KINGDOM_REGION = ImmutableSet.of_(10044, 10300); }
    return KingdomPlugin.__f_KINGDOM_REGION;
  }
  static set KINGDOM_REGION(v) { KingdomPlugin.__f_KINGDOM_REGION = v; KingdomPlugin.__f_KINGDOM_REGION_done = true; }
  static __f_CONFIG_LAST_CHANGED_KEY_done = false;
  static get CONFIG_LAST_CHANGED_KEY() {
    if (!KingdomPlugin.__f_CONFIG_LAST_CHANGED_KEY_done) { KingdomPlugin.__f_CONFIG_LAST_CHANGED_KEY_done = true; KingdomPlugin.__f_CONFIG_LAST_CHANGED_KEY = "lastChanged"; }
    return KingdomPlugin.__f_CONFIG_LAST_CHANGED_KEY;
  }
  static set CONFIG_LAST_CHANGED_KEY(v) { KingdomPlugin.__f_CONFIG_LAST_CHANGED_KEY = v; KingdomPlugin.__f_CONFIG_LAST_CHANGED_KEY_done = true; }
  static __f_CONFIG_COFFER_KEY_done = false;
  static get CONFIG_COFFER_KEY() {
    if (!KingdomPlugin.__f_CONFIG_COFFER_KEY_done) { KingdomPlugin.__f_CONFIG_COFFER_KEY_done = true; KingdomPlugin.__f_CONFIG_COFFER_KEY = "coffer"; }
    return KingdomPlugin.__f_CONFIG_COFFER_KEY;
  }
  static set CONFIG_COFFER_KEY(v) { KingdomPlugin.__f_CONFIG_COFFER_KEY = v; KingdomPlugin.__f_CONFIG_COFFER_KEY_done = true; }
  static __f_CONFIG_APPROVAL_KEY_done = false;
  static get CONFIG_APPROVAL_KEY() {
    if (!KingdomPlugin.__f_CONFIG_APPROVAL_KEY_done) { KingdomPlugin.__f_CONFIG_APPROVAL_KEY_done = true; KingdomPlugin.__f_CONFIG_APPROVAL_KEY = "approval"; }
    return KingdomPlugin.__f_CONFIG_APPROVAL_KEY;
  }
  static set CONFIG_APPROVAL_KEY(v) { KingdomPlugin.__f_CONFIG_APPROVAL_KEY = v; KingdomPlugin.__f_CONFIG_APPROVAL_KEY_done = true; }
  static __f_CHAT_MESSAGE_FORMAT_done = false;
  static get CHAT_MESSAGE_FORMAT() {
    if (!KingdomPlugin.__f_CHAT_MESSAGE_FORMAT_done) { KingdomPlugin.__f_CHAT_MESSAGE_FORMAT_done = true; KingdomPlugin.__f_CHAT_MESSAGE_FORMAT = "Your Kingdom of Miscellania approval is %d%%, and your coffer has %s coins."; }
    return KingdomPlugin.__f_CHAT_MESSAGE_FORMAT;
  }
  static set CHAT_MESSAGE_FORMAT(v) { KingdomPlugin.__f_CHAT_MESSAGE_FORMAT = v; KingdomPlugin.__f_CHAT_MESSAGE_FORMAT_done = true; }
  static __f_MAX_WITHDRAWAL_BASE_done = false;
  static get MAX_WITHDRAWAL_BASE() {
    if (!KingdomPlugin.__f_MAX_WITHDRAWAL_BASE_done) { KingdomPlugin.__f_MAX_WITHDRAWAL_BASE_done = true; KingdomPlugin.__f_MAX_WITHDRAWAL_BASE = 50000; }
    return KingdomPlugin.__f_MAX_WITHDRAWAL_BASE;
  }
  static set MAX_WITHDRAWAL_BASE(v) { KingdomPlugin.__f_MAX_WITHDRAWAL_BASE = v; KingdomPlugin.__f_MAX_WITHDRAWAL_BASE_done = true; }
  static __f_MAX_WITHDRAWAL_ROYAL_TROUBLE_done = false;
  static get MAX_WITHDRAWAL_ROYAL_TROUBLE() {
    if (!KingdomPlugin.__f_MAX_WITHDRAWAL_ROYAL_TROUBLE_done) { KingdomPlugin.__f_MAX_WITHDRAWAL_ROYAL_TROUBLE_done = true; KingdomPlugin.__f_MAX_WITHDRAWAL_ROYAL_TROUBLE = 75000; }
    return KingdomPlugin.__f_MAX_WITHDRAWAL_ROYAL_TROUBLE;
  }
  static set MAX_WITHDRAWAL_ROYAL_TROUBLE(v) { KingdomPlugin.__f_MAX_WITHDRAWAL_ROYAL_TROUBLE = v; KingdomPlugin.__f_MAX_WITHDRAWAL_ROYAL_TROUBLE_done = true; }
  static __f_APPROVAL_DECREMENT_BASE_done = false;
  static get APPROVAL_DECREMENT_BASE() {
    if (!KingdomPlugin.__f_APPROVAL_DECREMENT_BASE_done) { KingdomPlugin.__f_APPROVAL_DECREMENT_BASE_done = true; KingdomPlugin.__f_APPROVAL_DECREMENT_BASE = 0.025; }
    return KingdomPlugin.__f_APPROVAL_DECREMENT_BASE;
  }
  static set APPROVAL_DECREMENT_BASE(v) { KingdomPlugin.__f_APPROVAL_DECREMENT_BASE = v; KingdomPlugin.__f_APPROVAL_DECREMENT_BASE_done = true; }
  static __f_APPROVAL_DECREMENT_ROYAL_TROUBLE_done = false;
  static get APPROVAL_DECREMENT_ROYAL_TROUBLE() {
    if (!KingdomPlugin.__f_APPROVAL_DECREMENT_ROYAL_TROUBLE_done) { KingdomPlugin.__f_APPROVAL_DECREMENT_ROYAL_TROUBLE_done = true; KingdomPlugin.__f_APPROVAL_DECREMENT_ROYAL_TROUBLE = 0.01; }
    return KingdomPlugin.__f_APPROVAL_DECREMENT_ROYAL_TROUBLE;
  }
  static set APPROVAL_DECREMENT_ROYAL_TROUBLE(v) { KingdomPlugin.__f_APPROVAL_DECREMENT_ROYAL_TROUBLE = v; KingdomPlugin.__f_APPROVAL_DECREMENT_ROYAL_TROUBLE_done = true; }
  static __f_MAX_APPROVAL_done = false;
  static get MAX_APPROVAL() {
    if (!KingdomPlugin.__f_MAX_APPROVAL_done) { KingdomPlugin.__f_MAX_APPROVAL_done = true; KingdomPlugin.__f_MAX_APPROVAL = 127; }
    return KingdomPlugin.__f_MAX_APPROVAL;
  }
  static set MAX_APPROVAL(v) { KingdomPlugin.__f_MAX_APPROVAL = v; KingdomPlugin.__f_MAX_APPROVAL_done = true; }
  loggingIn;
  client;
  infoBoxManager;
  itemManager;
  config;
  configManager;
  chatMessageManager;
  counter;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    config: { type: "KingdomConfig", anns: ["Inject"] },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Inject"], ctor: () => ChatMessageManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (KingdomPlugin.__clinitDone) return;
    KingdomPlugin.__clinitDone = true;
  }

  shutDown() {
    this.removeKingdomInfobox();
  }

  getConfig(configManager) {
    return configManager.getConfig((KingdomConfig).class);
  }

  onVarbitChanged(event) {
    if (((event.getVarbitId() == VarbitID.MISC_COFFERS) || (event.getVarbitId() == VarbitID.MISC_APPROVAL)))
    {
      let coffer = this.client.getVarbitValue(VarbitID.MISC_COFFERS);
      let approval = this.client.getVarbitValue(VarbitID.MISC_APPROVAL);
      if (((this.isThroneOfMiscellaniaCompleted() && (this.isInKingdom() || ((coffer > 0) && (approval > 0)))) && ((this.getCoffer() != coffer) || (this.getApproval() != approval))))
      {
        this.setLastChanged(Instant.now());
        this.setCoffer(coffer);
        this.setApproval(approval);
      }
    }
    else
    if ((event.getVarpId() == VarPlayerID.MISC_QUEST))
    {
      this.processInfobox();
    }
  }

  onGameStateChanged(event) {
    if ((event.getGameState() == GameState.LOGGED_IN))
    {
      this.processInfobox();
    }
    else
    if ((event.getGameState() == GameState.LOGGING_IN))
    {
      (this.loggingIn = true);
    }
  }

  onGameTick(gameTick) {
    if (this.loggingIn)
    {
      (this.loggingIn = false);
      this.createNotification();
    }
  }

  processInfobox() {
    if ((((this.client.getGameState() == GameState.LOGGED_IN) && this.isThroneOfMiscellaniaCompleted()) && this.isInKingdom()))
    {
      this.addKingdomInfobox();
    }
    else
    {
      this.removeKingdomInfobox();
    }
  }

  createNotification() {
    if (((!this.config.shouldSendNotifications()) || (!this.isThroneOfMiscellaniaCompleted())))
    {
      return;
    }
    if ((this.getLastChanged() == null))
    {
      KingdomPlugin.log.debug("Kingdom Of Miscellania values not yet set. Visit Miscellania to automatically set values.");
      return;
    }
    let lastChanged = this.getLastChanged();
    let lastCoffer = this.getCoffer();
    let lastApproval = this.getApproval();
    let estimatedCoffer = this.estimateCoffer(lastChanged, lastCoffer);
    let estimatedApproval = this.estimateApproval(lastChanged, lastApproval);
    if (((estimatedCoffer < this.config.getCofferThreshold()) || (KingdomPlugin.getApprovalPercent(estimatedApproval) < this.config.getApprovalThreshold())))
    {
      this.sendChatMessage(String.format(KingdomPlugin.CHAT_MESSAGE_FORMAT, KingdomPlugin.getApprovalPercent(estimatedApproval), QuantityFormatter.quantityToStackSize(estimatedCoffer)));
    }
  }

  addKingdomInfobox() {
    if ((this.counter == null))
    {
      (this.counter = new KingdomCounter(this.itemManager.getImage(ItemID.POH_TREASURE_TEAK), this));
      this.infoBoxManager.addInfoBox(this.counter);
      KingdomPlugin.log.debug("Added Kingdom Infobox");
    }
  }

  removeKingdomInfobox() {
    if ((this.counter != null))
    {
      this.infoBoxManager.removeInfoBox(this.counter);
      (this.counter = null);
      KingdomPlugin.log.debug("Removed Kingdom Infobox");
    }
  }

  estimateCoffer(lastChanged, lastCoffer) {
    let daysSince = KingdomPlugin.getNumbersOfDaysPassed(lastChanged);
    let maxDailyWithdrawal = (this.isRoyalTroubleCompleted() ? KingdomPlugin.MAX_WITHDRAWAL_ROYAL_TROUBLE : KingdomPlugin.MAX_WITHDRAWAL_BASE);
    let maxDailyThreshold = (maxDailyWithdrawal * 10);
    for (let i = 0; (i < daysSince); (i++))
    {
      (lastCoffer -= ((lastCoffer > maxDailyThreshold) ? maxDailyWithdrawal : (Math.trunc(lastCoffer / 10))));
    }
    return lastCoffer;
  }

  estimateApproval(lastChanged, lastApproval) {
    let daysSince = KingdomPlugin.getNumbersOfDaysPassed(lastChanged);
    let dailyPercentage = (this.isRoyalTroubleCompleted() ? KingdomPlugin.APPROVAL_DECREMENT_ROYAL_TROUBLE : KingdomPlugin.APPROVAL_DECREMENT_BASE);
    (lastApproval -= ((((daysSince * dailyPercentage) * KingdomPlugin.MAX_APPROVAL)) | 0));
    return Math.max(lastApproval, 0);
  }

  static getNumbersOfDaysPassed(lastChanged) {
    KingdomPlugin.__clinit();
    (lastChanged = lastChanged.truncatedTo(ChronoUnit.DAYS));
    let now = Instant.now().truncatedTo(ChronoUnit.DAYS);
    return ((Duration.between(lastChanged, now).toDays()) | 0);
  }

  isInKingdom() {
    return ((this.client.getLocalPlayer() != null) && KingdomPlugin.KINGDOM_REGION.contains(this.client.getLocalPlayer().getWorldLocation().getRegionID()));
  }

  isThroneOfMiscellaniaCompleted() {
    return (this.client.getVarpValue(VarPlayerID.MISC_QUEST) > 0);
  }

  isRoyalTroubleCompleted() {
    return (Quest.ROYAL_TROUBLE.getState(this.client) == QuestState.FINISHED);
  }

  static getApprovalPercent(approval) {
    KingdomPlugin.__clinit();
    return (Math.trunc((approval * 100) / KingdomPlugin.MAX_APPROVAL));
  }

  sendChatMessage(chatMessage) {
    let message = new ChatMessageBuilder().append(ChatColorType.HIGHLIGHT).append(chatMessage).build();
    this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
  }

  getLastChanged() {
    return this.configManager.getRSProfileConfiguration(KingdomConfig.CONFIG_GROUP_NAME, KingdomPlugin.CONFIG_LAST_CHANGED_KEY, (Instant).class);
  }

  setLastChanged(lastChanged) {
    this.configManager.setRSProfileConfiguration(KingdomConfig.CONFIG_GROUP_NAME, KingdomPlugin.CONFIG_LAST_CHANGED_KEY, lastChanged);
  }

  getCoffer() {
    let coffer = this.configManager.getRSProfileConfiguration(KingdomConfig.CONFIG_GROUP_NAME, KingdomPlugin.CONFIG_COFFER_KEY, (int_).class);
    return ((coffer == null) ? 0 : coffer);
  }

  setCoffer(coffer) {
    this.configManager.setRSProfileConfiguration(KingdomConfig.CONFIG_GROUP_NAME, KingdomPlugin.CONFIG_COFFER_KEY, coffer);
  }

  getApproval() {
    let approval = this.configManager.getRSProfileConfiguration(KingdomConfig.CONFIG_GROUP_NAME, KingdomPlugin.CONFIG_APPROVAL_KEY, (int_).class);
    return ((approval == null) ? 0 : approval);
  }

  setApproval(approval) {
    this.configManager.setRSProfileConfiguration(KingdomConfig.CONFIG_GROUP_NAME, KingdomPlugin.CONFIG_APPROVAL_KEY, approval);
  }

}

