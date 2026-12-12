import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { HerbiboarConfig } from './HerbiboarConfig.js';
import { HerbiboarSearchSpot } from './HerbiboarSearchSpot.js';
import { HerbiboarStart } from './HerbiboarStart.js';
import { ImmutableList } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { TileObject } from '../../../api/TileObject.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { GameObjectDespawned } from '../../../api/events/GameObjectDespawned.js';
import { GameObjectSpawned } from '../../../api/events/GameObjectSpawned.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GroundObjectDespawned } from '../../../api/events/GroundObjectDespawned.js';
import { GroundObjectSpawned } from '../../../api/events/GroundObjectSpawned.js';
import { MenuOptionClicked } from '../../../api/events/MenuOptionClicked.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { ObjectID } from '../../../api/gameval/ObjectID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { Text } from '../../util/Text.js';
import { ArrayUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/ArrayUtils.js';
import { HerbiboarMinimapOverlay } from './HerbiboarMinimapOverlay.js';
import { HerbiboarOverlay } from './HerbiboarOverlay.js';
import { TrailToSpot } from './TrailToSpot.js';

export class HerbiboarPlugin extends Plugin {
  static __f_END_LOCATIONS_done = false;
  static get END_LOCATIONS() {
    if (!HerbiboarPlugin.__f_END_LOCATIONS_done) { HerbiboarPlugin.__f_END_LOCATIONS_done = true; HerbiboarPlugin.__f_END_LOCATIONS = ImmutableList.of_(new WorldPoint(3693, 3798, 0), new WorldPoint(3702, 3808, 0), new WorldPoint(3703, 3826, 0), new WorldPoint(3710, 3881, 0), new WorldPoint(3700, 3877, 0), new WorldPoint(3715, 3840, 0), new WorldPoint(3751, 3849, 0), new WorldPoint(3685, 3869, 0), new WorldPoint(3681, 3863, 0)); }
    return HerbiboarPlugin.__f_END_LOCATIONS;
  }
  static set END_LOCATIONS(v) { HerbiboarPlugin.__f_END_LOCATIONS = v; HerbiboarPlugin.__f_END_LOCATIONS_done = true; }
  static __f_START_OBJECT_IDS_done = false;
  static get START_OBJECT_IDS() {
    if (!HerbiboarPlugin.__f_START_OBJECT_IDS_done) { HerbiboarPlugin.__f_START_OBJECT_IDS_done = true; HerbiboarPlugin.__f_START_OBJECT_IDS = ImmutableSet.of_(ObjectID.HUNTING_TRAIL_SPAWN_FOSSIL1, ObjectID.HUNTING_TRAIL_SPAWN_FOSSIL2, ObjectID.HUNTING_TRAIL_SPAWN_FOSSIL3, ObjectID.HUNTING_TRAIL_SPAWN_FOSSIL4, ObjectID.HUNTING_TRAIL_SPAWN_FOSSIL5); }
    return HerbiboarPlugin.__f_START_OBJECT_IDS;
  }
  static set START_OBJECT_IDS(v) { HerbiboarPlugin.__f_START_OBJECT_IDS = v; HerbiboarPlugin.__f_START_OBJECT_IDS_done = true; }
  static __f_HERBIBOAR_REGIONS_done = false;
  static get HERBIBOAR_REGIONS() {
    if (!HerbiboarPlugin.__f_HERBIBOAR_REGIONS_done) { HerbiboarPlugin.__f_HERBIBOAR_REGIONS_done = true; HerbiboarPlugin.__f_HERBIBOAR_REGIONS = ImmutableList.of_(14652, 14651, 14908, 14907); }
    return HerbiboarPlugin.__f_HERBIBOAR_REGIONS;
  }
  static set HERBIBOAR_REGIONS(v) { HerbiboarPlugin.__f_HERBIBOAR_REGIONS = v; HerbiboarPlugin.__f_HERBIBOAR_REGIONS_done = true; }
  client;
  clientThread;
  overlayManager;
  overlay;
  minimapOverlay;
  starts = new HashMap();
  trails = new HashMap();
  trailObjects = new HashMap();
  tunnels = new HashMap();
  shownTrails = new HashSet();
  currentPath = Lists.newArrayList();
  inHerbiboarArea;
  nextTrail;
  currentGroup;
  finishId = 0;
  started;
  startPoint;
  startSpot;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  getClient() {
    return this.client;
  }

  setClient(v) {
    this.client = v;
  }

  getClientThread() {
    return this.clientThread;
  }

  setClientThread(v) {
    this.clientThread = v;
  }

  getOverlayManager() {
    return this.overlayManager;
  }

  setOverlayManager(v) {
    this.overlayManager = v;
  }

  getOverlay() {
    return this.overlay;
  }

  setOverlay(v) {
    this.overlay = v;
  }

  getMinimapOverlay() {
    return this.minimapOverlay;
  }

  setMinimapOverlay(v) {
    this.minimapOverlay = v;
  }

  getStarts() {
    return this.starts;
  }

  setStarts(v) {
    this.starts = v;
  }

  getTrails() {
    return this.trails;
  }

  setTrails(v) {
    this.trails = v;
  }

  getTrailObjects() {
    return this.trailObjects;
  }

  setTrailObjects(v) {
    this.trailObjects = v;
  }

  getTunnels() {
    return this.tunnels;
  }

  setTunnels(v) {
    this.tunnels = v;
  }

  getShownTrails() {
    return this.shownTrails;
  }

  setShownTrails(v) {
    this.shownTrails = v;
  }

  getCurrentPath() {
    return this.currentPath;
  }

  setCurrentPath(v) {
    this.currentPath = v;
  }

  isInHerbiboarArea() {
    return this.inHerbiboarArea;
  }

  setInHerbiboarArea(v) {
    this.inHerbiboarArea = v;
  }

  getNextTrail() {
    return this.nextTrail;
  }

  setNextTrail(v) {
    this.nextTrail = v;
  }

  getCurrentGroup() {
    return this.currentGroup;
  }

  setCurrentGroup(v) {
    this.currentGroup = v;
  }

  getFinishId() {
    return this.finishId;
  }

  setFinishId(v) {
    this.finishId = v;
  }

  isStarted() {
    return this.started;
  }

  setStarted(v) {
    this.started = v;
  }

  getStartPoint() {
    return this.startPoint;
  }

  setStartPoint(v) {
    this.startPoint = v;
  }

  getStartSpot() {
    return this.startSpot;
  }

  setStartSpot(v) {
    this.startSpot = v;
  }

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "HerbiboarOverlay", anns: ["Inject"], ctor: () => HerbiboarOverlay },
    minimapOverlay: { type: "HerbiboarMinimapOverlay", anns: ["Inject"], ctor: () => HerbiboarMinimapOverlay },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (HerbiboarPlugin.__clinitDone) return;
    HerbiboarPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((HerbiboarConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.overlayManager.add(this.minimapOverlay);
    if ((this.client.getGameState() == GameState.LOGGED_IN))
    {
      this.clientThread.invokeLater(() => {
        (this.inHerbiboarArea = this.checkArea());
        this.updateTrailData();
});
    }
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.overlayManager.remove(this.minimapOverlay);
    this.resetTrailData();
    this.clearCache();
    (this.inHerbiboarArea = false);
  }

  updateTrailData() {
    if ((!isInHerbiboarArea()))
    {
      return;
    }
    let pathActive = false;
    let wasStarted = this.started;
    for (const spot of HerbiboarSearchSpot.values())
    {
      for (const trail of spot.getTrails())
      {
        let value_ = this.client.getVarbitValue(trail.getVarbitId());
        if ((value_ == trail.getValue()))
        {
          (this.currentGroup = spot.getGroup());
          (this.nextTrail = trail);
          if ((!this.currentPath.contains(spot)))
          {
            this.currentPath.add(spot);
          }
        }
        else
        if ((value_ > 0))
        {
          this.shownTrails.addAll(trail.getFootprintIds());
          (pathActive = true);
        }
      }
    }
    (this.finishId = this.client.getVarbitValue(VarbitID.HUNTING_TRAIL_ENDS_FOSSIL));
    (this.started = ((this.client.getVarbitValue(VarbitID.HUNTING_TRAILS_USED_FOSSIL) > 0) || (this.currentGroup != null)));
    let finished = ((!pathActive) && this.started);
    if (((!wasStarted) && this.started))
    {
      (this.startSpot = HerbiboarStart.from(this.startPoint));
    }
    if (finished)
    {
      this.resetTrailData();
    }
  }

  onMenuOptionClicked(menuOpt) {
    if ((((!this.inHerbiboarArea) || this.started) || (MenuAction.GAME_OBJECT_FIRST_OPTION != menuOpt.getMenuAction())))
    {
      return;
    }
    switch (Text.removeTags(menuOpt.getMenuTarget())) {
      case "Rock":
      case "Mushroom":
      case "Driftwood":
    }
  }

  resetTrailData() {
    HerbiboarPlugin.log.debug("Reset trail data");
    this.shownTrails.clear();
    this.currentPath.clear();
    (this.nextTrail = null);
    (this.currentGroup = null);
    (this.finishId = 0);
    (this.started = false);
    (this.startPoint = null);
    (this.startSpot = null);
  }

  clearCache() {
    this.starts.clear();
    this.trails.clear();
    this.trailObjects.clear();
    this.tunnels.clear();
  }

  onGameStateChanged(event) {
    switch (event.getGameState()) {
      case (typeof HOPPING === 'undefined' ? null : HOPPING):
      case (typeof LOGGING_IN === 'undefined' ? null : LOGGING_IN):
      case (typeof LOADING === 'undefined' ? null : LOADING):
      default:
    }
  }

  onVarbitChanged(event) {
    this.updateTrailData();
  }

  onGameObjectSpawned(event) {
    this.onTileObject(null, event.getGameObject());
  }

  onGameObjectDespawned(event) {
    this.onTileObject(event.getGameObject(), null);
  }

  onGroundObjectSpawned(event) {
    this.onTileObject(null, event.getGroundObject());
  }

  onGroundObjectDespawned(event) {
    this.onTileObject(event.getGroundObject(), null);
  }

  onTileObject(oldObject, newObject) {
    if ((oldObject != null))
    {
      let oldLocation = oldObject.getWorldLocation();
      this.starts.remove(oldLocation);
      this.trails.remove(oldLocation);
      this.trailObjects.remove(oldLocation);
      this.tunnels.remove(oldLocation);
    }
    if ((newObject == null))
    {
      return;
    }
    if (HerbiboarPlugin.START_OBJECT_IDS.contains(newObject.getId()))
    {
      this.starts.put(newObject.getWorldLocation(), newObject);
      return;
    }
    if (HerbiboarSearchSpot.isTrail(newObject.getId()))
    {
      this.trails.put(newObject.getWorldLocation(), newObject);
      return;
    }
    if (HerbiboarSearchSpot.isSearchSpot(newObject.getWorldLocation()))
    {
      this.trailObjects.put(newObject.getWorldLocation(), newObject);
      return;
    }
    if (HerbiboarPlugin.END_LOCATIONS.contains(newObject.getWorldLocation()))
    {
      this.tunnels.put(newObject.getWorldLocation(), newObject);
    }
  }

  checkArea() {
    let mapRegions = this.client.getMapRegions();
    for (const region of HerbiboarPlugin.HERBIBOAR_REGIONS)
    {
      if (ArrayUtils.contains(mapRegions, region))
      {
        return true;
      }
    }
    return false;
  }

  getEndLocations() {
    return HerbiboarPlugin.END_LOCATIONS;
  }

}

