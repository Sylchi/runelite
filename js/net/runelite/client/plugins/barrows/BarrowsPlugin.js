import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BarrowsConfig } from './BarrowsConfig.js';
import { ImmutableList } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { ChronoUnit } from '../../../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { Player } from '../../../api/Player.js';
import { BeforeRender } from '../../../api/events/BeforeRender.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { WidgetClosed } from '../../../api/events/WidgetClosed.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ChatColorType } from '../../chat/ChatColorType.js';
import { ChatMessageBuilder } from '../../chat/ChatMessageBuilder.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ItemManager } from '../../game/ItemManager.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { InfoBoxPriority } from '../../ui/overlay/infobox/InfoBoxPriority.js';
import { LoopTimer } from '../../ui/overlay/infobox/LoopTimer.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { ArrayUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/ArrayUtils.js';
import { BarrowsBrotherSlainOverlay } from './BarrowsBrotherSlainOverlay.js';
import { BarrowsOverlay } from './BarrowsOverlay.js';

export class BarrowsPlugin extends Plugin {
  static __f_POSSIBLE_SOLUTIONS_done = false;
  static get POSSIBLE_SOLUTIONS() {
    if (!BarrowsPlugin.__f_POSSIBLE_SOLUTIONS_done) { BarrowsPlugin.__f_POSSIBLE_SOLUTIONS_done = true; BarrowsPlugin.__f_POSSIBLE_SOLUTIONS = ImmutableList.of_(InterfaceID.BarrowsPuzzle.PIC_A, InterfaceID.BarrowsPuzzle.PIC_B, InterfaceID.BarrowsPuzzle.PIC_C); }
    return BarrowsPlugin.__f_POSSIBLE_SOLUTIONS;
  }
  static set POSSIBLE_SOLUTIONS(v) { BarrowsPlugin.__f_POSSIBLE_SOLUTIONS = v; BarrowsPlugin.__f_POSSIBLE_SOLUTIONS_done = true; }
  static __f_PRAYER_DRAIN_INTERVAL_MS_done = false;
  static get PRAYER_DRAIN_INTERVAL_MS() {
    if (!BarrowsPlugin.__f_PRAYER_DRAIN_INTERVAL_MS_done) { BarrowsPlugin.__f_PRAYER_DRAIN_INTERVAL_MS_done = true; BarrowsPlugin.__f_PRAYER_DRAIN_INTERVAL_MS = 18200; }
    return BarrowsPlugin.__f_PRAYER_DRAIN_INTERVAL_MS;
  }
  static set PRAYER_DRAIN_INTERVAL_MS(v) { BarrowsPlugin.__f_PRAYER_DRAIN_INTERVAL_MS = v; BarrowsPlugin.__f_PRAYER_DRAIN_INTERVAL_MS_done = true; }
  static __f_CRYPT_REGION_ID_done = false;
  static get CRYPT_REGION_ID() {
    if (!BarrowsPlugin.__f_CRYPT_REGION_ID_done) { BarrowsPlugin.__f_CRYPT_REGION_ID_done = true; BarrowsPlugin.__f_CRYPT_REGION_ID = 14231; }
    return BarrowsPlugin.__f_CRYPT_REGION_ID;
  }
  static set CRYPT_REGION_ID(v) { BarrowsPlugin.__f_CRYPT_REGION_ID = v; BarrowsPlugin.__f_CRYPT_REGION_ID_done = true; }
  static __f_BARROWS_REGION_ID_done = false;
  static get BARROWS_REGION_ID() {
    if (!BarrowsPlugin.__f_BARROWS_REGION_ID_done) { BarrowsPlugin.__f_BARROWS_REGION_ID_done = true; BarrowsPlugin.__f_BARROWS_REGION_ID = 14131; }
    return BarrowsPlugin.__f_BARROWS_REGION_ID;
  }
  static set BARROWS_REGION_ID(v) { BarrowsPlugin.__f_BARROWS_REGION_ID = v; BarrowsPlugin.__f_BARROWS_REGION_ID_done = true; }
  barrowsPrayerDrainTimer;
  puzzleAnswer;
  overlayManager;
  barrowsOverlay;
  brotherOverlay;
  client;
  itemManager;
  spriteManager;
  infoBoxManager;
  chatMessageManager;
  config;

  static __fieldAnns = {
    puzzleAnswer: { type: "Widget", anns: ["Getter"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    barrowsOverlay: { type: "BarrowsOverlay", anns: ["Inject"], ctor: () => BarrowsOverlay },
    brotherOverlay: { type: "BarrowsBrotherSlainOverlay", anns: ["Inject"], ctor: () => BarrowsBrotherSlainOverlay },
    client: { type: "Client", anns: ["Inject"] },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    spriteManager: { type: "SpriteManager", anns: ["Inject"], ctor: () => SpriteManager },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Inject"], ctor: () => ChatMessageManager },
    config: { type: "BarrowsConfig", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (BarrowsPlugin.__clinitDone) return;
    BarrowsPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((BarrowsConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.barrowsOverlay);
    this.overlayManager.add(this.brotherOverlay);
  }

  shutDown() {
    this.overlayManager.remove(this.barrowsOverlay);
    this.overlayManager.remove(this.brotherOverlay);
    (this.puzzleAnswer = null);
    this.stopPrayerDrainTimer();
    let potential = this.client.getWidget(InterfaceID.BarrowsOverlay.KILLCOUNT);
    if ((potential != null))
    {
      potential.setHidden(false);
    }
    let barrowsBrothers = this.client.getWidget(InterfaceID.BarrowsOverlay.BROTHERS);
    if ((barrowsBrothers != null))
    {
      barrowsBrothers.setHidden(false);
    }
  }

  onConfigChanged(event) {
    if ((__eq(event.getGroup(), "barrows") && (!this.config.showPrayerDrainTimer())))
    {
      this.stopPrayerDrainTimer();
    }
  }

  onGameStateChanged(event) {
    if ((event.getGameState() == GameState.LOGGED_IN))
    {
      let isInCrypt = isInCrypt();
      if (((!isInCrypt) && (this.barrowsPrayerDrainTimer != null)))
      {
        this.stopPrayerDrainTimer();
      }
      else
      if ((isInCrypt && (this.barrowsPrayerDrainTimer == null)))
      {
        this.startPrayerDrainTimer();
      }
    }
  }

  onWidgetLoaded(event) {
    if (((event.getGroupId() == InterfaceID.BARROWS_REWARD) && this.config.showChestValue()))
    {
      let barrowsRewardContainer = this.client.getItemContainer(InventoryID.TRAIL_REWARDINV);
      if ((barrowsRewardContainer == null))
      {
        return;
      }
      let items = barrowsRewardContainer.getItems();
      let chestPrice = 0;
      for (const item of items)
      {
        let itemStack = (this.itemManager.getItemPrice(item.getId()) * item.getQuantity());
        (chestPrice += itemStack);
      }
      let message = new ChatMessageBuilder().append(ChatColorType.HIGHLIGHT).append("Your chest is worth around ").append(QuantityFormatter.formatNumber(chestPrice)).append(" coins.").append(ChatColorType.NORMAL);
      this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.ITEM_EXAMINE).runeLiteFormattedMessage(message.build()).build());
    }
    else
    if ((event.getGroupId() == InterfaceID.BARROWS_PUZZLE))
    {
      let answer = (this.client.getWidget(InterfaceID.BarrowsPuzzle._1).getModelId() - 3);
      (this.puzzleAnswer = null);
      for (const puzzleComponent of BarrowsPlugin.POSSIBLE_SOLUTIONS)
      {
        let widgetToCheck = this.client.getWidget(puzzleComponent);
        if (((widgetToCheck != null) && (widgetToCheck.getModelId() == answer)))
        {
          (this.puzzleAnswer = widgetToCheck);
          break;
        }
      }
    }
  }

  onBeforeRender(beforeRender) {
    let barrowsBrothers = this.client.getWidget(InterfaceID.BarrowsOverlay.BROTHERS);
    if ((barrowsBrothers != null))
    {
      barrowsBrothers.setHidden(true);
    }
    let potential = this.client.getWidget(InterfaceID.BarrowsOverlay.KILLCOUNT);
    if ((potential != null))
    {
      potential.setHidden(true);
    }
  }

  onWidgetClosed(widgetClosed) {
    if ((widgetClosed.getGroupId() == InterfaceID.BARROWS_PUZZLE))
    {
      (this.puzzleAnswer = null);
    }
  }

  startPrayerDrainTimer() {
    if (this.config.showPrayerDrainTimer())
    {
      (this.barrowsPrayerDrainTimer == null);
      let loopTimer = new LoopTimer(BarrowsPlugin.PRAYER_DRAIN_INTERVAL_MS, ChronoUnit.MILLIS, null, this, true);
      this.spriteManager.getSpriteAsync(SpriteID.SideiconsInterface.PRAYER, 0, loopTimer);
      loopTimer.setPriority(InfoBoxPriority.MED);
      loopTimer.setTooltip("Prayer Drain");
      this.infoBoxManager.addInfoBox(loopTimer);
      (this.barrowsPrayerDrainTimer = loopTimer);
    }
  }

  stopPrayerDrainTimer() {
    this.infoBoxManager.removeInfoBox(this.barrowsPrayerDrainTimer);
    (this.barrowsPrayerDrainTimer = null);
  }

  isInCrypt() {
    let localPlayer = this.client.getLocalPlayer();
    return ((localPlayer != null) && (localPlayer.getWorldLocation().getRegionID() == BarrowsPlugin.CRYPT_REGION_ID));
  }

  isBarrowsLoaded() {
    return ArrayUtils.contains(this.client.getMapRegions(), BarrowsPlugin.BARROWS_REGION_ID);
  }

}

