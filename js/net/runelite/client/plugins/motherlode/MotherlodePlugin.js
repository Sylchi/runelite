import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MotherlodeConfig } from './MotherlodeConfig.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { GameObject } from '../../../api/GameObject.js';
import { GameState } from '../../../api/GameState.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { Perspective } from '../../../api/Perspective.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { WallObject } from '../../../api/WallObject.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameObjectDespawned } from '../../../api/events/GameObjectDespawned.js';
import { GameObjectSpawned } from '../../../api/events/GameObjectSpawned.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { WallObjectDespawned } from '../../../api/events/WallObjectDespawned.js';
import { WallObjectSpawned } from '../../../api/events/WallObjectSpawned.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { ObjectID } from '../../../api/gameval/ObjectID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { ItemStack } from '../../game/ItemStack.js';
import { Plugin } from '../Plugin.js';
import { PluginLootReceived } from '../loottracker/PluginLootReceived.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { MotherlodeSceneOverlay } from './MotherlodeSceneOverlay.js';

export class MotherlodePlugin extends Plugin {
  static __f_MOTHERLODE_MAP_REGIONS_done = false;
  static get MOTHERLODE_MAP_REGIONS() {
    if (!MotherlodePlugin.__f_MOTHERLODE_MAP_REGIONS_done) { MotherlodePlugin.__f_MOTHERLODE_MAP_REGIONS_done = true; MotherlodePlugin.__f_MOTHERLODE_MAP_REGIONS = ImmutableSet.of_(14679, 14680, 14681, 14935, 14936, 14937, 15191, 15192, 15193); }
    return MotherlodePlugin.__f_MOTHERLODE_MAP_REGIONS;
  }
  static set MOTHERLODE_MAP_REGIONS(v) { MotherlodePlugin.__f_MOTHERLODE_MAP_REGIONS = v; MotherlodePlugin.__f_MOTHERLODE_MAP_REGIONS_done = true; }
  static __f_MINE_SPOTS_done = false;
  static get MINE_SPOTS() {
    if (!MotherlodePlugin.__f_MINE_SPOTS_done) { MotherlodePlugin.__f_MINE_SPOTS_done = true; MotherlodePlugin.__f_MINE_SPOTS = ImmutableSet.of_(ObjectID.MOTHERLODE_ORE_SINGLE, ObjectID.MOTHERLODE_ORE_LEFT, ObjectID.MOTHERLODE_ORE_MIDDLE, ObjectID.MOTHERLODE_ORE_RIGHT); }
    return MotherlodePlugin.__f_MINE_SPOTS;
  }
  static set MINE_SPOTS(v) { MotherlodePlugin.__f_MINE_SPOTS = v; MotherlodePlugin.__f_MINE_SPOTS_done = true; }
  static __f_MLM_ORE_TYPES_done = false;
  static get MLM_ORE_TYPES() {
    if (!MotherlodePlugin.__f_MLM_ORE_TYPES_done) { MotherlodePlugin.__f_MLM_ORE_TYPES_done = true; MotherlodePlugin.__f_MLM_ORE_TYPES = ImmutableSet.of_(ItemID.RUNITE_ORE, ItemID.ADAMANTITE_ORE, ItemID.MITHRIL_ORE, ItemID.GOLD_ORE, ItemID.COAL, ItemID.MOTHERLODE_NUGGET); }
    return MotherlodePlugin.__f_MLM_ORE_TYPES;
  }
  static set MLM_ORE_TYPES(v) { MotherlodePlugin.__f_MLM_ORE_TYPES = v; MotherlodePlugin.__f_MLM_ORE_TYPES_done = true; }
  static __f_ROCK_OBSTACLES_done = false;
  static get ROCK_OBSTACLES() {
    if (!MotherlodePlugin.__f_ROCK_OBSTACLES_done) { MotherlodePlugin.__f_ROCK_OBSTACLES_done = true; MotherlodePlugin.__f_ROCK_OBSTACLES = ImmutableSet.of_(ObjectID.MOTHERLODE_ROCKFALL_1, ObjectID.MOTHERLODE_ROCKFALL_2); }
    return MotherlodePlugin.__f_ROCK_OBSTACLES;
  }
  static set ROCK_OBSTACLES(v) { MotherlodePlugin.__f_ROCK_OBSTACLES = v; MotherlodePlugin.__f_ROCK_OBSTACLES_done = true; }
  static __f_SACK_LARGE_SIZE_done = false;
  static get SACK_LARGE_SIZE() {
    if (!MotherlodePlugin.__f_SACK_LARGE_SIZE_done) { MotherlodePlugin.__f_SACK_LARGE_SIZE_done = true; MotherlodePlugin.__f_SACK_LARGE_SIZE = 189; }
    return MotherlodePlugin.__f_SACK_LARGE_SIZE;
  }
  static set SACK_LARGE_SIZE(v) { MotherlodePlugin.__f_SACK_LARGE_SIZE = v; MotherlodePlugin.__f_SACK_LARGE_SIZE_done = true; }
  static __f_SACK_SIZE_done = false;
  static get SACK_SIZE() {
    if (!MotherlodePlugin.__f_SACK_SIZE_done) { MotherlodePlugin.__f_SACK_SIZE_done = true; MotherlodePlugin.__f_SACK_SIZE = 108; }
    return MotherlodePlugin.__f_SACK_SIZE;
  }
  static set SACK_SIZE(v) { MotherlodePlugin.__f_SACK_SIZE = v; MotherlodePlugin.__f_SACK_SIZE_done = true; }
  static __f_UPPER_FLOOR_HEIGHT_done = false;
  static get UPPER_FLOOR_HEIGHT() {
    if (!MotherlodePlugin.__f_UPPER_FLOOR_HEIGHT_done) { MotherlodePlugin.__f_UPPER_FLOOR_HEIGHT_done = true; MotherlodePlugin.__f_UPPER_FLOOR_HEIGHT = (-490); }
    return MotherlodePlugin.__f_UPPER_FLOOR_HEIGHT;
  }
  static set UPPER_FLOOR_HEIGHT(v) { MotherlodePlugin.__f_UPPER_FLOOR_HEIGHT = v; MotherlodePlugin.__f_UPPER_FLOOR_HEIGHT_done = true; }
  overlayManager;
  sceneOverlay;
  config;
  client;
  clientThread;
  eventBus;
  inMlm;
  curSackSize = 0;
  shouldUpdateOres;
  inventorySnapshot;
  veins = new HashSet();
  rocks = new HashSet();
  brokenStruts = new HashSet();

  static __fieldAnns = {
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    sceneOverlay: { type: "MotherlodeSceneOverlay", anns: ["Inject"], ctor: () => MotherlodeSceneOverlay },
    config: { type: "MotherlodeConfig", anns: ["Inject"] },
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    eventBus: { type: "EventBus", anns: ["Inject"], ctor: () => EventBus },
    inMlm: { type: "boolean", anns: ["Getter(AccessLevel.PACKAGE)"] },
    veins: { type: "Set", anns: ["Getter(AccessLevel.PACKAGE)"] },
    rocks: { type: "Set", anns: ["Getter(AccessLevel.PACKAGE)"] },
    brokenStruts: { type: "Set", anns: ["Getter(AccessLevel.PACKAGE)"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MotherlodePlugin.__clinitDone) return;
    MotherlodePlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((MotherlodeConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.sceneOverlay);
    (this.inMlm = this.checkInMlm());
    if (this.inMlm)
    {
      this.clientThread.invokeLater(__mref(this, "refreshSackValues"));
    }
  }

  shutDown() {
    this.overlayManager.remove(this.sceneOverlay);
    this.veins.clear();
    this.rocks.clear();
    this.brokenStruts.clear();
  }

  onVarbitChanged(event) {
    if ((this.inMlm && (event.getVarbitId() == VarbitID.MOTHERLODE_SACK_TRANSMIT)))
    {
      let lastSackValue = this.curSackSize;
      this.refreshSackValues();
      (this.shouldUpdateOres = (this.curSackSize < lastSackValue));
      if (this.shouldUpdateOres)
      {
        let itemContainer = this.client.getItemContainer(InventoryID.INV);
        if ((itemContainer != null))
        {
          (this.inventorySnapshot = HashMultiset.create());
          Arrays.stream(itemContainer.getItems()).filter((item) => MotherlodePlugin.MLM_ORE_TYPES.contains(item.getId())).forEach((item) => this.inventorySnapshot.add(item.getId(), item.getQuantity()));
        }
      }
    }
  }

  onChatMessage(event) {
    if (((!this.inMlm) || (event.getType() != ChatMessageType.SPAM)))
    {
      return;
    }
    let chatMessage = event.getMessage();
    switch (chatMessage) {
      case "You just found a Diamond!":
      case "You just found a Ruby!":
      case "You just found an Emerald!":
      case "You just found a Sapphire!":
    }
  }

  broadcastLootItem(itemId) {
    let lootEvent = PluginLootReceived.builder().source(this).name("Motherlode Mine").type(LootRecordType.EVENT).items(Collections.singleton(new ItemStack(itemId, 1, this.client.getLocalPlayer().getLocalLocation()))).build();
    this.eventBus.post(lootEvent);
  }

  onScriptPostFired(event) {
    if ((event.getScriptId() == ScriptID.MOTHERLODE_HUD_UPDATE))
    {
      this.recolorSackOverlay();
    }
  }

  recolorSackOverlay() {
    let inv = this.client.getItemContainer(InventoryID.INV);
    if ((inv == null))
    {
      return;
    }
    let sackSize = this.client.getVarbitValue(VarbitID.MOTHERLODE_SACK_TRANSMIT);
    let sackUpgraded = (this.client.getVarbitValue(VarbitID.MOTHERLODE_BIGGERSACK) == 1);
    let sackCapacity = (sackUpgraded ? MotherlodePlugin.SACK_LARGE_SIZE : MotherlodePlugin.SACK_SIZE);
    let payDir = inv.count(ItemID.PAYDIRT);
    let sackSizeWidget = this.client.getWidget(InterfaceID.MotherlodeHud.PAY_DIRT);
    let spaceTextWidget = this.client.getWidget(InterfaceID.MotherlodeHud.DEPOSITS);
    if (((sackSizeWidget != null) && (spaceTextWidget != null)))
    {
      if ((payDir >= (sackCapacity - sackSize)))
      {
        sackSizeWidget.setTextColor(16711680);
        spaceTextWidget.setTextColor(16711680);
      }
      else
      {
        sackSizeWidget.setTextColor(13158600);
        spaceTextWidget.setTextColor(16777215);
      }
    }
  }

  onWallObjectSpawned(event) {
    if ((!this.inMlm))
    {
      return;
    }
    let wallObject = event.getWallObject();
    if (MotherlodePlugin.MINE_SPOTS.contains(wallObject.getId()))
    {
      this.veins.add(wallObject);
    }
  }

  onWallObjectDespawned(event) {
    if ((!this.inMlm))
    {
      return;
    }
    let wallObject = event.getWallObject();
    this.veins.remove(wallObject);
  }

  onGameObjectSpawned(event) {
    if ((!this.inMlm))
    {
      return;
    }
    this.addGameObject(event.getGameObject());
  }

  onGameObjectDespawned(event) {
    if ((!this.inMlm))
    {
      return;
    }
    this.removeGameObject(event.getGameObject());
  }

  onGameStateChanged(event) {
    if ((event.getGameState() == GameState.LOADING))
    {
      this.veins.clear();
      this.rocks.clear();
      this.brokenStruts.clear();
      (this.inMlm = this.checkInMlm());
    }
    else
    if ((event.getGameState() == GameState.LOGIN_SCREEN))
    {
      (this.inMlm = false);
    }
  }

  onItemContainerChanged(event) {
    if ((!this.inMlm))
    {
      return;
    }
    this.recolorSackOverlay();
    if ((((!this.shouldUpdateOres) || (this.inventorySnapshot == null)) || (event.getContainerId() != InventoryID.INV)))
    {
      return;
    }
    let container = event.getItemContainer();
    let current = HashMultiset.create();
    Arrays.stream(container.getItems()).filter((item) => MotherlodePlugin.MLM_ORE_TYPES.contains(item.getId())).forEach((item) => current.add(item.getId(), item.getQuantity()));
    let delta = Multisets.difference(current, this.inventorySnapshot);
    let lootEvent = PluginLootReceived.builder().source(this).name("Motherlode Mine").type(LootRecordType.EVENT).items(delta.entrySet().stream().map((e) => new ItemStack(e.getElement(), e.getCount())).collect(Collectors.toList())).build();
    if (this.config.trackOresFound())
    {
      this.eventBus.post(lootEvent);
    }
    (this.inventorySnapshot = null);
    (this.shouldUpdateOres = false);
  }

  checkInMlm() {
    let gameState = this.client.getGameState();
    if (((gameState != GameState.LOGGED_IN) && (gameState != GameState.LOADING)))
    {
      return false;
    }
    let currentMapRegions = this.client.getMapRegions();
    for (const region of currentMapRegions)
    {
      if ((!MotherlodePlugin.MOTHERLODE_MAP_REGIONS.contains(region)))
      {
        return false;
      }
    }
    return true;
  }

  refreshSackValues() {
    (this.curSackSize = this.client.getVarbitValue(VarbitID.MOTHERLODE_SACK_TRANSMIT));
  }

  isUpstairs(localPoint) {
    return (Perspective.getTileHeight(this.client, localPoint, 0) < MotherlodePlugin.UPPER_FLOOR_HEIGHT);
  }

  addGameObject(gameObject) {
    if (MotherlodePlugin.ROCK_OBSTACLES.contains(gameObject.getId()))
    {
      this.rocks.add(gameObject);
    }
    if ((ObjectID.MOTHERLODE_WHEEL_STRUT_BROKEN == gameObject.getId()))
    {
      this.brokenStruts.add(gameObject);
    }
  }

  removeGameObject(gameObject) {
    this.rocks.remove(gameObject);
    this.brokenStruts.remove(gameObject);
  }

}

