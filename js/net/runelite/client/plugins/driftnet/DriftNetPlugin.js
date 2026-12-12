import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DriftNet } from './DriftNet.js';
import { DriftNetConfig } from './DriftNetConfig.js';
import { DriftNetStatus } from './DriftNetStatus.js';
import { ImmutableList } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Actor } from '../../../api/Actor.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { GameObject } from '../../../api/GameObject.js';
import { GameState } from '../../../api/GameState.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { NPC } from '../../../api/NPC.js';
import { Player } from '../../../api/Player.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameObjectDespawned } from '../../../api/events/GameObjectDespawned.js';
import { GameObjectSpawned } from '../../../api/events/GameObjectSpawned.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { InteractingChanged } from '../../../api/events/InteractingChanged.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { NpcDespawned } from '../../../api/events/NpcDespawned.js';
import { NpcSpawned } from '../../../api/events/NpcSpawned.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { NpcID } from '../../../api/gameval/NpcID.js';
import { ObjectID } from '../../../api/gameval/ObjectID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { DriftNetOverlay } from './DriftNetOverlay.js';

export class DriftNetPlugin extends Plugin {
  static __f_CONFIG_GROUP_done = false;
  static get CONFIG_GROUP() {
    if (!DriftNetPlugin.__f_CONFIG_GROUP_done) { DriftNetPlugin.__f_CONFIG_GROUP_done = true; DriftNetPlugin.__f_CONFIG_GROUP = "driftnet"; }
    return DriftNetPlugin.__f_CONFIG_GROUP;
  }
  static set CONFIG_GROUP(v) { DriftNetPlugin.__f_CONFIG_GROUP = v; DriftNetPlugin.__f_CONFIG_GROUP_done = true; }
  static __f_UNDERWATER_REGION_done = false;
  static get UNDERWATER_REGION() {
    if (!DriftNetPlugin.__f_UNDERWATER_REGION_done) { DriftNetPlugin.__f_UNDERWATER_REGION_done = true; DriftNetPlugin.__f_UNDERWATER_REGION = 15008; }
    return DriftNetPlugin.__f_UNDERWATER_REGION;
  }
  static set UNDERWATER_REGION(v) { DriftNetPlugin.__f_UNDERWATER_REGION = v; DriftNetPlugin.__f_UNDERWATER_REGION_done = true; }
  static __f_CHAT_PRODDING_FISH_done = false;
  static get CHAT_PRODDING_FISH() {
    if (!DriftNetPlugin.__f_CHAT_PRODDING_FISH_done) { DriftNetPlugin.__f_CHAT_PRODDING_FISH_done = true; DriftNetPlugin.__f_CHAT_PRODDING_FISH = "You prod at the shoal of fish to scare it."; }
    return DriftNetPlugin.__f_CHAT_PRODDING_FISH;
  }
  static set CHAT_PRODDING_FISH(v) { DriftNetPlugin.__f_CHAT_PRODDING_FISH = v; DriftNetPlugin.__f_CHAT_PRODDING_FISH_done = true; }
  client;
  clientThread;
  config;
  overlayManager;
  overlay;
  fish = new HashSet();
  taggedFish = new HashMap();
  NETS = ImmutableList.of_(new DriftNet(ObjectID.FOSSIL_DRIFT_NET1_MULTI, VarbitID.FOSSIL_DRIFT_NET1, VarbitID.FOSSIL_DRIFT_NET1_CATCH, ImmutableSet.of_(new WorldPoint(3746, 10297, 1), new WorldPoint(3747, 10297, 1), new WorldPoint(3748, 10297, 1), new WorldPoint(3749, 10297, 1))), new DriftNet(ObjectID.FOSSIL_DRIFT_NET2_MULTI, VarbitID.FOSSIL_DRIFT_NET2, VarbitID.FOSSIL_DRIFT_NET2_CATCH, ImmutableSet.of_(new WorldPoint(3742, 10288, 1), new WorldPoint(3742, 10289, 1), new WorldPoint(3742, 10290, 1), new WorldPoint(3742, 10291, 1), new WorldPoint(3742, 10292, 1))));
  inDriftNetArea;
  armInteraction;
  driftNetsInInventory;
  annette;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    config: { type: "DriftNetConfig", anns: ["Inject"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "DriftNetOverlay", anns: ["Inject"], ctor: () => DriftNetOverlay },
    fish: { type: "Set", anns: ["Getter"] },
    taggedFish: { type: "Map", anns: ["Getter"] },
    NETS: { type: "List", anns: ["Getter"], ctor: () => List },
    inDriftNetArea: { type: "boolean", anns: ["Getter"] },
    driftNetsInInventory: { type: "boolean", anns: ["Getter"] },
    annette: { type: "GameObject", anns: ["Getter"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DriftNetPlugin.__clinitDone) return;
    DriftNetPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((DriftNetConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    if ((this.client.getGameState() == GameState.LOGGED_IN))
    {
      this.clientThread.invokeLater(() => {
        (this.inDriftNetArea = this.checkArea());
        this.updateDriftNetVarbits();
});
    }
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.reset();
  }

  onGameStateChanged(event) {
    if ((event.getGameState() != GameState.LOGGED_IN))
    {
      (this.annette = null);
    }
    switch (event.getGameState()) {
      case (typeof LOGIN_SCREEN === 'undefined' ? null : LOGIN_SCREEN):
      case (typeof HOPPING === 'undefined' ? null : HOPPING):
      case (typeof LOADING === 'undefined' ? null : LOADING):
      case (typeof LOGGED_IN === 'undefined' ? null : LOGGED_IN):
    }
  }

  reset() {
    this.fish.clear();
    this.taggedFish.clear();
    (this.armInteraction = false);
    (this.inDriftNetArea = false);
  }

  onVarbitChanged(event) {
    this.updateDriftNetVarbits();
  }

  updateDriftNetVarbits() {
    if ((!this.inDriftNetArea))
    {
      return;
    }
    for (const net of this.NETS)
    {
      let status = DriftNetStatus.of_(this.client.getVarbitValue(net.getStatusVarbit()));
      let count = this.client.getVarbitValue(net.getCountVarbit());
      net.setStatus(status);
      net.setCount(count);
    }
  }

  onInteractingChanged(event) {
    if ((((this.armInteraction && (event.getSource() == this.client.getLocalPlayer())) && (event.getTarget() instanceof NPC)) && (event.getTarget().getId() == NpcID.FOSSIL_FISH_SHOAL)))
    {
      this.tagFish(event.getTarget());
      (this.armInteraction = false);
    }
  }

  isFishNextToNet(fish, nets) {
    let fishTile = WorldPoint.fromLocalInstance(this.client, fish.getLocalLocation());
    return nets.stream().anyMatch((net) => net.getAdjacentTiles().contains(fishTile));
  }

  isTagExpired(tick) {
    return ((tick + this.config.timeoutDelay()) < this.client.getTickCount());
  }

  onGameTick(tick) {
    if ((!this.inDriftNetArea))
    {
      return;
    }
    let closedNets = this.NETS.stream().filter(__mref(DriftNet, "isNotAcceptingFish")).collect(Collectors.toList());
    this.taggedFish.entrySet().removeIf((entry) => (this.isTagExpired(entry.getValue()) || this.isFishNextToNet(entry.getKey(), closedNets)));
    this.NETS.forEach((net) => net.setPrevTickStatus(net.getStatus()));
    (this.armInteraction = false);
  }

  onChatMessage(event) {
    if ((!this.inDriftNetArea))
    {
      return;
    }
    if (((event.getType() == ChatMessageType.SPAM) && __eq(event.getMessage(), DriftNetPlugin.CHAT_PRODDING_FISH)))
    {
      let target = this.client.getLocalPlayer().getInteracting();
      if (((target instanceof NPC) && (target.getId() == NpcID.FOSSIL_FISH_SHOAL)))
      {
        this.tagFish(target);
      }
      else
      {
        (this.armInteraction = true);
      }
    }
  }

  tagFish(fish) {
    let fishTarget = fish;
    this.taggedFish.put(fishTarget, this.client.getTickCount());
  }

  onNpcSpawned(event) {
    let npc = event.getNpc();
    if ((npc.getId() == NpcID.FOSSIL_FISH_SHOAL))
    {
      this.fish.add(npc);
    }
  }

  onNpcDespawned(event) {
    let npc = event.getNpc();
    this.fish.remove(npc);
    this.taggedFish.remove(npc);
  }

  onGameObjectSpawned(event) {
    let object = event.getGameObject();
    if ((object.getId() == ObjectID.FOSSIL_MERMAID_DRIFTNETS))
    {
      (this.annette = object);
    }
    for (const net of this.NETS)
    {
      if ((net.getObjectId() == object.getId()))
      {
        net.setNet(object);
      }
    }
  }

  onGameObjectDespawned(event) {
    let object = event.getGameObject();
    if ((object == this.annette))
    {
      (this.annette = null);
    }
    for (const net of this.NETS)
    {
      if ((net.getObjectId() == object.getId()))
      {
        net.setNet(null);
      }
    }
  }

  onItemContainerChanged(event) {
    let itemContainer = event.getItemContainer();
    if ((itemContainer != this.client.getItemContainer(InventoryID.INV)))
    {
      return;
    }
    (this.driftNetsInInventory = itemContainer.contains(ItemID.FOSSIL_DRIFT_NET));
  }

  checkArea() {
    let localPlayer = this.client.getLocalPlayer();
    if (((localPlayer == null) || (!this.client.isInInstancedRegion())))
    {
      return false;
    }
    let point = WorldPoint.fromLocalInstance(this.client, localPlayer.getLocalLocation());
    return (point.getRegionID() == DriftNetPlugin.UNDERWATER_REGION);
  }

}

