import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { HunterConfig } from './HunterConfig.js';
import { HunterTrap } from './HunterTrap.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { Client } from '../../../api/Client.js';
import { GameObject } from '../../../api/GameObject.js';
import { Player } from '../../../api/Player.js';
import { Tile } from '../../../api/Tile.js';
import { Angle } from '../../../api/coords/Angle.js';
import { Direction } from '../../../api/coords/Direction.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { GameObjectSpawned } from '../../../api/events/GameObjectSpawned.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { ObjectID } from '../../../api/gameval/ObjectID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Notifier } from '../../Notifier.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { TrapOverlay } from './TrapOverlay.js';

export class HunterPlugin extends Plugin {
  client;
  overlayManager;
  overlay;
  notifier;
  config;
  traps = new HashMap();
  static __f_CRAB_TRAP_VARBITS_done = false;
  static get CRAB_TRAP_VARBITS() {
    if (!HunterPlugin.__f_CRAB_TRAP_VARBITS_done) { HunterPlugin.__f_CRAB_TRAP_VARBITS_done = true; HunterPlugin.__f_CRAB_TRAP_VARBITS = new ImmutableBiMap.Builder().put(VarbitID.CRAB_TRAP_PANDEMONIUM_1, ObjectID.CRAB_TRAP_PANDEMONIUM_1).put(VarbitID.CRAB_TRAP_PANDEMONIUM_2, ObjectID.CRAB_TRAP_PANDEMONIUM_2).put(VarbitID.CRAB_TRAP_PANDEMONIUM_3, ObjectID.CRAB_TRAP_PANDEMONIUM_3).put(VarbitID.CRAB_TRAP_PANDEMONIUM_4, ObjectID.CRAB_TRAP_PANDEMONIUM_4).put(VarbitID.CRAB_TRAP_PANDEMONIUM_5, ObjectID.CRAB_TRAP_PANDEMONIUM_5).put(VarbitID.CRAB_TRAP_GREAT_CONCH_NORTH_1, ObjectID.CRAB_TRAP_GREAT_CONCH_NORTH_1).put(VarbitID.CRAB_TRAP_GREAT_CONCH_NORTH_2, ObjectID.CRAB_TRAP_GREAT_CONCH_NORTH_2).put(VarbitID.CRAB_TRAP_GREAT_CONCH_NORTH_3, ObjectID.CRAB_TRAP_GREAT_CONCH_NORTH_3).put(VarbitID.CRAB_TRAP_GREAT_CONCH_NORTH_4, ObjectID.CRAB_TRAP_GREAT_CONCH_NORTH_4).put(VarbitID.CRAB_TRAP_GREAT_CONCH_NORTH_5, ObjectID.CRAB_TRAP_GREAT_CONCH_NORTH_5).put(VarbitID.CRAB_TRAP_GREAT_CONCH_EAST_1, ObjectID.CRAB_TRAP_GREAT_CONCH_EAST_1).put(VarbitID.CRAB_TRAP_GREAT_CONCH_EAST_2, ObjectID.CRAB_TRAP_GREAT_CONCH_EAST_2).put(VarbitID.CRAB_TRAP_GREAT_CONCH_EAST_3, ObjectID.CRAB_TRAP_GREAT_CONCH_EAST_3).put(VarbitID.CRAB_TRAP_GREAT_CONCH_EAST_4, ObjectID.CRAB_TRAP_GREAT_CONCH_EAST_4).put(VarbitID.CRAB_TRAP_GREAT_CONCH_EAST_5, ObjectID.CRAB_TRAP_GREAT_CONCH_EAST_5).put(VarbitID.CRAB_TRAP_CROWN_JEWEL_1, ObjectID.CRAB_TRAP_CROWN_JEWEL_1).put(VarbitID.CRAB_TRAP_CROWN_JEWEL_2, ObjectID.CRAB_TRAP_CROWN_JEWEL_2).put(VarbitID.CRAB_TRAP_CROWN_JEWEL_3, ObjectID.CRAB_TRAP_CROWN_JEWEL_3).put(VarbitID.CRAB_TRAP_CROWN_JEWEL_4, ObjectID.CRAB_TRAP_CROWN_JEWEL_4).put(VarbitID.CRAB_TRAP_CROWN_JEWEL_5, ObjectID.CRAB_TRAP_CROWN_JEWEL_5).build(); }
    return HunterPlugin.__f_CRAB_TRAP_VARBITS;
  }
  static set CRAB_TRAP_VARBITS(v) { HunterPlugin.__f_CRAB_TRAP_VARBITS = v; HunterPlugin.__f_CRAB_TRAP_VARBITS_done = true; }
  lastTickLocalPlayerLocation;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "TrapOverlay", anns: ["Inject"], ctor: () => TrapOverlay },
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    config: { type: "HunterConfig", anns: ["Inject"] },
    traps: { type: "Map", anns: ["Getter"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (HunterPlugin.__clinitDone) return;
    HunterPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((HunterConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.overlay.updateConfig();
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.traps.clear();
  }

  onGameObjectSpawned(event) {
    let gameObject = event.getGameObject();
    let trapLocation = gameObject.getWorldLocation();
    let myTrap = this.traps.get_(trapLocation);
    let localPlayer = this.client.getLocalPlayer();
    switch (gameObject.getId()) {
      case ObjectID.HUNTING_DEADFALL_TRAP:
      case ObjectID.HUNTING_MONKEYTRAP_SET:
      case ObjectID.CRAB_TRAP_CROWN_JEWEL_1:
      case ObjectID.CRAB_TRAP_CROWN_JEWEL_2:
      case ObjectID.CRAB_TRAP_CROWN_JEWEL_3:
      case ObjectID.CRAB_TRAP_CROWN_JEWEL_4:
      case ObjectID.CRAB_TRAP_CROWN_JEWEL_5:
      case ObjectID.CRAB_TRAP_PANDEMONIUM_1:
      case ObjectID.CRAB_TRAP_PANDEMONIUM_2:
      case ObjectID.CRAB_TRAP_PANDEMONIUM_3:
      case ObjectID.CRAB_TRAP_PANDEMONIUM_4:
      case ObjectID.CRAB_TRAP_PANDEMONIUM_5:
      case ObjectID.CRAB_TRAP_GREAT_CONCH_NORTH_1:
      case ObjectID.CRAB_TRAP_GREAT_CONCH_NORTH_2:
      case ObjectID.CRAB_TRAP_GREAT_CONCH_NORTH_3:
      case ObjectID.CRAB_TRAP_GREAT_CONCH_NORTH_4:
      case ObjectID.CRAB_TRAP_GREAT_CONCH_NORTH_5:
      case ObjectID.CRAB_TRAP_GREAT_CONCH_EAST_1:
      case ObjectID.CRAB_TRAP_GREAT_CONCH_EAST_2:
      case ObjectID.CRAB_TRAP_GREAT_CONCH_EAST_3:
      case ObjectID.CRAB_TRAP_GREAT_CONCH_EAST_4:
      case ObjectID.CRAB_TRAP_GREAT_CONCH_EAST_5:
      case ObjectID.HUNTING_IMPTRAP_EMPTY:
      case ObjectID.HUNTING_BOXTRAP_EMPTY:
      case ObjectID.HUNTING_OJIBWAY_TRAP:
      case ObjectID.HUNTING_SAPLING_NET_SET_SWAMP:
      case ObjectID.HUNTING_SAPLING_NET_SET_ORANGE:
      case ObjectID.HUNTING_SAPLING_NET_SET_RED:
      case ObjectID.HUNTING_SAPLING_NET_SET_BLACK:
      case ObjectID.HUNTING_SAPLING_NET_SET_MOUNTAIN:
      case ObjectID.HUNTING_IMPTRAP_FULL:
      case ObjectID.HUNTING_BOXTRAP_FULL_CHINCHOMPA_BLACK:
      case ObjectID.HUNTING_BOXTRAP_FULL_CHINCHOMPA:
      case ObjectID.HUNTING_BOXTRAP_FULL_CHINCHOMPA_BIG:
      case ObjectID.HUNTING_BOXTRAP_FULL_FERRET:
      case ObjectID.HUNTING_BOXTRAP_FULL_JERBOA:
      case ObjectID.HUNTING_BOXTRAP_FULL_LETVEK:
      case ObjectID.HUNTING_DEADFALL_FULL_SPIKE:
      case ObjectID.HUNTING_DEADFALL_FULL_SABRE:
      case ObjectID.HUNTING_DEADFALL_FULL_BARBED:
      case ObjectID.HUNTING_DEADFALL_FULL_CLAW:
      case ObjectID.HUNTING_DEADFALL_FULL_FENNEC:
      case ObjectID.HUNTING_OJIBWAY_TRAP_FULL_JUNGLE:
      case ObjectID.HUNTING_OJIBWAY_TRAP_FULL_POLAR:
      case ObjectID.HUNTING_OJIBWAY_TRAP_FULL_DESERT:
      case ObjectID.HUNTING_OJIBWAY_TRAP_FULL_WOODLAND:
      case ObjectID.HUNTING_OJIBWAY_TRAP_FULL_COLOURED:
      case ObjectID.HUNTING_OJIBWAY_TRAP_FULL_HONEY_BUZZARD:
      case ObjectID.HUNTING_OJIBWAY_TRAP_FULL_BLACK_HONEY_BUZZARD:
      case ObjectID.HUNTING_SAPLING_FULL_GREEN:
      case ObjectID.HUNTING_SAPLING_FULL_RED:
      case ObjectID.HUNTING_SAPLING_FULL_ORANGE:
      case ObjectID.HUNTING_SAPLING_FULL_BLACK:
      case ObjectID.HUNTING_SAPLING_FULL_MOUNTAIN:
      case ObjectID.HUNTING_MONKEYTRAP_FULL_0:
      case ObjectID.HUNTING_MONKEYTRAP_FULL_1:
      case ObjectID.HUNTING_IMPTRAP_FAILED:
      case ObjectID.HUNTING_BOXTRAP_FAILED:
      case ObjectID.HUNTING_OJIBWAY_TRAP_BROKEN:
      case ObjectID.HUNTING_DEADFALL_BOULDER:
      case ObjectID.HUNTING_SAPLING_FAILED_MOUNTAIN:
      case ObjectID.HUNTING_SAPLING_NET_RESET_SWAMP:
      case ObjectID.HUNTING_SAPLING_NET_RESET_ORANGE:
      case ObjectID.HUNTING_SAPLING_NET_RESET_RED:
      case ObjectID.HUNTING_SAPLING_NET_RESET_BLACK:
      case ObjectID.HUNTING_SAPLING_NET_RESET_MOUNTAIN:
      case ObjectID.HUNTING_SAPLING_UP_RESET_SWAMP:
      case ObjectID.HUNTING_SAPLING_UP_RESET_ORANGE:
      case ObjectID.HUNTING_SAPLING_UP_RESET_RED:
      case ObjectID.HUNTING_SAPLING_UP_RESET_BLACK:
      case ObjectID.HUNTING_SAPLING_UP_RESET_MOUNTAIN:
      case ObjectID.HUNTING_IMPTRAP_TRAPPING:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_CHINCHOMPA_BLACK_N:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_CHINCHOMPA_BLACK_E:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_CHINCHOMPA_BLACK_S:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_CHINCHOMPA_BLACK_W:
      case ObjectID.HUNTING_BOXTRAP_FAILING:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_CHINCHOMPA_BIG_N:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_CHINCHOMPA_BIG_E:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_CHINCHOMPA_BIG_S:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_CHINCHOMPA_BIG_W:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_CHINCHOMPA_N:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_CHINCHOMPA_E:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_CHINCHOMPA_S:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_FERRET_N:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_FERRET_S:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_FERRET_W:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_JERBOA_N:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_JERBOA_E:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_JERBOA_S:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_JERBOA_W:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_LETVEK_N:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_LETVEK_E:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_LETVEK_S:
      case ObjectID.HUNTING_BOXTRAP_TRAPPING_LETVEK_W:
      case ObjectID.HUNTING_OJIBWAY_TRAP_FAILING:
      case ObjectID.HUNTING_OJIBWAY_TRAP_TRAPPING_COLOURED:
      case ObjectID.HUNTING_OJIBWAY_TRAP_TRAPPING_JUNGLE:
      case ObjectID.HUNTING_OJIBWAY_TRAP_TRAPPING_POLAR:
      case ObjectID.HUNTING_OJIBWAY_TRAP_TRAPPING_DESERT:
      case ObjectID.HUNTING_OJIBWAY_TRAP_TRAPPING_WOODLAND:
      case ObjectID.HUNTING_OJIBWAY_TRAP_TRAPPING_HONEY_BUZZARD:
      case ObjectID.HUNTING_OJIBWAY_TRAP_TRAPPING_BLACK_HONEY_BUZZARD:
      case ObjectID.HUNTING_DEADFALL_TRAPPING_SPIKE:
      case ObjectID.HUNTING_DEADFALL_TRAPPING_SABRE:
      case ObjectID.HUNTING_DEADFALL_TRAPPING_SABRE_M:
      case ObjectID.HUNTING_DEADFALL_TRAPPING_BARBED:
      case ObjectID.HUNTING_DEADFALL_TRAPPING_BARBED_M:
      case ObjectID.HUNTING_DEADFALL_TRAPPING_CLAW:
      case ObjectID.HUNTING_DEADFALL_TRAPPING_FENNEC:
      case ObjectID.HUNTING_DEADFALL_TRAPPING_FENNEC_M:
      case ObjectID.HUNTING_SAPLING_CATCHING_GREEN:
      case ObjectID.HUNTING_SAPLING_FAILING_SWAMP:
      case ObjectID.HUNTING_SAPLING_CATCHING_ORANGE:
      case ObjectID.HUNTING_SAPLING_FAILING_ORANGE:
      case ObjectID.HUNTING_SAPLING_CATCHING_RED:
      case ObjectID.HUNTING_SAPLING_FAILING_RED:
      case ObjectID.HUNTING_SAPLING_CATCHING_BLACK:
      case ObjectID.HUNTING_SAPLING_FAILING_BLACK:
      case ObjectID.HUNTING_SAPLING_CATCHING_MOUNTAIN:
      case ObjectID.HUNTING_SAPLING_FAILING_MOUNTAIN:
      case ObjectID.HUNTING_MONKEYTRAP_TRAPPING_0:
      case ObjectID.HUNTING_MONKEYTRAP_TRAPPING_1:
    }
  }

  onVarbitChanged(event) {
    let varbitId = event.getVarbitId();
    if (HunterPlugin.CRAB_TRAP_VARBITS.containsKey(varbitId))
    {
      this.traps.values().stream().filter((trap) => (trap.getVarbitId() == varbitId)).findFirst().ifPresent(__mref(this, "updateCrabTrapState"));
    }
  }

  onGameTick(event) {
    let it = this.traps.entrySet().iterator();
    let tiles = this.client.getScene().getTiles();
    let expire = Instant.now().minus(HunterTrap.TRAP_TIME.multipliedBy(2));
    while (it.hasNext())
    {
      let entry = it.next();
      let trap = entry.getValue();
      let world = entry.getKey();
      let local = LocalPoint.fromWorld(this.client, world);
      if ((local == null))
      {
        if (trap.getPlacedOn().isBefore(expire))
        {
          HunterPlugin.log.debug("Trap removed from personal trap collection due to timeout, {} left", this.traps.size());
          it.remove();
          continue;
        }
        continue;
      }
      let tile = tiles[world.getPlane()][local.getSceneX()][local.getSceneY()];
      let objects = tile.getGameObjects();
      let containsBoulder = false;
      let containsAnything = false;
      let containsYoungTree = false;
      for (const object of objects)
      {
        if ((object != null))
        {
          (containsAnything = true);
          if (((object.getId() == ObjectID.HUNTING_DEADFALL_BOULDER) || (object.getId() == ObjectID.HUNTING_MONKEYTRAP_UNSET)))
          {
            (containsBoulder = true);
            break;
          }
          if (((((((object.getId() == ObjectID.HUNTING_SAPLING_UP_ORANGE) || (object.getId() == ObjectID.HUNTING_SAPLING_UP_RED)) || (object.getId() == ObjectID.HUNTING_SAPLING_UP_BLACK)) || (object.getId() == ObjectID.HUNTING_SAPLING_UP_SWAMP)) || (object.getId() == ObjectID.HUNTING_SAPLING_UP_MOUNTAIN)) || (object.getId() == ObjectID.HUNTING_SAPLING_SETTING_MOUNTAIN)))
          {
            (containsYoungTree = true);
          }
        }
      }
      if (((!containsAnything) || containsYoungTree))
      {
        it.remove();
        HunterPlugin.log.debug("Trap removed from personal trap collection, {} left", this.traps.size());
      }
      else
      if (containsBoulder)
      {
        it.remove();
        HunterPlugin.log.debug("Special trap removed from personal trap collection, {} left", this.traps.size());
        if ((((trap.getObjectId() == ObjectID.HUNTING_MONKEYTRAP_SET) && (!__eq(trap.getState(), HunterTrap.State.FULL))) && (!__eq(trap.getState(), HunterTrap.State.OPEN))))
        {
          this.notifier.notify(this.config.maniacalMonkeyNotify(), "The monkey escaped.");
        }
      }
    }
    let local = this.client.getLocalPlayer();
    if ((local != null))
    {
      (this.lastTickLocalPlayerLocation = local.getWorldLocation());
    }
  }

  onConfigChanged(event) {
    if (__eq(event.getGroup(), "hunterplugin"))
    {
      this.overlay.updateConfig();
    }
  }

  updateCrabTrapState(trap) {
    let stateValue = this.client.getVarbitValue(trap.getVarbitId());
    let state;
    if ((stateValue == 0))
    {
      (state = HunterTrap.State.NOT_PLACED);
    }
    else
    if ((stateValue == 1))
    {
      (state = HunterTrap.State.EMPTY);
    }
    else
    if ((stateValue == 2))
    {
      (state = HunterTrap.State.OPEN);
    }
    else
    {
      (state = HunterTrap.State.FULL);
    }
    trap.setState(state);
  }

}

