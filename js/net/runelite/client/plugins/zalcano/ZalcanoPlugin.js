import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Actor } from '../../../api/Actor.js';
import { Client } from '../../../api/Client.js';
import { GameObject } from '../../../api/GameObject.js';
import { GameState } from '../../../api/GameState.js';
import { GraphicsObject } from '../../../api/GraphicsObject.js';
import { Hitsplat } from '../../../api/Hitsplat.js';
import { DAMAGE_MAX_ME } from '../../../api/HitsplatID.js';
import { DAMAGE_MAX_ME_ORANGE } from '../../../api/HitsplatID.js';
import { DAMAGE_ME } from '../../../api/HitsplatID.js';
import { DAMAGE_ME_ORANGE } from '../../../api/HitsplatID.js';
import { NPC } from '../../../api/NPC.js';
import { Projectile } from '../../../api/Projectile.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { GameObjectSpawned } from '../../../api/events/GameObjectSpawned.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GraphicsObjectCreated } from '../../../api/events/GraphicsObjectCreated.js';
import { HitsplatApplied } from '../../../api/events/HitsplatApplied.js';
import { NpcChanged } from '../../../api/events/NpcChanged.js';
import { NpcDespawned } from '../../../api/events/NpcDespawned.js';
import { NpcSpawned } from '../../../api/events/NpcSpawned.js';
import { ProjectileMoved } from '../../../api/events/ProjectileMoved.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { NpcID } from '../../../api/gameval/NpcID.js';
import { ObjectID } from '../../../api/gameval/ObjectID.js';
import { SpotanimID } from '../../../api/gameval/SpotanimID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ZalcanoOverlay } from './ZalcanoOverlay.js';
import { ZalcanoPanel } from './ZalcanoPanel.js';

export class ZalcanoPlugin extends Plugin {
  static __f_ZALCANO_WEAKENED_done = false;
  static get ZALCANO_WEAKENED() {
    if (!ZalcanoPlugin.__f_ZALCANO_WEAKENED_done) { ZalcanoPlugin.__f_ZALCANO_WEAKENED_done = true; ZalcanoPlugin.__f_ZALCANO_WEAKENED = NpcID.ZALCANO_WEAK; }
    return ZalcanoPlugin.__f_ZALCANO_WEAKENED;
  }
  static set ZALCANO_WEAKENED(v) { ZalcanoPlugin.__f_ZALCANO_WEAKENED = v; ZalcanoPlugin.__f_ZALCANO_WEAKENED_done = true; }
  static __f_GOLEM_done = false;
  static get GOLEM() {
    if (!ZalcanoPlugin.__f_GOLEM_done) { ZalcanoPlugin.__f_GOLEM_done = true; ZalcanoPlugin.__f_GOLEM = NpcID.ZALCANO_GOLEM; }
    return ZalcanoPlugin.__f_GOLEM;
  }
  static set GOLEM(v) { ZalcanoPlugin.__f_GOLEM = v; ZalcanoPlugin.__f_GOLEM_done = true; }
  client;
  overlayManager;
  overlay;
  panel;
  clientThread;
  targetedGlowingRock;
  targetedGlowingRockEndCycle = 0;
  lastGlowingRock;
  rocks = new ArrayList();
  healthDamage = 0;
  shieldDamage = 0;
  inCavern;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "ZalcanoOverlay", anns: ["Inject"], ctor: () => ZalcanoOverlay },
    panel: { type: "ZalcanoPanel", anns: ["Inject"], ctor: () => ZalcanoPanel },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    targetedGlowingRock: { type: "LocalPoint", anns: ["Getter"], ctor: () => LocalPoint },
    targetedGlowingRockEndCycle: { type: "int", anns: ["Getter"] },
    rocks: { type: "List", anns: ["Getter"], ctor: () => List },
    healthDamage: { type: "int", anns: ["Getter"] },
    shieldDamage: { type: "int", anns: ["Getter"] },
    inCavern: { type: "boolean", anns: ["Getter"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ZalcanoPlugin.__clinitDone) return;
    ZalcanoPlugin.__clinitDone = true;
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.overlayManager.add(this.panel);
    this.rocks.clear();
    this.resetDamageCounter();
    this.clientThread.invokeLater(() => {
      if ((this.client.getGameState() == GameState.LOGGED_IN))
      {
        (this.inCavern = this.isHealthbarActive());
      }
});
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.overlayManager.remove(this.panel);
  }

  onGraphicsObjectCreated(graphicsObjectCreated) {
    let graphicsObject = graphicsObjectCreated.getGraphicsObject();
    if ((graphicsObject.getId() == SpotanimID.ZALCANO_ROCK_FALL))
    {
      this.rocks.add(graphicsObject);
    }
  }

  onGameStateChanged(event) {
    let gameState = event.getGameState();
    if ((gameState == GameState.LOADING))
    {
      this.rocks.clear();
    }
  }

  onVarbitChanged(event) {
    if ((event.getVarpId() == VarPlayerID.HPBAR_HUD_NPC))
    {
      let wasInCavern = this.inCavern;
      (this.inCavern = this.isHealthbarActive());
      if (((!this.inCavern) && wasInCavern))
      {
        this.resetDamageCounter();
      }
    }
  }

  onNpcSpawned(event) {
    let npc = event.getNpc();
    if ((npc.getId() == ZalcanoPlugin.GOLEM))
    {
      this.client.setHintArrow(npc);
    }
  }

  onNpcDespawned(event) {
    let npc = event.getNpc();
    if ((npc.getId() == ZalcanoPlugin.ZALCANO_WEAKENED))
    {
      this.client.clearHintArrow();
    }
    else
    if ((npc.getId() == ZalcanoPlugin.GOLEM))
    {
      if ((this.lastGlowingRock != null))
      {
        this.client.setHintArrow(this.lastGlowingRock);
      }
    }
  }

  resetDamageCounter() {
    (this.healthDamage = 0);
    (this.shieldDamage = 0);
  }

  onGameObjectSpawned(event) {
    let gameObject = event.getGameObject();
    if ((gameObject.getId() == ObjectID.ZALCANO_ROCK_ACTIVE))
    {
      let worldLocation = (this.lastGlowingRock = gameObject.getWorldLocation());
      this.client.setHintArrow(worldLocation);
    }
  }

  onNpcChanged(event) {
    let npc = event.getNpc();
    if ((npc.getId() == ZalcanoPlugin.ZALCANO_WEAKENED))
    {
      this.client.setHintArrow(npc);
    }
    else
    if ((npc.getId() == NpcID.ZALCANO))
    {
      if ((this.lastGlowingRock != null))
      {
        this.client.setHintArrow(this.lastGlowingRock);
      }
    }
  }

  onProjectileMoved(event) {
    let projectile = event.getProjectile();
    if ((projectile.getId() == SpotanimID.ZALCANO_FIRE_ATTACK))
    {
      (this.targetedGlowingRock = event.getPosition());
      (this.targetedGlowingRockEndCycle = projectile.getEndCycle());
    }
  }

  onHitsplatApplied(event) {
    let actor = event.getActor();
    if ((!(actor instanceof NPC)))
    {
      return;
    }
    let npcId = actor.getId();
    if ((!((npcId == ZalcanoPlugin.ZALCANO_WEAKENED) || (npcId == NpcID.ZALCANO))))
    {
      return;
    }
    let hitsplat = event.getHitsplat();
    let damage = hitsplat.getAmount();
    switch (hitsplat.getHitsplatType()) {
      case DAMAGE_ME:
      case DAMAGE_MAX_ME:
      case DAMAGE_ME_ORANGE:
      case DAMAGE_MAX_ME_ORANGE:
    }
  }

  isHealthbarActive() {
    let npcId = this.client.getVarpValue(VarPlayerID.HPBAR_HUD_NPC);
    return ((npcId == ZalcanoPlugin.ZALCANO_WEAKENED) || (npcId == NpcID.ZALCANO));
  }

}

