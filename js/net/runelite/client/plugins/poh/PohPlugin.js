import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { IncenseBurner } from './IncenseBurner.js';
import { PohConfig } from './PohConfig.js';
import { PohIcons } from './PohIcons.js';
import { Sets } from '../../../../../../tools/runtime/com/google/common/collect/Sets.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Comparator } from '../../../../../../tools/runtime/java/util/Comparator.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { Actor } from '../../../api/Actor.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { DecorativeObject } from '../../../api/DecorativeObject.js';
import { GameObject } from '../../../api/GameObject.js';
import { GameState } from '../../../api/GameState.js';
import { Player } from '../../../api/Player.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { AnimationChanged } from '../../../api/events/AnimationChanged.js';
import { DecorativeObjectDespawned } from '../../../api/events/DecorativeObjectDespawned.js';
import { DecorativeObjectSpawned } from '../../../api/events/DecorativeObjectSpawned.js';
import { GameObjectDespawned } from '../../../api/events/GameObjectDespawned.js';
import { GameObjectSpawned } from '../../../api/events/GameObjectSpawned.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { AnimationID } from '../../../api/gameval/AnimationID.js';
import { ObjectID } from '../../../api/gameval/ObjectID.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { HiscoreManager } from '../../hiscore/HiscoreManager.js';
import { HiscoreSkill } from '../../hiscore/HiscoreSkill.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { HiscoreEndpoint } from '../../hiscore/HiscoreEndpoint.js';
import { HiscoreResult } from '../../hiscore/HiscoreResult.js';
import { Skill } from '../../hiscore/Skill.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { BurnerOverlay } from './BurnerOverlay.js';
import { PohOverlay } from './PohOverlay.js';

export class PohPlugin extends Plugin {
  static __f_BURNER_UNLIT_done = false;
  static get BURNER_UNLIT() {
    if (!PohPlugin.__f_BURNER_UNLIT_done) { PohPlugin.__f_BURNER_UNLIT_done = true; PohPlugin.__f_BURNER_UNLIT = Sets.newHashSet(ObjectID.POH_TORCH_5, ObjectID.POH_TORCH_6, ObjectID.POH_TORCH_7, ObjectID.POH_TORCH_8); }
    return PohPlugin.__f_BURNER_UNLIT;
  }
  static set BURNER_UNLIT(v) { PohPlugin.__f_BURNER_UNLIT = v; PohPlugin.__f_BURNER_UNLIT_done = true; }
  static __f_BURNER_LIT_done = false;
  static get BURNER_LIT() {
    if (!PohPlugin.__f_BURNER_LIT_done) { PohPlugin.__f_BURNER_LIT_done = true; PohPlugin.__f_BURNER_LIT = Sets.newHashSet(ObjectID.POH_TORCH_5_LIT, ObjectID.POH_TORCH_6_LIT, ObjectID.POH_TORCH_7_LIT, ObjectID.POH_TORCH_8_LIT); }
    return PohPlugin.__f_BURNER_LIT;
  }
  static set BURNER_LIT(v) { PohPlugin.__f_BURNER_LIT = v; PohPlugin.__f_BURNER_LIT_done = true; }
  pohObjects = new HashMap();
  incenseBurners = new HashMap();
  overlayManager;
  overlay;
  client;
  executor;
  hiscoreManager;
  burnerOverlay;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    pohObjects: { type: "Map", anns: ["Getter(AccessLevel.PACKAGE)"] },
    incenseBurners: { type: "Map", anns: ["Getter(AccessLevel.PACKAGE)"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "PohOverlay", anns: ["Inject"], ctor: () => PohOverlay },
    client: { type: "Client", anns: ["Inject"] },
    executor: { type: "ScheduledExecutorService", anns: ["Inject"] },
    hiscoreManager: { type: "HiscoreManager", anns: ["Inject"], ctor: () => HiscoreManager },
    burnerOverlay: { type: "BurnerOverlay", anns: ["Inject"], ctor: () => BurnerOverlay },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PohPlugin.__clinitDone) return;
    PohPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((PohConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.overlayManager.add(this.burnerOverlay);
    this.overlay.updateConfig();
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.overlayManager.remove(this.burnerOverlay);
    this.pohObjects.clear();
    this.incenseBurners.clear();
  }

  onConfigChanged(event) {
    this.overlay.updateConfig();
  }

  onGameObjectSpawned(event) {
    let gameObject = event.getGameObject();
    if (((!PohPlugin.BURNER_LIT.contains(gameObject.getId())) && (!PohPlugin.BURNER_UNLIT.contains(gameObject.getId()))))
    {
      if ((PohIcons.getIcon(gameObject.getId()) != null))
      {
        this.pohObjects.put(gameObject, event.getTile());
      }
      return;
    }
    let incenseBurner = this.incenseBurners.computeIfAbsent(event.getTile(), (k) => new IncenseBurner());
    incenseBurner.setStart(Instant.now());
    incenseBurner.setLit(PohPlugin.BURNER_LIT.contains(gameObject.getId()));
    incenseBurner.setEnd(null);
  }

  onGameObjectDespawned(event) {
    let gameObject = event.getGameObject();
    this.pohObjects.remove(gameObject);
  }

  onDecorativeObjectSpawned(event) {
    let decorativeObject = event.getDecorativeObject();
    if ((PohIcons.getIcon(decorativeObject.getId()) != null))
    {
      this.pohObjects.put(decorativeObject, event.getTile());
    }
  }

  onDecorativeObjectDespawned(event) {
    let decorativeObject = event.getDecorativeObject();
    this.pohObjects.remove(decorativeObject);
  }

  onGameStateChanged(event) {
    if ((event.getGameState() == GameState.LOADING))
    {
      this.pohObjects.clear();
      this.incenseBurners.clear();
    }
  }

  onAnimationChanged(event) {
    let actor = event.getActor();
    let actorName = actor.getName();
    if (((!(actor instanceof Player)) || (actor.getAnimation() != AnimationID.HUMAN_LIGHT_TORCH)))
    {
      return;
    }
    let loc = actor.getLocalLocation();
    this.incenseBurners.keySet().stream().min(Comparator.comparingInt((a) => loc.distanceTo(a.getLocalLocation()))).ifPresent((tile) => {
      let incenseBurner = this.incenseBurners.get_(tile);
      incenseBurner.reset();
      if ((actor == this.client.getLocalPlayer()))
      {
        let level = this.client.getRealSkillLevel(net.runelite.api.Skill.FIREMAKING);
        PohPlugin.updateBurner(incenseBurner, level);
      }
      else
      if ((actorName != null))
      {
        this.lookupPlayer(actorName, incenseBurner);
      }
});
  }

  lookupPlayer(playerName, incenseBurner) {
    this.executor.execute(() => {
      try {
        let playerStats = this.hiscoreManager.lookup(playerName, HiscoreEndpoint.NORMAL);
        if ((playerStats == null))
        {
          return;
        }
        let fm = playerStats.getSkill(HiscoreSkill.FIREMAKING);
        let level = fm.getLevel();
        PohPlugin.updateBurner(incenseBurner, Math.max(level, 1));
      }
      catch (e)
      {
        PohPlugin.log.warn(("Error fetching Hiscore data " + e.getMessage()));
      }
});
  }

  static updateBurner(incenseBurner, fmLevel) {
    PohPlugin.__clinit();
    let tickLengthSeconds = (Constants.GAME_TICK_LENGTH / 1000);
    incenseBurner.setCountdownTimer(((200 + fmLevel) * tickLengthSeconds));
    incenseBurner.setRandomTimer(((fmLevel - 1) * tickLengthSeconds));
    PohPlugin.log.debug("Set burner timer for firemaking level {}", fmLevel);
  }

}

