import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WintertodtActivity } from './WintertodtActivity.js';
import { WintertodtConfig } from './WintertodtConfig.js';
import { WintertodtInterruptType } from './WintertodtInterruptType.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { Player } from '../../../api/Player.js';
import { AnimationChanged } from '../../../api/events/AnimationChanged.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { AnimationID } from '../../../api/gameval/AnimationID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Notifier } from '../../Notifier.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { WintertodtNotifyDamage } from './config/WintertodtNotifyDamage.js';
import { ALWAYS } from './config/WintertodtNotifyDamage.js';
import { INTERRUPT } from './config/WintertodtNotifyDamage.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { WintertodtOverlay } from './WintertodtOverlay.js';

export class WintertodtPlugin extends Plugin {
  static __f_WINTERTODT_REGION_done = false;
  static get WINTERTODT_REGION() {
    if (!WintertodtPlugin.__f_WINTERTODT_REGION_done) { WintertodtPlugin.__f_WINTERTODT_REGION_done = true; WintertodtPlugin.__f_WINTERTODT_REGION = 6462; }
    return WintertodtPlugin.__f_WINTERTODT_REGION;
  }
  static set WINTERTODT_REGION(v) { WintertodtPlugin.__f_WINTERTODT_REGION = v; WintertodtPlugin.__f_WINTERTODT_REGION_done = true; }
  notifier;
  client;
  overlayManager;
  overlay;
  config;
  currentActivity = WintertodtActivity.IDLE;
  inventoryScore = 0;
  totalPotentialinventoryScore = 0;
  numLogs = 0;
  numKindling = 0;
  isInWintertodt;
  needRoundNotif;
  lastActionTime;
  previousTimerValue = 0;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    client: { type: "Client", anns: ["Inject"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "WintertodtOverlay", anns: ["Inject"], ctor: () => WintertodtOverlay },
    config: { type: "WintertodtConfig", anns: ["Inject"] },
    currentActivity: { type: "WintertodtActivity", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => WintertodtActivity },
    inventoryScore: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)"] },
    totalPotentialinventoryScore: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)"] },
    numLogs: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)"] },
    numKindling: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)"] },
    isInWintertodt: { type: "boolean", anns: ["Getter(AccessLevel.PACKAGE)"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (WintertodtPlugin.__clinitDone) return;
    WintertodtPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((WintertodtConfig).class);
  }

  startUp() {
    this.reset();
    this.overlayManager.add(this.overlay);
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.reset();
  }

  reset() {
    (this.inventoryScore = 0);
    (this.totalPotentialinventoryScore = 0);
    (this.numLogs = 0);
    (this.numKindling = 0);
    (this.currentActivity = WintertodtActivity.IDLE);
    (this.lastActionTime = null);
  }

  isInWintertodtRegion() {
    if ((this.client.getLocalPlayer() != null))
    {
      return (this.client.getLocalPlayer().getWorldLocation().getRegionID() == WintertodtPlugin.WINTERTODT_REGION);
    }
    return false;
  }

  onGameTick(gameTick) {
    if ((!this.isInWintertodtRegion()))
    {
      if (this.isInWintertodt)
      {
        WintertodtPlugin.log.debug("Left Wintertodt!");
        this.reset();
        (this.isInWintertodt = false);
        (this.needRoundNotif = true);
      }
      return;
    }
    if ((!this.isInWintertodt))
    {
      this.reset();
      WintertodtPlugin.log.debug("Entered Wintertodt!");
      (this.isInWintertodt = true);
    }
    this.checkActionTimeout();
  }

  onVarbitChanged(varbitChanged) {
    if ((varbitChanged.getVarbitId() == VarbitID.WINT_TRANSMIT_RESPAWNDELAY))
    {
      let timeToNotify = this.config.roundNotification();
      if (((timeToNotify > 0) && (this.isInWintertodt || this.needRoundNotif)))
      {
        let timeInSeconds = (Math.trunc((varbitChanged.getValue() * 30) / 50));
        let prevTimeInSeconds = (Math.trunc((this.previousTimerValue * 30) / 50));
        WintertodtPlugin.log.debug("Seconds left until round start: {}", timeInSeconds);
        if (((prevTimeInSeconds > timeToNotify) && (timeInSeconds <= timeToNotify)))
        {
          this.notifier.notify("Wintertodt round is about to start");
          (this.needRoundNotif = false);
        }
      }
      (this.previousTimerValue = varbitChanged.getValue());
    }
  }

  checkActionTimeout() {
    if ((this.currentActivity == WintertodtActivity.IDLE))
    {
      return;
    }
    let currentAnimation = ((this.client.getLocalPlayer() != null) ? this.client.getLocalPlayer().getAnimation() : (-1));
    if (((currentAnimation != (-1)) || (this.lastActionTime == null)))
    {
      return;
    }
    let actionTimeout = Duration.ofSeconds(3);
    let sinceAction = Duration.between(this.lastActionTime, Instant.now());
    if ((__cmp(sinceAction, actionTimeout) >= 0))
    {
      WintertodtPlugin.log.debug("Activity timeout!");
      (this.currentActivity = WintertodtActivity.IDLE);
    }
  }

  onChatMessage(chatMessage) {
    if ((!this.isInWintertodt))
    {
      return;
    }
    let chatMessageType = chatMessage.getType();
    if (((chatMessageType != ChatMessageType.GAMEMESSAGE) && (chatMessageType != ChatMessageType.SPAM)))
    {
      return;
    }
    let messageNode = chatMessage.getMessageNode();
    let interruptType;
    if (messageNode.getValue().startsWith("You carefully fletch the root"))
    {
      this.setActivity(WintertodtActivity.FLETCHING);
      return;
    }
    if (messageNode.getValue().startsWith("The cold of"))
    {
      (interruptType = WintertodtInterruptType.COLD);
    }
    else
    if (messageNode.getValue().startsWith("The freezing cold attack"))
    {
      (interruptType = WintertodtInterruptType.SNOWFALL);
    }
    else
    if (messageNode.getValue().startsWith("The brazier is broken and shrapnel"))
    {
      (interruptType = WintertodtInterruptType.BRAZIER);
    }
    else
    if (messageNode.getValue().startsWith("You have run out of bruma roots"))
    {
      (interruptType = WintertodtInterruptType.OUT_OF_ROOTS);
    }
    else
    if (messageNode.getValue().startsWith("Your inventory is too full"))
    {
      (interruptType = WintertodtInterruptType.INVENTORY_FULL);
    }
    else
    if (messageNode.getValue().startsWith("You fix the brazier"))
    {
      (interruptType = WintertodtInterruptType.FIXED_BRAZIER);
    }
    else
    if (messageNode.getValue().startsWith("You light the brazier"))
    {
      (interruptType = WintertodtInterruptType.LIT_BRAZIER);
    }
    else
    if (messageNode.getValue().startsWith("The brazier has gone out."))
    {
      (interruptType = WintertodtInterruptType.BRAZIER_WENT_OUT);
    }
    else
    {
      return;
    }
    let wasInterrupted = false;
    let neverNotify = false;
    switch (interruptType) {
      case (typeof COLD === 'undefined' ? null : COLD):
      case (typeof BRAZIER === 'undefined' ? null : BRAZIER):
      case (typeof SNOWFALL === 'undefined' ? null : SNOWFALL):
      case (typeof INVENTORY_FULL === 'undefined' ? null : INVENTORY_FULL):
      case (typeof OUT_OF_ROOTS === 'undefined' ? null : OUT_OF_ROOTS):
      case (typeof BRAZIER_WENT_OUT === 'undefined' ? null : BRAZIER_WENT_OUT):
      case (typeof LIT_BRAZIER === 'undefined' ? null : LIT_BRAZIER):
      case (typeof FIXED_BRAZIER === 'undefined' ? null : FIXED_BRAZIER):
    }
    if ((!neverNotify))
    {
      let shouldNotify = false;
      switch (interruptType) {
        case (typeof COLD === 'undefined' ? null : COLD):
        case (typeof SNOWFALL === 'undefined' ? null : SNOWFALL):
        case (typeof BRAZIER === 'undefined' ? null : BRAZIER):
        case (typeof INVENTORY_FULL === 'undefined' ? null : INVENTORY_FULL):
        case (typeof OUT_OF_ROOTS === 'undefined' ? null : OUT_OF_ROOTS):
        case (typeof BRAZIER_WENT_OUT === 'undefined' ? null : BRAZIER_WENT_OUT):
      }
      if (shouldNotify)
      {
        this.notifyInterrupted(interruptType, wasInterrupted);
      }
    }
    if (wasInterrupted)
    {
      (this.currentActivity = WintertodtActivity.IDLE);
    }
  }

  notifyInterrupted(interruptType, wasActivityInterrupted) {
    let str = new StringBuilder();
    str.append("Wintertodt: ");
    if (wasActivityInterrupted)
    {
      str.append(this.currentActivity.getActionString());
      str.append(" interrupted! ");
    }
    str.append(interruptType.getInterruptSourceString());
    let notification = str.toString();
    WintertodtPlugin.log.debug("Sending notification: {}", notification);
    this.notifier.notify(notification);
  }

  onAnimationChanged(event) {
    if ((!this.isInWintertodt))
    {
      return;
    }
    let local = this.client.getLocalPlayer();
    if ((event.getActor() != local))
    {
      return;
    }
    let animId = local.getAnimation();
    switch (animId) {
      case AnimationID.HUMAN_WOODCUTTING_BRONZE_AXE:
      case AnimationID.HUMAN_WOODCUTTING_IRON_AXE:
      case AnimationID.HUMAN_WOODCUTTING_STEEL_AXE:
      case AnimationID.HUMAN_WOODCUTTING_BLACK_AXE:
      case AnimationID.HUMAN_WOODCUTTING_MITHRIL_AXE:
      case AnimationID.HUMAN_WOODCUTTING_ADAMANT_AXE:
      case AnimationID.HUMAN_WOODCUTTING_RUNE_AXE:
      case AnimationID.HUMAN_WOODCUTTING_GILDED_AXE:
      case AnimationID.HUMAN_WOODCUTTING_DRAGON_AXE:
      case AnimationID.HUMAN_WOODCUTTING_TRAILBLAZER_AXE_NO_INFERNAL:
      case AnimationID.HUMAN_WOODCUTTING_INFERNAL_AXE:
      case AnimationID.HUMAN_WOODCUTTING_3A_AXE:
      case AnimationID.HUMAN_WOODCUTTING_CRYSTAL_AXE:
      case AnimationID.HUMAN_OPENHEAVYCHEST:
      case AnimationID.HUMAN_WOODCUTTING_TRAILBLAZER_RELOADED_AXE_NO_INFERNAL:
      case AnimationID.HUMAN_WOODCUTTING_TRAILBLAZER_AXE:
      case AnimationID.HUMAN_WOODCUTTING_TRAILBLAZER_RELOADED_AXE:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_BRONZE:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_IRON:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_STEEL:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_BLACK:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_MITHRIL:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_ADAMANT:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_RUNE:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_DRAGON:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_CRYSTAL:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_CRYSTAL_INACTIVE:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_3A:
      case AnimationID.HUMAN_FLETCHING:
      case AnimationID.HUMAN_PICKUPTABLE:
      case AnimationID.HUMAN_CREATEFIRE:
      case AnimationID.HUMAN_POH_BUILD:
      case AnimationID.HUMAN_POH_BUILD_IMCANDO_HAMMER:
    }
  }

  onItemContainerChanged(event) {
    let container = event.getItemContainer();
    if (((!this.isInWintertodt) || (container != this.client.getItemContainer(InventoryID.INV))))
    {
      return;
    }
    let inv = container.getItems();
    (this.inventoryScore = 0);
    (this.totalPotentialinventoryScore = 0);
    (this.numLogs = 0);
    (this.numKindling = 0);
    for (const item of inv)
    {
      (this.inventoryScore += WintertodtPlugin.getPoints(item.getId()));
      (this.totalPotentialinventoryScore += WintertodtPlugin.getPotentialPoints(item.getId()));
      switch (item.getId()) {
        case ItemID.WINT_BRUMA_ROOT:
        case ItemID.WINT_BRUMA_KINDLING:
      }
    }
    if (((this.numLogs == 0) && (this.currentActivity == WintertodtActivity.FLETCHING)))
    {
      (this.currentActivity = WintertodtActivity.IDLE);
    }
    else
    if ((((this.numLogs == 0) && (this.numKindling == 0)) && (this.currentActivity == WintertodtActivity.FEEDING_BRAZIER)))
    {
      (this.currentActivity = WintertodtActivity.IDLE);
    }
  }

  setActivity(action) {
    (this.currentActivity = action);
    (this.lastActionTime = Instant.now());
  }

  static getPoints(id) {
    WintertodtPlugin.__clinit();
    switch (id) {
      case ItemID.WINT_BRUMA_ROOT:
      case ItemID.WINT_BRUMA_KINDLING:
      default:
    }
  }

  static getPotentialPoints(id) {
    WintertodtPlugin.__clinit();
    switch (id) {
      case ItemID.WINT_BRUMA_ROOT:
      case ItemID.WINT_BRUMA_KINDLING:
      default:
    }
  }

}

