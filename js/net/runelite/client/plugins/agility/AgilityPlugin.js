import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { AgilityArenaTimer } from './AgilityArenaTimer.js';
import { AgilityConfig } from './AgilityConfig.js';
import { AgilitySession } from './AgilitySession.js';
import { Courses } from './Courses.js';
import { Obstacle } from './Obstacle.js';
import { Obstacles } from './Obstacles.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { Experience } from '../../../api/Experience.js';
import { NPC } from '../../../api/NPC.js';
import { Player } from '../../../api/Player.js';
import { AGILITY } from '../../../api/Skill.js';
import { Tile } from '../../../api/Tile.js';
import { TileItem } from '../../../api/TileItem.js';
import { TileObject } from '../../../api/TileObject.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { DecorativeObjectDespawned } from '../../../api/events/DecorativeObjectDespawned.js';
import { DecorativeObjectSpawned } from '../../../api/events/DecorativeObjectSpawned.js';
import { GameObjectDespawned } from '../../../api/events/GameObjectDespawned.js';
import { GameObjectSpawned } from '../../../api/events/GameObjectSpawned.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { GroundObjectDespawned } from '../../../api/events/GroundObjectDespawned.js';
import { GroundObjectSpawned } from '../../../api/events/GroundObjectSpawned.js';
import { ItemDespawned } from '../../../api/events/ItemDespawned.js';
import { ItemSpawned } from '../../../api/events/ItemSpawned.js';
import { NpcDespawned } from '../../../api/events/NpcDespawned.js';
import { NpcSpawned } from '../../../api/events/NpcSpawned.js';
import { StatChanged } from '../../../api/events/StatChanged.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { WallObjectDespawned } from '../../../api/events/WallObjectDespawned.js';
import { WallObjectSpawned } from '../../../api/events/WallObjectSpawned.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { NpcID } from '../../../api/gameval/NpcID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Notifier } from '../../Notifier.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { AgilityShortcut } from '../../game/AgilityShortcut.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Plugin } from '../Plugin.js';
import { XpTrackerService } from '../xptracker/XpTrackerService.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { AgilityOverlay } from './AgilityOverlay.js';
import { LapCounterOverlay } from './LapCounterOverlay.js';

export class AgilityPlugin extends Plugin {
  static __f_AGILITY_ARENA_REGION_ID_done = false;
  static get AGILITY_ARENA_REGION_ID() {
    if (!AgilityPlugin.__f_AGILITY_ARENA_REGION_ID_done) { AgilityPlugin.__f_AGILITY_ARENA_REGION_ID_done = true; AgilityPlugin.__f_AGILITY_ARENA_REGION_ID = 11157; }
    return AgilityPlugin.__f_AGILITY_ARENA_REGION_ID;
  }
  static set AGILITY_ARENA_REGION_ID(v) { AgilityPlugin.__f_AGILITY_ARENA_REGION_ID = v; AgilityPlugin.__f_AGILITY_ARENA_REGION_ID_done = true; }
  static __f_SEPULCHRE_NPCS_done = false;
  static get SEPULCHRE_NPCS() {
    if (!AgilityPlugin.__f_SEPULCHRE_NPCS_done) { AgilityPlugin.__f_SEPULCHRE_NPCS_done = true; AgilityPlugin.__f_SEPULCHRE_NPCS = ImmutableSet.of_(NpcID.HALLOWED_PROJECTILE_NPC, NpcID.HALLOWED_PROJECTILE_NPC_T2, NpcID.HALLOWED_PROJECTILE_NPC_T3, NpcID.HALLOWED_SWORD_NPC, NpcID.HALLOWED_SWORD_NPC_T2, NpcID.HALLOWED_SWORD_NPC_T3); }
    return AgilityPlugin.__f_SEPULCHRE_NPCS;
  }
  static set SEPULCHRE_NPCS(v) { AgilityPlugin.__f_SEPULCHRE_NPCS = v; AgilityPlugin.__f_SEPULCHRE_NPCS_done = true; }
  obstacles = new HashMap();
  marksOfGrace = new ArrayList();
  npcs = new HashSet();
  overlayManager;
  agilityOverlay;
  lapCounterOverlay;
  notifier;
  client;
  infoBoxManager;
  config;
  itemManager;
  xpTrackerService;
  session;
  lastAgilityXp = 0;
  lastArenaTicketPosition;
  agilityLevel = 0;
  stickTile;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    obstacles: { type: "Map", anns: ["Getter"] },
    marksOfGrace: { type: "List", anns: ["Getter"], ctor: () => List },
    npcs: { type: "Set", anns: ["Getter"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    agilityOverlay: { type: "AgilityOverlay", anns: ["Inject"], ctor: () => AgilityOverlay },
    lapCounterOverlay: { type: "LapCounterOverlay", anns: ["Inject"], ctor: () => LapCounterOverlay },
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    client: { type: "Client", anns: ["Inject"] },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    config: { type: "AgilityConfig", anns: ["Inject"] },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    xpTrackerService: { type: "XpTrackerService", anns: ["Inject"] },
    session: { type: "AgilitySession", anns: ["Getter","Setter(AccessLevel.PACKAGE)"], ctor: () => AgilitySession },
    agilityLevel: { type: "int", anns: ["Getter"] },
    stickTile: { type: "Tile", anns: ["Getter(AccessLevel.PACKAGE)"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (AgilityPlugin.__clinitDone) return;
    AgilityPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((AgilityConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.agilityOverlay);
    this.overlayManager.add(this.lapCounterOverlay);
    (this.agilityLevel = this.client.getBoostedSkillLevel(AGILITY));
  }

  shutDown() {
    this.overlayManager.remove(this.agilityOverlay);
    this.overlayManager.remove(this.lapCounterOverlay);
    this.marksOfGrace.clear();
    this.obstacles.clear();
    (this.session = null);
    (this.agilityLevel = 0);
    (this.stickTile = null);
    this.npcs.clear();
  }

  onGameStateChanged(event) {
    switch (event.getGameState()) {
      case (typeof HOPPING === 'undefined' ? null : HOPPING):
      case (typeof LOGIN_SCREEN === 'undefined' ? null : LOGIN_SCREEN):
      case (typeof LOADING === 'undefined' ? null : LOADING):
      case (typeof LOGGED_IN === 'undefined' ? null : LOGGED_IN):
    }
  }

  onConfigChanged(event) {
    if ((!this.config.showAgilityArenaTimer()))
    {
      this.removeAgilityArenaTimer();
    }
  }

  onVarbitChanged(event) {
    if (((event.getVarbitId() == VarbitID.VARLAMORE_WYRM_AGILITY_ADVANCED_PROGRESS) && (event.getValue() == 6)))
    {
      this.trackSession(Courses.COLOSSAL_WYRM_ADVANCED);
    }
    else
    if (((event.getVarbitId() == VarbitID.VARLAMORE_WYRM_AGILITY_BASIC_PROGRESS) && (event.getValue() == 6)))
    {
      this.trackSession(Courses.COLOSSAL_WYRM_BASIC);
    }
  }

  onStatChanged(statChanged) {
    if ((statChanged.getSkill() != AGILITY))
    {
      return;
    }
    (this.agilityLevel = statChanged.getBoostedLevel());
    let previousLevel = Experience.getLevelForXp(this.lastAgilityXp);
    let agilityXp = statChanged.getXp();
    let skillGained = (agilityXp - this.lastAgilityXp);
    (this.lastAgilityXp = agilityXp);
    AgilityPlugin.log.debug("Gained {} xp at {}", skillGained, this.client.getLocalPlayer().getWorldLocation());
    let course = Courses.getCourse(this.client.getLocalPlayer().getWorldLocation().getRegionID());
    if (((course == null) || (!this.config.showLapCount())))
    {
      return;
    }
    else
    if (Arrays.stream(course.getCourseEndWorldPoints()).noneMatch((wp) => __eq(wp, this.client.getLocalPlayer().getWorldLocation())))
    {
      if (((this.session != null) && (previousLevel != statChanged.getLevel())))
      {
        this.session.recalculateLapsTillGoal(this.client, this.xpTrackerService);
      }
      return;
    }
    this.trackSession(course);
  }

  onItemSpawned(itemSpawned) {
    if (__isEmpty(this.obstacles))
    {
      return;
    }
    let item = itemSpawned.getItem();
    let tile = itemSpawned.getTile();
    if ((item.getId() == ItemID.GRACE))
    {
      this.marksOfGrace.add(tile);
    }
    if ((item.getId() == ItemID.WAA_STICK))
    {
      (this.stickTile = tile);
    }
  }

  onItemDespawned(itemDespawned) {
    let item = itemDespawned.getItem();
    let tile = itemDespawned.getTile();
    this.marksOfGrace.remove(tile);
    if (((item.getId() == ItemID.WAA_STICK) && (this.stickTile == tile)))
    {
      (this.stickTile = null);
    }
  }

  onGameTick(tick) {
    if (this.isInAgilityArena())
    {
      let newTicketPosition = this.client.getHintArrowPoint();
      if ((newTicketPosition == null))
      {
        return;
      }
      let oldTickPosition = this.lastArenaTicketPosition;
      (this.lastArenaTicketPosition = newTicketPosition);
      if (((oldTickPosition != null) && ((oldTickPosition.getX() != newTicketPosition.getX()) || (oldTickPosition.getY() != newTicketPosition.getY()))))
      {
        AgilityPlugin.log.debug("Ticked position moved from {} to {}", oldTickPosition, newTicketPosition);
        this.notifier.notify(this.config.notifyAgilityArena(), "Ticket location changed");
        if (this.config.showAgilityArenaTimer())
        {
          this.showNewAgilityArenaTimer();
        }
      }
    }
  }

  trackSession(course) {
    if (((this.session == null) || (this.session.getCourse() != course)))
    {
      (this.session = new AgilitySession(course));
      AgilityPlugin.log.debug("Started new agility session for course: {}", course);
    }
    this.session.incrementLapCount(this.client, this.xpTrackerService);
  }

  isInAgilityArena() {
    let local = this.client.getLocalPlayer();
    if ((local == null))
    {
      return false;
    }
    let location = local.getWorldLocation();
    return (location.getRegionID() == AgilityPlugin.AGILITY_ARENA_REGION_ID);
  }

  removeAgilityArenaTimer() {
    this.infoBoxManager.removeIf((infoBox) => (infoBox instanceof AgilityArenaTimer));
  }

  showNewAgilityArenaTimer() {
    this.removeAgilityArenaTimer();
    this.infoBoxManager.addInfoBox(new AgilityArenaTimer(this, this.itemManager.getImage(ItemID.AGILITYARENA_TICKET)));
  }

  onGameObjectSpawned(event) {
    this.onTileObject(event.getTile(), null, event.getGameObject());
  }

  onGameObjectDespawned(event) {
    this.onTileObject(event.getTile(), event.getGameObject(), null);
  }

  onGroundObjectSpawned(event) {
    this.onTileObject(event.getTile(), null, event.getGroundObject());
  }

  onGroundObjectDespawned(event) {
    this.onTileObject(event.getTile(), event.getGroundObject(), null);
  }

  onWallObjectSpawned(event) {
    this.onTileObject(event.getTile(), null, event.getWallObject());
  }

  onWallObjectDespawned(event) {
    this.onTileObject(event.getTile(), event.getWallObject(), null);
  }

  onDecorativeObjectSpawned(event) {
    this.onTileObject(event.getTile(), null, event.getDecorativeObject());
  }

  onDecorativeObjectDespawned(event) {
    this.onTileObject(event.getTile(), event.getDecorativeObject(), null);
  }

  onTileObject(tile, oldObject, newObject) {
    this.obstacles.remove(oldObject);
    if ((newObject == null))
    {
      return;
    }
    if (((((Obstacles.OBSTACLE_IDS.contains(newObject.getId()) || Obstacles.PORTAL_OBSTACLE_IDS.contains(newObject.getId())) || (Obstacles.TRAP_OBSTACLE_IDS.contains(newObject.getId()) && Obstacles.TRAP_OBSTACLE_REGIONS.contains(newObject.getWorldLocation().getRegionID()))) || Obstacles.SEPULCHRE_OBSTACLE_IDS.contains(newObject.getId())) || Obstacles.SEPULCHRE_SKILL_OBSTACLE_IDS.contains(newObject.getId())))
    {
      this.obstacles.put(newObject, new Obstacle(tile, null));
    }
    if (Obstacles.SHORTCUT_OBSTACLE_IDS.containsKey(newObject.getId()))
    {
      let closestShortcut = null;
      let distance = (-1);
      for (const shortcut of Obstacles.SHORTCUT_OBSTACLE_IDS.get_(newObject.getId()))
      {
        if ((!shortcut.matches(this.client, newObject)))
        {
          continue;
        }
        if ((shortcut.getWorldLocation() == null))
        {
          (closestShortcut = shortcut);
          break;
        }
        else
        {
          let newDistance = shortcut.getWorldLocation().distanceTo2D(newObject.getWorldLocation());
          if (((closestShortcut == null) || (newDistance < distance)))
          {
            (closestShortcut = shortcut);
            (distance = newDistance);
          }
        }
      }
      if ((closestShortcut != null))
      {
        this.obstacles.put(newObject, new Obstacle(tile, closestShortcut));
      }
    }
  }

  onNpcSpawned(npcSpawned) {
    let npc = npcSpawned.getNpc();
    if (AgilityPlugin.SEPULCHRE_NPCS.contains(npc.getId()))
    {
      this.npcs.add(npc);
    }
  }

  onNpcDespawned(npcDespawned) {
    let npc = npcDespawned.getNpc();
    this.npcs.remove(npc);
  }

}

