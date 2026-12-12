import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MiningAnimation } from './MiningAnimation.js';
import { MiningConfig } from './MiningConfig.js';
import { MiningRocksOverlay } from './MiningRocksOverlay.js';
import { MiningSession } from './MiningSession.js';
import { Rock } from './Rock.js';
import { RockRespawn } from './RockRespawn.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { GameObject } from '../../../api/GameObject.js';
import { GameState } from '../../../api/GameState.js';
import { HintArrowType } from '../../../api/HintArrowType.js';
import { Player } from '../../../api/Player.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { AnimationChanged } from '../../../api/events/AnimationChanged.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameObjectDespawned } from '../../../api/events/GameObjectDespawned.js';
import { GameObjectSpawned } from '../../../api/events/GameObjectSpawned.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { ScriptPreFired } from '../../../api/events/ScriptPreFired.js';
import { AnimationID } from '../../../api/gameval/AnimationID.js';
import { ObjectID } from '../../../api/gameval/ObjectID.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { RSTimeUnit } from '../../util/RSTimeUnit.js';
import { MiningOverlay } from './MiningOverlay.js';

export class MiningPlugin extends Plugin {
  static __f_MINING_PATTERN_done = false;
  static get MINING_PATTERN() {
    if (!MiningPlugin.__f_MINING_PATTERN_done) { MiningPlugin.__f_MINING_PATTERN_done = true; MiningPlugin.__f_MINING_PATTERN = Pattern.compile("You swing your pick at the (?:rock|star|deposit)(?:\\.|!)"); }
    return MiningPlugin.__f_MINING_PATTERN;
  }
  static set MINING_PATTERN(v) { MiningPlugin.__f_MINING_PATTERN = v; MiningPlugin.__f_MINING_PATTERN_done = true; }
  static __f_DAEYALT_ESSENCE_MINE_REGION_done = false;
  static get DAEYALT_ESSENCE_MINE_REGION() {
    if (!MiningPlugin.__f_DAEYALT_ESSENCE_MINE_REGION_done) { MiningPlugin.__f_DAEYALT_ESSENCE_MINE_REGION_done = true; MiningPlugin.__f_DAEYALT_ESSENCE_MINE_REGION = 14744; }
    return MiningPlugin.__f_DAEYALT_ESSENCE_MINE_REGION;
  }
  static set DAEYALT_ESSENCE_MINE_REGION(v) { MiningPlugin.__f_DAEYALT_ESSENCE_MINE_REGION = v; MiningPlugin.__f_DAEYALT_ESSENCE_MINE_REGION_done = true; }
  client;
  overlayManager;
  overlay;
  rocksOverlay;
  config;
  session;
  respawns = new ArrayList();
  isMining;
  lastAnimationChange;
  lastActionAnimationId = 0;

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
    overlay: { type: "MiningOverlay", anns: ["Inject"], ctor: () => MiningOverlay },
    rocksOverlay: { type: "MiningRocksOverlay", anns: ["Inject"], ctor: () => MiningRocksOverlay },
    config: { type: "MiningConfig", anns: ["Inject"] },
    session: { type: "MiningSession", anns: ["Getter","Nullable","Setter(AccessLevel.PACKAGE)"], ctor: () => MiningSession },
    respawns: { type: "List", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => List },
    isMining: { type: "boolean", anns: ["Getter"] },
    lastAnimationChange: { type: "Instant", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => Instant },
    lastActionAnimationId: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MiningPlugin.__clinitDone) return;
    MiningPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((MiningConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.overlayManager.add(this.rocksOverlay);
  }

  shutDown() {
    (this.session = null);
    (this.isMining = false);
    this.overlayManager.remove(this.overlay);
    this.overlayManager.remove(this.rocksOverlay);
    this.respawns.forEach((respawn) => this.clearHintArrowAt(respawn.getWorldPoint()));
    this.respawns.clear();
  }

  onGameStateChanged(event) {
    if ((event.getGameState() == GameState.HOPPING))
    {
      this.respawns.clear();
    }
  }

  onAnimationChanged(event) {
    let local = this.client.getLocalPlayer();
    if ((event.getActor() != local))
    {
      return;
    }
    (this.lastAnimationChange = Instant.now());
    let animId = local.getAnimation();
    if ((animId != (-1)))
    {
      (this.lastActionAnimationId = animId);
    }
    if ((animId == AnimationID.ARCEUUS_CHISEL_ESSENCE))
    {
      if ((this.session == null))
      {
        (this.session = new MiningSession());
      }
      this.session.setLastMined();
    }
    else
    {
      (this.isMining |= MiningAnimation.MINING_ANIMATIONS.contains(animId));
    }
  }

  onGameTick(gameTick) {
    this.clearExpiredRespawns();
    if (((this.session == null) || (this.session.getLastMined() == null)))
    {
      return;
    }
    if ((this.isMining && MiningAnimation.MINING_ANIMATIONS.contains(this.client.getLocalPlayer().getAnimation())))
    {
      this.session.setLastMined();
      return;
    }
    let statTimeout = Duration.ofMinutes(this.config.statTimeout());
    let sinceMined = Duration.between(this.session.getLastMined(), Instant.now());
    if ((__cmp(sinceMined, statTimeout) >= 0))
    {
      this.resetSession();
    }
  }

  clearExpiredRespawns() {
    this.respawns.removeIf((rockRespawn) => {
      let expired = rockRespawn.isExpired();
      if ((expired && (rockRespawn.getRock() == Rock.DAEYALT_ESSENCE)))
      {
        this.clearHintArrowAt(rockRespawn.getWorldPoint());
      }
      return expired;
});
  }

  resetSession() {
    (this.session = null);
    (this.isMining = false);
  }

  onGameObjectDespawned(event) {
    let object = event.getGameObject();
    if ((object.getId() == ObjectID.DAEYALT_STONE_TOP_ACTIVE))
    {
      let point = object.getWorldLocation();
      this.respawns.removeIf((rockRespawn) => __eq(rockRespawn.getWorldPoint(), point));
      this.clearHintArrowAt(point);
    }
  }

  clearHintArrowAt(worldPoint) {
    if (((this.client.getHintArrowType() == HintArrowType.COORDINATE) && __eq(this.client.getHintArrowPoint(), worldPoint)))
    {
      this.client.clearHintArrow();
    }
  }

  onGameObjectSpawned(event) {
    let object = event.getGameObject();
    if (((object.getId() == ObjectID.DAEYALT_STONE_TOP_ACTIVE) && (this.client.getLocalPlayer().getWorldLocation().getRegionID() == MiningPlugin.DAEYALT_ESSENCE_MINE_REGION)))
    {
      let rockRespawn = new RockRespawn(Rock.DAEYALT_ESSENCE, object.getWorldLocation(), Instant.now(), ((Duration.of_(MiningRocksOverlay.DAEYALT_MAX_RESPAWN_TIME, RSTimeUnit.GAME_TICKS).toMillis()) | 0), Rock.DAEYALT_ESSENCE.getZOffset());
      this.respawns.add(rockRespawn);
      this.client.setHintArrow(object.getWorldLocation());
    }
  }

  onChatMessage(event) {
    if (((event.getType() == ChatMessageType.SPAM) || (event.getType() == ChatMessageType.GAMEMESSAGE)))
    {
      if (MiningPlugin.MINING_PATTERN.matcher(event.getMessage()).matches())
      {
        if ((this.session == null))
        {
          (this.session = new MiningSession());
        }
        this.session.setLastMined();
      }
    }
  }

  onScriptPreFired(scriptPreFired) {
    if ((scriptPreFired.getScriptId() == ScriptID.ADD_OVERLAYTIMER_LOC))
    {
      let args = scriptPreFired.getScriptEvent().getArguments();
      let locCoord = ((args[1]) | 0);
      let locId = ((args[2]) | 0);
      let ticks = ((args[5]) | 0);
      switch (locId) {
        case ObjectID.MOTHERLODE_DEPLETED_SINGLE:
        case ObjectID.MOTHERLODE_DEPLETED_LEFT:
        case ObjectID.MOTHERLODE_DEPLETED_MIDDLE:
        case ObjectID.MOTHERLODE_DEPLETED_RIGHT:
        case ObjectID.DWARF_GOLD_DEPLETED:
        case ObjectID.VARLAMORE_MINING_ROCK_EMPTY:
        case ObjectID.VARLAMORE_MINING_ROCK_EMPTY02:
        case ObjectID.VARLAMORE_MINING_ROCK_EMPTY03:
        case ObjectID.VARLAMORE_MINING_ROCK_EMPTY04:
        case ObjectID.ROCKS1:
        case ObjectID.ROCKS2:
        case ObjectID.ROCKS3:
        case ObjectID.LEADROCK1_EMPTY:
        case ObjectID.NICKELROCK1_EMPTY:
        case ObjectID.MY2ARM_SALTROCK_EMPTY:
        case ObjectID.PRIF_MINE_ROCKS1_EMPTY:
        case ObjectID.FOSSIL_ASHPILE_EMPTY:
        case ObjectID.RUBIUMROCK1_EMPTY:
        case ObjectID.AMETHYSTROCK_EMPTY:
        case ObjectID.CAMDOZAALROCK1_EMPTY:
        case ObjectID.CAMDOZAALROCK2_EMPTY:
      }
    }
  }

  addRockRespawn(rock, point, ticks) {
    let rockRespawn = new RockRespawn(rock, point, Instant.now(), (ticks * Constants.GAME_TICK_LENGTH), rock.getZOffset());
    this.respawns.add(rockRespawn);
    MiningPlugin.log.debug("Adding respawn for rock: {} coord: {} ticks: {}", rock, point, ticks);
  }

}

