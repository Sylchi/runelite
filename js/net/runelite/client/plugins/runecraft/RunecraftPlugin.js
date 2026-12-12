import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { AbyssRifts } from './AbyssRifts.js';
import { RunecraftConfig } from './RunecraftConfig.js';
import { ImmutableList } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Stream } from '../../../../../../tools/runtime/java/util/stream/Stream.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { DecorativeObject } from '../../../api/DecorativeObject.js';
import { GameState } from '../../../api/GameState.js';
import { Item } from '../../../api/Item.js';
import { NPC } from '../../../api/NPC.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { DecorativeObjectDespawned } from '../../../api/events/DecorativeObjectDespawned.js';
import { DecorativeObjectSpawned } from '../../../api/events/DecorativeObjectSpawned.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { NpcID } from '../../../api/gameval/NpcID.js';
import { Notifier } from '../../Notifier.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { HighlightedNpc } from '../../game/npcoverlay/HighlightedNpc.js';
import { NpcOverlayService } from '../../game/npcoverlay/NpcOverlayService.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { AbyssMinimapOverlay } from './AbyssMinimapOverlay.js';
import { AbyssOverlay } from './AbyssOverlay.js';
import { EssencePouchOverlay } from './EssencePouchOverlay.js';

export class RunecraftPlugin extends Plugin {
  static __f_POUCH_DECAYED_NOTIFICATION_MESSAGE_done = false;
  static get POUCH_DECAYED_NOTIFICATION_MESSAGE() {
    if (!RunecraftPlugin.__f_POUCH_DECAYED_NOTIFICATION_MESSAGE_done) { RunecraftPlugin.__f_POUCH_DECAYED_NOTIFICATION_MESSAGE_done = true; RunecraftPlugin.__f_POUCH_DECAYED_NOTIFICATION_MESSAGE = "Your rune pouch has decayed."; }
    return RunecraftPlugin.__f_POUCH_DECAYED_NOTIFICATION_MESSAGE;
  }
  static set POUCH_DECAYED_NOTIFICATION_MESSAGE(v) { RunecraftPlugin.__f_POUCH_DECAYED_NOTIFICATION_MESSAGE = v; RunecraftPlugin.__f_POUCH_DECAYED_NOTIFICATION_MESSAGE_done = true; }
  static __f_POUCH_DECAYED_MESSAGE_done = false;
  static get POUCH_DECAYED_MESSAGE() {
    if (!RunecraftPlugin.__f_POUCH_DECAYED_MESSAGE_done) { RunecraftPlugin.__f_POUCH_DECAYED_MESSAGE_done = true; RunecraftPlugin.__f_POUCH_DECAYED_MESSAGE = "Your pouch has decayed through use."; }
    return RunecraftPlugin.__f_POUCH_DECAYED_MESSAGE;
  }
  static set POUCH_DECAYED_MESSAGE(v) { RunecraftPlugin.__f_POUCH_DECAYED_MESSAGE = v; RunecraftPlugin.__f_POUCH_DECAYED_MESSAGE_done = true; }
  static __f_DEGRADED_POUCHES_done = false;
  static get DEGRADED_POUCHES() {
    if (!RunecraftPlugin.__f_DEGRADED_POUCHES_done) { RunecraftPlugin.__f_DEGRADED_POUCHES_done = true; RunecraftPlugin.__f_DEGRADED_POUCHES = ImmutableList.of_(ItemID.RCU_POUCH_MEDIUM_DEGRADE, ItemID.RCU_POUCH_LARGE_DEGRADE, ItemID.RCU_POUCH_GIANT_DEGRADE, ItemID.RCU_POUCH_COLOSSAL_DEGRADE); }
    return RunecraftPlugin.__f_DEGRADED_POUCHES;
  }
  static set DEGRADED_POUCHES(v) { RunecraftPlugin.__f_DEGRADED_POUCHES = v; RunecraftPlugin.__f_DEGRADED_POUCHES_done = true; }
  static __f_ABYSS_REGION_done = false;
  static get ABYSS_REGION() {
    if (!RunecraftPlugin.__f_ABYSS_REGION_done) { RunecraftPlugin.__f_ABYSS_REGION_done = true; RunecraftPlugin.__f_ABYSS_REGION = 12107; }
    return RunecraftPlugin.__f_ABYSS_REGION;
  }
  static set ABYSS_REGION(v) { RunecraftPlugin.__f_ABYSS_REGION = v; RunecraftPlugin.__f_ABYSS_REGION_done = true; }
  abyssObjects = new HashSet();
  degradedPouchInInventory;
  overlayManager;
  abyssOverlay;
  abyssMinimapOverlay;
  essencePouchOverlay;
  config;
  notifier;
  npcOverlayService;
  highlightDarkMage = __mref(this, "highlightDarkMage");

  static __fieldAnns = {
    abyssObjects: { type: "Set", anns: ["Getter(AccessLevel.PACKAGE)"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    abyssOverlay: { type: "AbyssOverlay", anns: ["Inject"], ctor: () => AbyssOverlay },
    abyssMinimapOverlay: { type: "AbyssMinimapOverlay", anns: ["Inject"], ctor: () => AbyssMinimapOverlay },
    essencePouchOverlay: { type: "EssencePouchOverlay", anns: ["Inject"], ctor: () => EssencePouchOverlay },
    config: { type: "RunecraftConfig", anns: ["Inject"] },
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    npcOverlayService: { type: "NpcOverlayService", anns: ["Inject"], ctor: () => NpcOverlayService },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RunecraftPlugin.__clinitDone) return;
    RunecraftPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((RunecraftConfig).class);
  }

  startUp() {
    this.npcOverlayService.registerHighlighter(this.highlightDarkMage);
    this.overlayManager.add(this.abyssOverlay);
    this.overlayManager.add(this.abyssMinimapOverlay);
    this.overlayManager.add(this.essencePouchOverlay);
  }

  shutDown() {
    this.npcOverlayService.unregisterHighlighter(this.highlightDarkMage);
    this.overlayManager.remove(this.abyssOverlay);
    this.overlayManager.remove(this.abyssMinimapOverlay);
    this.overlayManager.remove(this.essencePouchOverlay);
    this.abyssObjects.clear();
    (this.degradedPouchInInventory = false);
  }

  onChatMessage(event) {
    if ((event.getType() != ChatMessageType.GAMEMESSAGE))
    {
      return;
    }
    if (event.getMessage().contains(RunecraftPlugin.POUCH_DECAYED_MESSAGE))
    {
      this.notifier.notify(this.config.degradingNotification(), RunecraftPlugin.POUCH_DECAYED_NOTIFICATION_MESSAGE);
    }
  }

  onDecorativeObjectSpawned(event) {
    let decorativeObject = event.getDecorativeObject();
    if ((AbyssRifts.getRift(decorativeObject.getId()) != null))
    {
      this.abyssObjects.add(decorativeObject);
    }
  }

  onDecorativeObjectDespawned(event) {
    let decorativeObject = event.getDecorativeObject();
    this.abyssObjects.remove(decorativeObject);
  }

  onGameStateChanged(event) {
    let gameState = event.getGameState();
    if ((gameState == GameState.LOADING))
    {
      this.abyssObjects.clear();
    }
  }

  onItemContainerChanged(event) {
    if ((event.getContainerId() != InventoryID.INV))
    {
      return;
    }
    let items = event.getItemContainer().getItems();
    (this.degradedPouchInInventory = Stream.of_(items).anyMatch((i) => RunecraftPlugin.DEGRADED_POUCHES.contains(i.getId())));
  }

  highlightDarkMage(npc) {
    if ((npc.getId() == NpcID.RCU_ZAMMY_MAGE2))
    {
      return HighlightedNpc.builder().npc(npc).tile(true).highlightColor(Color.GREEN).render((n) => (this.config.hightlightDarkMage() && this.degradedPouchInInventory)).build();
    }
    return null;
  }

}

