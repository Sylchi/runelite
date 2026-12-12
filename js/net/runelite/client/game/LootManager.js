import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ItemStack } from './ItemStack.js';
import { ArrayListMultimap } from '../../../../../tools/runtime/com/google/common/collect/ArrayListMultimap.js';
import { ImmutableList } from '../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { ImmutableMap } from '../../../../../tools/runtime/com/google/common/collect/ImmutableMap.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { Collection } from '../../../../../tools/runtime/java/util/Collection.js';
import { Collections } from '../../../../../tools/runtime/java/util/Collections.js';
import { HashSet } from '../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Client } from '../../api/Client.js';
import { NPC } from '../../api/NPC.js';
import { NPCComposition } from '../../api/NPCComposition.js';
import { Player } from '../../api/Player.js';
import { ScriptEvent } from '../../api/ScriptEvent.js';
import { ScriptID } from '../../api/ScriptID.js';
import { Tile } from '../../api/Tile.js';
import { TileItem } from '../../api/TileItem.js';
import { LocalPoint } from '../../api/coords/LocalPoint.js';
import { WorldArea } from '../../api/coords/WorldArea.js';
import { WorldPoint } from '../../api/coords/WorldPoint.js';
import { AnimationChanged } from '../../api/events/AnimationChanged.js';
import { GameTick } from '../../api/events/GameTick.js';
import { ItemDespawned } from '../../api/events/ItemDespawned.js';
import { ItemSpawned } from '../../api/events/ItemSpawned.js';
import { NpcChanged } from '../../api/events/NpcChanged.js';
import { NpcDespawned } from '../../api/events/NpcDespawned.js';
import { PlayerDespawned } from '../../api/events/PlayerDespawned.js';
import { ScriptPreFired } from '../../api/events/ScriptPreFired.js';
import { AnimationID } from '../../api/gameval/AnimationID.js';
import { ItemID } from '../../api/gameval/ItemID.js';
import { NpcID } from '../../api/gameval/NpcID.js';
import { EventBus } from '../eventbus/EventBus.js';
import { ServerNpcLoot } from '../events/ServerNpcLoot.js';
import { NpcLootReceived } from '../events/NpcLootReceived.js';
import { PlayerLootReceived } from '../events/PlayerLootReceived.js';
import { Text } from '../util/Text.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { NpcUtil } from './NpcUtil.js';

export class LootManager {
  static __f_NPC_DEATH_ANIMATIONS_done = false;
  static get NPC_DEATH_ANIMATIONS() {
    if (!LootManager.__f_NPC_DEATH_ANIMATIONS_done) { LootManager.__f_NPC_DEATH_ANIMATIONS_done = true; LootManager.__f_NPC_DEATH_ANIMATIONS = ImmutableMap.of_(NpcID.SLAYER_KRAKEN, AnimationID.SWAN_QUEEN_DEATH, NpcID.HUEY_HEAD_DEFEATED, AnimationID.HUEY_KNOCKOUT); }
    return LootManager.__f_NPC_DEATH_ANIMATIONS;
  }
  static set NPC_DEATH_ANIMATIONS(v) { LootManager.__f_NPC_DEATH_ANIMATIONS = v; LootManager.__f_NPC_DEATH_ANIMATIONS_done = true; }
  eventBus;
  client;
  npcUtil;
  itemSpawns = ArrayListMultimap.create();
  killPoints = new HashSet();
  playerLocationLastTick;
  krakenPlayerLocation;
  delayedLootNpc;
  delayedLootTick = 0;
  delayedLootAreas;
  scriptNpc;
  scriptEventId = 0;
  scriptItems = new ArrayList(4);

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    3: [{ type: "EventBus", ctor: () => EventBus }, { type: "Client" }, { type: "NpcUtil", ctor: () => NpcUtil }],
  };

  constructor(eventBus, client, npcUtil) {
    (this.eventBus = eventBus);
    (this.client = client);
    (this.npcUtil = npcUtil);
    eventBus.register(this);
  }

  static __clinitDone = false;
  static __clinit() {
    if (LootManager.__clinitDone) return;
    LootManager.__clinitDone = true;
  }

  onNpcDespawned(npcDespawned) {
    let npc = npcDespawned.getNpc();
    if ((npc == this.delayedLootNpc))
    {
      this.clearDelayedLootNpc();
    }
    if ((!this.npcUtil.isDying(npc)))
    {
      let id = npc.getId();
      switch (id) {
        case NpcID.SLAYER_GARGOYLE_1:
        case NpcID.SLAYER_GARGOYLE_DEAD:
        case NpcID.SLAYER_CAVE_GARGOYLE:
        case NpcID.SUPERIOR_GARGOYLE:
        case NpcID.SUPERIOR_GARGOYLE_DEAD:
        case NpcID.GARGBOSS_DUSK_PHASE4:
        case NpcID.GARGBOSS_DUSK_DEATH:
        case NpcID.SLAYER_ROCKSLUG:
        case NpcID.SLAYER_ROCKSLUG_BABY:
        case NpcID.SUPERIOR_ROCKSLUG:
        case NpcID.SLAYER_LIZARD_SMALL1_GREEN:
        case NpcID.SLAYER_LIZARD_SMALL2_SANDY:
        case NpcID.SLAYER_LIZARD_LARGE1_GREEN:
        case NpcID.SLAYER_LIZARD_LARGE2_SANDY:
        case NpcID.SLAYER_LIZARD_LARGE3_SANDY:
        case NpcID.SLAYER_LIZARD_MASSIVE:
        case NpcID.SLAYER_MUTATED_ZYGOMITE_ADOLESCENT:
        case NpcID.SLAYER_MUTATED_ZYGOMITE_ADULT:
        case NpcID.FOSSIL_ZYGOMITE:
        default:
      }
    }
    this.processNpcLoot(npc);
  }

  onPlayerDespawned(playerDespawned) {
    let player = playerDespawned.getPlayer();
    if ((player.getHealthRatio() != 0))
    {
      return;
    }
    let worldPoint = player.getWorldLocation();
    let location = LocalPoint.fromWorld(this.client, worldPoint);
    if (((location == null) || this.killPoints.contains(worldPoint)))
    {
      return;
    }
    let x = location.getSceneX();
    let y = location.getSceneY();
    let packed = ((x << 8) | y);
    let items = this.itemSpawns.get_(packed).stream().map((i) => new ItemStack(i.getId(), i.getQuantity())).collect(Collectors.toList());
    if (__isEmpty(items))
    {
      return;
    }
    this.killPoints.add(worldPoint);
    this.eventBus.post(new PlayerLootReceived(player, items));
  }

  onItemSpawned(itemSpawned) {
    let item = itemSpawned.getItem();
    let tile = itemSpawned.getTile();
    let location = tile.getLocalLocation();
    let packed = ((location.getSceneX() << 8) | location.getSceneY());
    this.itemSpawns.put(packed, item);
    LootManager.log.debug("Item spawn {} ({}) location {}", item.getId(), item.getQuantity(), location);
  }

  onItemDespawned(itemDespawned) {
    let item = itemDespawned.getItem();
    let location = itemDespawned.getTile().getLocalLocation();
    LootManager.log.debug("Item despawn {} ({}) location {}", item.getId(), item.getQuantity(), location);
  }

  onAnimationChanged(e) {
    if ((!(e.getActor() instanceof NPC)))
    {
      return;
    }
    let npc = e.getActor();
    let id = npc.getId();
    let deathAnim = LootManager.NPC_DEATH_ANIMATIONS.get_(id);
    if (((deathAnim != null) && (deathAnim == npc.getAnimation())))
    {
      if ((id == NpcID.SLAYER_KRAKEN))
      {
        (this.krakenPlayerLocation = this.client.getLocalPlayer().getWorldLocation());
      }
      else
      {
        this.processNpcLoot(npc);
      }
    }
  }

  onNpcChanged(npcChanged) {
    let npc = npcChanged.getNpc();
    if (((npc.getId() == NpcID.NIGHTMARE_DYING) || (npc.getId() == NpcID.NIGHTMARE_CHALLENGE_DYING)))
    {
      (this.delayedLootNpc = npc);
      (this.delayedLootTick = 10);
    }
    else
    if ((npc.getId() == NpcID.SWAMP_WALLBEAST))
    {
      (this.delayedLootNpc = npc);
      (this.delayedLootTick = 1);
      (this.delayedLootAreas = this.getDropLocations(npc));
    }
    else
    if (((npc.getId() == NpcID.DUKE_SUCELLUS_DEAD) || (npc.getId() == NpcID.DUKE_SUCELLUS_DEAD_QUEST)))
    {
      (this.delayedLootNpc = npc);
      (this.delayedLootTick = 5);
      (this.delayedLootAreas = this.getDropLocations(npc));
    }
  }

  onGameTick(gameTick) {
    if (((this.delayedLootNpc != null) && ((this.delayedLootTick--) == 0)))
    {
      this.processDelayedLoot();
      this.clearDelayedLootNpc();
    }
    let local = this.client.getLocalPlayer();
    if ((local != null))
    {
      (this.playerLocationLastTick = local.getWorldLocation());
    }
    this.itemSpawns.clear();
    this.killPoints.clear();
    this.processScriptLoot();
  }

  onScriptPreFired(event) {
    if ((event.getScriptId() == ScriptID.LOOTTRACKER_ADD_LOOT))
    {
      let scriptEvent = event.getScriptEvent();
      let npcId = ((scriptEvent.getArguments()[1]) | 0);
      let eventId = ((scriptEvent.getArguments()[2]) | 0);
      let itemId = ((scriptEvent.getArguments()[3]) | 0);
      let qty = ((scriptEvent.getArguments()[4]) | 0);
      LootManager.log.debug("loottracker_add_loot npc={} event={} item={} qty={}", npcId, eventId, itemId, qty);
      if ((this.scriptEventId != eventId))
      {
        this.processScriptLoot();
      }
      let npcComposition = this.client.getNpcDefinition(npcId);
      let name = Text.removeTags(npcComposition.getName());
      if (((!__isEmpty(name)) && (!__eq("null", name))))
      {
        (this.scriptNpc = npcComposition);
      }
      (this.scriptEventId = eventId);
      this.scriptItems.add(new ItemStack(itemId, qty));
    }
  }

  processScriptLoot() {
    if (((this.scriptNpc != null) && (!__isEmpty(this.scriptItems))))
    {
      this.eventBus.post(new ServerNpcLoot(this.scriptNpc, this.scriptItems));
    }
    (this.scriptNpc = null);
    this.scriptItems.clear();
  }

  processDelayedLoot() {
    if ((this.delayedLootAreas == null))
    {
      (this.delayedLootAreas = List.of_(this.getAdjacentSquareLootTile(this.delayedLootNpc).toWorldArea()));
    }
    let itemStacks = this.getItemStacksFromAreas(this.delayedLootAreas);
    if ((!__isEmpty(itemStacks)))
    {
      LootManager.log.debug("Got delayed loot stack from {}: {}", this.delayedLootNpc.getName(), itemStacks);
      this.eventBus.post(new NpcLootReceived(this.delayedLootNpc, itemStacks));
    }
    else
    {
      LootManager.log.debug("Delayed loot expired with no loot");
    }
  }

  processNpcLoot(npc) {
    let allItems = this.getItemStacksFromAreas(this.getDropLocations(npc));
    if ((!__isEmpty(allItems)))
    {
      this.eventBus.post(new NpcLootReceived(npc, allItems));
    }
  }

  getItemStacksFromAreas(areas) {
    let allItems = new ArrayList();
    for (const dropLocation of areas)
    {
      let worldPoint = dropLocation.toWorldPoint();
      let location = LocalPoint.fromWorld(this.client, worldPoint);
      if ((location == null))
      {
        continue;
      }
      let x = location.getSceneX();
      let y = location.getSceneY();
      for (let i = 0; (i < dropLocation.getWidth()); (i++))
      {
        for (let j = 0; (j < dropLocation.getHeight()); (j++))
        {
          let dropPoint = new WorldPoint((worldPoint.getX() + i), (worldPoint.getY() + j), worldPoint.getPlane());
          if ((!this.killPoints.add(dropPoint)))
          {
            continue;
          }
          let packed = (((x + i) << 8) | (y + j));
          let items = this.itemSpawns.get_(packed);
          items.forEach((item) => allItems.add(new ItemStack(item.getId(), item.getQuantity())));
        }
      }
    }
    return allItems;
  }

  getDropLocations(npc) {
    switch (npc.getId()) {
      case NpcID.SLAYER_KRAKEN_BOSS:
      case NpcID.KRAKEN_PET:
      case NpcID.POH_KRAKEN_PET:
      case NpcID.SLAYER_KRAKEN:
      case NpcID.SNAKEBOSS_BOSS_RANGED:
      case NpcID.SNAKEBOSS_BOSS_MELEE:
      case NpcID.SNAKEBOSS_BOSS_MAGIC:
      case NpcID.POH_MOUNTED_VORKATH:
      case NpcID.VORKATH_SLEEPING_NOOP:
      case NpcID.VORKATH_SLEEPING:
      case NpcID.VORKATH_QUEST:
      case NpcID.VORKATH:
      case NpcID.NEX:
      case NpcID.NEX_SPAWNING:
      case NpcID.NEX_SOULSPLIT:
      case NpcID.NEX_DEFLECT:
      case NpcID.NEX_DYING:
      case NpcID.VETION_2:
      case NpcID.CLANCUP_CALLISTO:
      case NpcID.CALLISTO:
      case NpcID.CLANCUP_VENENATIS:
      case NpcID.VENENATIS:
      case NpcID.VETION_2_SINGLE:
      case NpcID.CALLISTO_SINGLES:
      case NpcID.VENENATIS_SINGLES:
      case NpcID.DUKE_SUCELLUS_DEAD:
      case NpcID.DUKE_SUCELLUS_DEAD_QUEST:
      case NpcID.VARDORVIS:
      case NpcID.VARDORVIS_QUEST:
      case NpcID.LEVIATHAN:
      case NpcID.LEVIATHAN_QUEST:
      case NpcID.SWAMP_WALLBEAST:
      case NpcID.HUEY_HEAD_DEFEATED:
    }
    return Collections.singletonList(npc.getWorldArea());
  }

  getAdjacentSquareLootTile(npc) {
    let composition = npc.getComposition();
    let worldLocation = npc.getWorldLocation();
    let x = worldLocation.getX();
    let y = worldLocation.getY();
    if ((this.playerLocationLastTick.getX() < x))
    {
      (x -= 1);
    }
    else
    {
      (x += Math.min((this.playerLocationLastTick.getX() - x), composition.getSize()));
    }
    if ((this.playerLocationLastTick.getY() < y))
    {
      (y -= 1);
    }
    else
    {
      (y += Math.min((this.playerLocationLastTick.getY() - y), composition.getSize()));
    }
    return new WorldPoint(x, y, worldLocation.getPlane());
  }

  getItemSpawns(worldPoint) {
    let localPoint = LocalPoint.fromWorld(this.client, worldPoint);
    if ((localPoint == null))
    {
      return Collections.emptyList();
    }
    let sceneX = localPoint.getSceneX();
    let sceneY = localPoint.getSceneY();
    let packed = ((sceneX << 8) | sceneY);
    let itemStacks = this.itemSpawns.get_(packed);
    return itemStacks.stream().map((ti) => new ItemStack(ti.getId(), ti.getQuantity())).collect(Collectors.toList());
  }

  clearDelayedLootNpc() {
    (this.delayedLootNpc = null);
    (this.delayedLootTick = 0);
    (this.delayedLootAreas = null);
  }

}

