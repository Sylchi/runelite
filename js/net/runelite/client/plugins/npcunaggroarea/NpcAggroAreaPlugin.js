import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { AggressionTimer } from './AggressionTimer.js';
import { NpcAggroAreaConfig } from './NpcAggroAreaConfig.js';
import { UncalibratedInfobox } from './UncalibratedInfobox.js';
import { Splitter } from '../../../../../../tools/runtime/com/google/common/base/Splitter.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { NPC } from '../../../api/NPC.js';
import { NPCComposition } from '../../../api/NPCComposition.js';
import { Perspective } from '../../../api/Perspective.js';
import { WorldView } from '../../../api/WorldView.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldArea } from '../../../api/coords/WorldArea.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { NpcSpawned } from '../../../api/events/NpcSpawned.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { Geometry } from '../../../api/geometry/Geometry.js';
import { Notifier } from '../../Notifier.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Plugin } from '../Plugin.js';
import { SlayerPluginService } from '../slayer/SlayerPluginService.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { WildcardMatcher } from '../../util/WildcardMatcher.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { NpcAggroAreaOverlay } from './NpcAggroAreaOverlay.js';

export class NpcAggroAreaPlugin extends Plugin {
  static __f_SAFE_AREA_RADIUS_done = false;
  static get SAFE_AREA_RADIUS() {
    if (!NpcAggroAreaPlugin.__f_SAFE_AREA_RADIUS_done) { NpcAggroAreaPlugin.__f_SAFE_AREA_RADIUS_done = true; NpcAggroAreaPlugin.__f_SAFE_AREA_RADIUS = 10; }
    return NpcAggroAreaPlugin.__f_SAFE_AREA_RADIUS;
  }
  static set SAFE_AREA_RADIUS(v) { NpcAggroAreaPlugin.__f_SAFE_AREA_RADIUS = v; NpcAggroAreaPlugin.__f_SAFE_AREA_RADIUS_done = true; }
  static __f_UNKNOWN_AREA_RADIUS_done = false;
  static get UNKNOWN_AREA_RADIUS() {
    if (!NpcAggroAreaPlugin.__f_UNKNOWN_AREA_RADIUS_done) { NpcAggroAreaPlugin.__f_UNKNOWN_AREA_RADIUS_done = true; NpcAggroAreaPlugin.__f_UNKNOWN_AREA_RADIUS = (NpcAggroAreaPlugin.SAFE_AREA_RADIUS * 2); }
    return NpcAggroAreaPlugin.__f_UNKNOWN_AREA_RADIUS;
  }
  static set UNKNOWN_AREA_RADIUS(v) { NpcAggroAreaPlugin.__f_UNKNOWN_AREA_RADIUS = v; NpcAggroAreaPlugin.__f_UNKNOWN_AREA_RADIUS_done = true; }
  static __f_AGGRESSIVE_TIME_DURATION_done = false;
  static get AGGRESSIVE_TIME_DURATION() {
    if (!NpcAggroAreaPlugin.__f_AGGRESSIVE_TIME_DURATION_done) { NpcAggroAreaPlugin.__f_AGGRESSIVE_TIME_DURATION_done = true; NpcAggroAreaPlugin.__f_AGGRESSIVE_TIME_DURATION = Duration.ofSeconds(600); }
    return NpcAggroAreaPlugin.__f_AGGRESSIVE_TIME_DURATION;
  }
  static set AGGRESSIVE_TIME_DURATION(v) { NpcAggroAreaPlugin.__f_AGGRESSIVE_TIME_DURATION = v; NpcAggroAreaPlugin.__f_AGGRESSIVE_TIME_DURATION_done = true; }
  static __f_NAME_SPLITTER_done = false;
  static get NAME_SPLITTER() {
    if (!NpcAggroAreaPlugin.__f_NAME_SPLITTER_done) { NpcAggroAreaPlugin.__f_NAME_SPLITTER_done = true; NpcAggroAreaPlugin.__f_NAME_SPLITTER = Splitter.on(44).omitEmptyStrings().trimResults(); }
    return NpcAggroAreaPlugin.__f_NAME_SPLITTER;
  }
  static set NAME_SPLITTER(v) { NpcAggroAreaPlugin.__f_NAME_SPLITTER = v; NpcAggroAreaPlugin.__f_NAME_SPLITTER_done = true; }
  static __f_WILDERNESS_ABOVE_GROUND_done = false;
  static get WILDERNESS_ABOVE_GROUND() {
    if (!NpcAggroAreaPlugin.__f_WILDERNESS_ABOVE_GROUND_done) { NpcAggroAreaPlugin.__f_WILDERNESS_ABOVE_GROUND_done = true; NpcAggroAreaPlugin.__f_WILDERNESS_ABOVE_GROUND = new WorldArea(2944, 3523, 448, 448, 0); }
    return NpcAggroAreaPlugin.__f_WILDERNESS_ABOVE_GROUND;
  }
  static set WILDERNESS_ABOVE_GROUND(v) { NpcAggroAreaPlugin.__f_WILDERNESS_ABOVE_GROUND = v; NpcAggroAreaPlugin.__f_WILDERNESS_ABOVE_GROUND_done = true; }
  static __f_WILDERNESS_UNDERGROUND_done = false;
  static get WILDERNESS_UNDERGROUND() {
    if (!NpcAggroAreaPlugin.__f_WILDERNESS_UNDERGROUND_done) { NpcAggroAreaPlugin.__f_WILDERNESS_UNDERGROUND_done = true; NpcAggroAreaPlugin.__f_WILDERNESS_UNDERGROUND = new WorldArea(2944, 9918, 320, 442, 0); }
    return NpcAggroAreaPlugin.__f_WILDERNESS_UNDERGROUND;
  }
  static set WILDERNESS_UNDERGROUND(v) { NpcAggroAreaPlugin.__f_WILDERNESS_UNDERGROUND = v; NpcAggroAreaPlugin.__f_WILDERNESS_UNDERGROUND_done = true; }
  client;
  clientThread;
  config;
  overlay;
  overlayManager;
  itemManager;
  infoBoxManager;
  configManager;
  notifier;
  slayerPluginService;
  safeCenters = new Array(2);
  linesToDisplay = new Array(Constants.MAX_Z);
  active;
  endTime;
  lastPlayerLocation;
  previousUnknownCenter;
  loggingIn;
  notifyOnce;
  npcNamePatterns;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    config: { type: "NpcAggroAreaConfig", anns: ["Inject"] },
    overlay: { type: "NpcAggroAreaOverlay", anns: ["Inject"], ctor: () => NpcAggroAreaOverlay },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    slayerPluginService: { type: "SlayerPluginService", anns: ["Inject"] },
    safeCenters: { type: "WorldPoint", anns: ["Getter"], ctor: () => WorldPoint },
    linesToDisplay: { type: "GeneralPath", anns: ["Getter"] },
    active: { type: "boolean", anns: ["Getter"] },
    endTime: { type: "Instant", anns: ["Getter"], ctor: () => Instant },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (NpcAggroAreaPlugin.__clinitDone) return;
    NpcAggroAreaPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((NpcAggroAreaConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    (this.npcNamePatterns = NpcAggroAreaPlugin.NAME_SPLITTER.splitToList(this.config.npcNamePatterns()));
    this.infoBoxManager.addInfoBox(new UncalibratedInfobox(this.itemManager.getImage(ItemID.ARCEUUS_CORPSE_DEMON_INITIAL), this));
    this.clientThread.invokeLater(__mref(this, "scanNpcs"));
  }

  shutDown() {
    this.removeTimer();
    this.overlayManager.remove(this.overlay);
    this.infoBoxManager.removeIf(__mref((UncalibratedInfobox).class, "isInstance"));
    Arrays.fill(this.safeCenters, null);
    (this.lastPlayerLocation = null);
    (this.endTime = null);
    (this.loggingIn = false);
    (this.npcNamePatterns = null);
    (this.active = false);
    Arrays.fill(this.linesToDisplay, null);
  }

  generateSafeArea() {
    let area = new Area();
    for (const wp of this.safeCenters)
    {
      if ((wp == null))
      {
        continue;
      }
      let poly = new Polygon();
      poly.addPoint((wp.getX() - NpcAggroAreaPlugin.SAFE_AREA_RADIUS), (wp.getY() - NpcAggroAreaPlugin.SAFE_AREA_RADIUS));
      poly.addPoint((wp.getX() - NpcAggroAreaPlugin.SAFE_AREA_RADIUS), ((wp.getY() + NpcAggroAreaPlugin.SAFE_AREA_RADIUS) + 1));
      poly.addPoint(((wp.getX() + NpcAggroAreaPlugin.SAFE_AREA_RADIUS) + 1), ((wp.getY() + NpcAggroAreaPlugin.SAFE_AREA_RADIUS) + 1));
      poly.addPoint(((wp.getX() + NpcAggroAreaPlugin.SAFE_AREA_RADIUS) + 1), (wp.getY() - NpcAggroAreaPlugin.SAFE_AREA_RADIUS));
      area.add(new Area(poly));
    }
    return area;
  }

  transformWorldToLocal(coords) {
    let lp = LocalPoint.fromWorld(this.client, ((coords[0]) | 0), ((coords[1]) | 0));
    (coords[0] = (lp.getX() - (Math.trunc(Perspective.LOCAL_TILE_SIZE / 2))));
    (coords[1] = (lp.getY() - (Math.trunc(Perspective.LOCAL_TILE_SIZE / 2))));
  }

  calculateLinesToDisplay() {
    if (((!this.active) || (!this.config.showAreaLines())))
    {
      Arrays.fill(this.linesToDisplay, null);
      return;
    }
    let sceneRect = new Rectangle((this.client.getBaseX() + 1), (this.client.getBaseY() + 1), (Constants.SCENE_SIZE - 2), (Constants.SCENE_SIZE - 2));
    for (let i = 0; (i < this.linesToDisplay.length); (i++))
    {
      let lines = new GeneralPath(this.generateSafeArea());
      (lines = Geometry.clipPath(lines, sceneRect));
      (lines = Geometry.splitIntoSegments(lines, 1));
      (lines = Geometry.transformPath(lines, __mref(this, "transformWorldToLocal")));
      (this.linesToDisplay[i] = lines);
    }
  }

  removeTimer() {
    this.infoBoxManager.removeIf((t) => (t instanceof AggressionTimer));
    (this.endTime = null);
    (this.notifyOnce = false);
  }

  createTimer(duration) {
    this.removeTimer();
    (this.endTime = Instant.now().plus(duration));
    (this.notifyOnce = true);
    if (duration.isNegative())
    {
      return;
    }
    let image = this.itemManager.getImage(ItemID.ARCEUUS_CORPSE_DEMON_INITIAL);
    this.infoBoxManager.addInfoBox(new AggressionTimer(duration, image, this));
  }

  resetTimer() {
    this.createTimer(NpcAggroAreaPlugin.AGGRESSIVE_TIME_DURATION);
  }

  static isInWilderness(location) {
    NpcAggroAreaPlugin.__clinit();
    return location.isInArea2D(NpcAggroAreaPlugin.WILDERNESS_ABOVE_GROUND, NpcAggroAreaPlugin.WILDERNESS_UNDERGROUND);
  }

  isNpcMatch(npc) {
    let composition = npc.getTransformedComposition();
    if ((composition == null))
    {
      return false;
    }
    if (Strings.isNullOrEmpty(composition.getName()))
    {
      return false;
    }
    let playerLvl = this.client.getLocalPlayer().getCombatLevel();
    let npcLvl = composition.getCombatLevel();
    let npcName = composition.getName().toLowerCase();
    if ((((npcLvl > 0) && (playerLvl > (npcLvl * 2))) && (!NpcAggroAreaPlugin.isInWilderness(npc.getWorldLocation()))))
    {
      return false;
    }
    if (this.config.showOnSlayerTask())
    {
      let targets = this.slayerPluginService.getTargets();
      if (targets.contains(npc))
      {
        return true;
      }
    }
    for (const pattern of this.npcNamePatterns)
    {
      if (WildcardMatcher.matches(pattern, npcName))
      {
        return true;
      }
    }
    return false;
  }

  scanNpcs() {
    let wv = this.client.getTopLevelWorldView();
    if ((wv == null))
    {
      return;
    }
    (this.active = this.config.alwaysActive());
    if ((!this.active))
    {
      for (const npc of wv.npcs())
      {
        if ((npc == null))
        {
          continue;
        }
        if (this.isNpcMatch(npc))
        {
          (this.active = true);
          break;
        }
      }
    }
    this.calculateLinesToDisplay();
  }

  onNpcSpawned(event) {
    if (this.active)
    {
      return;
    }
    if (this.isNpcMatch(event.getNpc()))
    {
      (this.active = true);
      this.calculateLinesToDisplay();
    }
  }

  onGameTick(event) {
    let newLocation = this.client.getLocalPlayer().getWorldLocation();
    if (((this.active && this.notifyOnce) && Instant.now().isAfter(this.endTime)))
    {
      this.notifier.notify(this.config.notifyExpire(), "NPC aggression has expired!");
      (this.notifyOnce = false);
    }
    if ((this.lastPlayerLocation != null))
    {
      if (((this.safeCenters[1] == null) && (newLocation.distanceTo2D(this.lastPlayerLocation) > (NpcAggroAreaPlugin.SAFE_AREA_RADIUS * 4))))
      {
        (this.safeCenters[0] = null);
        (this.safeCenters[1] = newLocation);
        this.resetTimer();
        this.calculateLinesToDisplay();
        (this.previousUnknownCenter = this.lastPlayerLocation);
      }
    }
    if ((((this.safeCenters[0] == null) && (this.previousUnknownCenter != null)) && (this.previousUnknownCenter.distanceTo2D(newLocation) <= NpcAggroAreaPlugin.UNKNOWN_AREA_RADIUS)))
    {
      (this.safeCenters[1] = null);
      this.removeTimer();
      this.calculateLinesToDisplay();
    }
    if ((this.safeCenters[1] != null))
    {
      if (Arrays.stream(this.safeCenters).noneMatch((x) => ((x != null) && (x.distanceTo2D(newLocation) <= NpcAggroAreaPlugin.SAFE_AREA_RADIUS))))
      {
        (this.safeCenters[0] = this.safeCenters[1]);
        (this.safeCenters[1] = newLocation);
        this.resetTimer();
        this.calculateLinesToDisplay();
        (this.previousUnknownCenter = null);
      }
    }
    (this.lastPlayerLocation = newLocation);
  }

  onConfigChanged(event) {
    let key = event.getKey();
    switch (key) {
      case "npcUnaggroAlwaysActive":
      case "showOnSlayerTask":
      case "npcUnaggroCollisionDetection":
      case "npcUnaggroShowAreaLines":
      case "npcUnaggroNames":
    }
  }

  shouldDisplayTimer() {
    return (this.active && this.config.showTimer());
  }

  loadConfig() {
    (this.safeCenters[0] = this.configManager.getRSProfileConfiguration(NpcAggroAreaConfig.CONFIG_GROUP, NpcAggroAreaConfig.CONFIG_CENTER1, (WorldPoint).class));
    (this.safeCenters[1] = this.configManager.getRSProfileConfiguration(NpcAggroAreaConfig.CONFIG_GROUP, NpcAggroAreaConfig.CONFIG_CENTER2, (WorldPoint).class));
    (this.lastPlayerLocation = this.configManager.getRSProfileConfiguration(NpcAggroAreaConfig.CONFIG_GROUP, NpcAggroAreaConfig.CONFIG_LOCATION, (WorldPoint).class));
    let timeLeft = this.configManager.getRSProfileConfiguration(NpcAggroAreaConfig.CONFIG_GROUP, NpcAggroAreaConfig.CONFIG_DURATION, (Duration).class);
    if ((timeLeft != null))
    {
      this.createTimer(timeLeft);
    }
  }

  resetConfig() {
    this.configManager.unsetRSProfileConfiguration(NpcAggroAreaConfig.CONFIG_GROUP, NpcAggroAreaConfig.CONFIG_CENTER1);
    this.configManager.unsetRSProfileConfiguration(NpcAggroAreaConfig.CONFIG_GROUP, NpcAggroAreaConfig.CONFIG_CENTER2);
    this.configManager.unsetRSProfileConfiguration(NpcAggroAreaConfig.CONFIG_GROUP, NpcAggroAreaConfig.CONFIG_LOCATION);
    this.configManager.unsetRSProfileConfiguration(NpcAggroAreaConfig.CONFIG_GROUP, NpcAggroAreaConfig.CONFIG_DURATION);
  }

  saveConfig() {
    if (((((this.safeCenters[0] == null) || (this.safeCenters[1] == null)) || (this.lastPlayerLocation == null)) || (this.endTime == null)))
    {
      this.resetConfig();
    }
    else
    {
      this.configManager.setRSProfileConfiguration(NpcAggroAreaConfig.CONFIG_GROUP, NpcAggroAreaConfig.CONFIG_CENTER1, this.safeCenters[0]);
      this.configManager.setRSProfileConfiguration(NpcAggroAreaConfig.CONFIG_GROUP, NpcAggroAreaConfig.CONFIG_CENTER2, this.safeCenters[1]);
      this.configManager.setRSProfileConfiguration(NpcAggroAreaConfig.CONFIG_GROUP, NpcAggroAreaConfig.CONFIG_LOCATION, this.lastPlayerLocation);
      this.configManager.setRSProfileConfiguration(NpcAggroAreaConfig.CONFIG_GROUP, NpcAggroAreaConfig.CONFIG_DURATION, Duration.between(Instant.now(), this.endTime));
    }
  }

  onLogin() {
    this.loadConfig();
    this.resetConfig();
    let newLocation = this.client.getLocalPlayer().getWorldLocation();
    (newLocation != null);
    if (((this.lastPlayerLocation == null) || (newLocation.distanceTo(this.lastPlayerLocation) != 0)))
    {
      (this.safeCenters[0] = null);
      (this.safeCenters[1] = null);
      (this.lastPlayerLocation = newLocation);
    }
  }

  onGameStateChanged(event) {
    switch (event.getGameState()) {
      case (typeof LOGGED_IN === 'undefined' ? null : LOGGED_IN):
      case (typeof LOGGING_IN === 'undefined' ? null : LOGGING_IN):
      case (typeof LOGIN_SCREEN === 'undefined' ? null : LOGIN_SCREEN):
    }
  }

}

