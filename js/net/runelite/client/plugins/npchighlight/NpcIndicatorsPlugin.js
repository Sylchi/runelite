import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MemorizedNpc } from './MemorizedNpc.js';
import { NpcIndicatorsConfig } from './NpcIndicatorsConfig.js';
import { MoreObjects } from '../../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { GraphicsObject } from '../../../api/GraphicsObject.js';
import { KeyCode } from '../../../api/KeyCode.js';
import { Menu } from '../../../api/Menu.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { NPC } from '../../../api/NPC.js';
import { NPCComposition } from '../../../api/NPCComposition.js';
import { Player } from '../../../api/Player.js';
import { WorldEntity } from '../../../api/WorldEntity.js';
import { WorldView } from '../../../api/WorldView.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { GraphicsObjectCreated } from '../../../api/events/GraphicsObjectCreated.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { NpcChanged } from '../../../api/events/NpcChanged.js';
import { NpcDespawned } from '../../../api/events/NpcDespawned.js';
import { NpcSpawned } from '../../../api/events/NpcSpawned.js';
import { SpotanimID } from '../../../api/gameval/SpotanimID.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { NpcUtil } from '../../game/NpcUtil.js';
import { HighlightedNpc } from '../../game/npcoverlay/HighlightedNpc.js';
import { NpcOverlayService } from '../../game/npcoverlay/NpcOverlayService.js';
import { Plugin } from '../Plugin.js';
import { ColorPickerManager } from '../../ui/components/colorpicker/ColorPickerManager.js';
import { RuneliteColorPicker } from '../../ui/components/colorpicker/RuneliteColorPicker.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { Text } from '../../util/Text.js';
import { WildcardMatcher } from '../../util/WildcardMatcher.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { IllegalArgumentException } from '../../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { NpcRespawnOverlay } from './NpcRespawnOverlay.js';

export class NpcIndicatorsPlugin extends Plugin {
  static __f_MAX_ACTOR_VIEW_RANGE_done = false;
  static get MAX_ACTOR_VIEW_RANGE() {
    if (!NpcIndicatorsPlugin.__f_MAX_ACTOR_VIEW_RANGE_done) { NpcIndicatorsPlugin.__f_MAX_ACTOR_VIEW_RANGE_done = true; NpcIndicatorsPlugin.__f_MAX_ACTOR_VIEW_RANGE = 15; }
    return NpcIndicatorsPlugin.__f_MAX_ACTOR_VIEW_RANGE;
  }
  static set MAX_ACTOR_VIEW_RANGE(v) { NpcIndicatorsPlugin.__f_MAX_ACTOR_VIEW_RANGE = v; NpcIndicatorsPlugin.__f_MAX_ACTOR_VIEW_RANGE_done = true; }
  static __f_MAX_RESPAWN_TIME_TICKS_done = false;
  static get MAX_RESPAWN_TIME_TICKS() {
    if (!NpcIndicatorsPlugin.__f_MAX_RESPAWN_TIME_TICKS_done) { NpcIndicatorsPlugin.__f_MAX_RESPAWN_TIME_TICKS_done = true; NpcIndicatorsPlugin.__f_MAX_RESPAWN_TIME_TICKS = 500; }
    return NpcIndicatorsPlugin.__f_MAX_RESPAWN_TIME_TICKS;
  }
  static set MAX_RESPAWN_TIME_TICKS(v) { NpcIndicatorsPlugin.__f_MAX_RESPAWN_TIME_TICKS = v; NpcIndicatorsPlugin.__f_MAX_RESPAWN_TIME_TICKS_done = true; }
  static __f_TAG_done = false;
  static get TAG() {
    if (!NpcIndicatorsPlugin.__f_TAG_done) { NpcIndicatorsPlugin.__f_TAG_done = true; NpcIndicatorsPlugin.__f_TAG = "Tag"; }
    return NpcIndicatorsPlugin.__f_TAG;
  }
  static set TAG(v) { NpcIndicatorsPlugin.__f_TAG = v; NpcIndicatorsPlugin.__f_TAG_done = true; }
  static __f_UNTAG_done = false;
  static get UNTAG() {
    if (!NpcIndicatorsPlugin.__f_UNTAG_done) { NpcIndicatorsPlugin.__f_UNTAG_done = true; NpcIndicatorsPlugin.__f_UNTAG = "Un-tag"; }
    return NpcIndicatorsPlugin.__f_UNTAG;
  }
  static set UNTAG(v) { NpcIndicatorsPlugin.__f_UNTAG = v; NpcIndicatorsPlugin.__f_UNTAG_done = true; }
  static __f_TAG_ALL_done = false;
  static get TAG_ALL() {
    if (!NpcIndicatorsPlugin.__f_TAG_ALL_done) { NpcIndicatorsPlugin.__f_TAG_ALL_done = true; NpcIndicatorsPlugin.__f_TAG_ALL = "Tag-All"; }
    return NpcIndicatorsPlugin.__f_TAG_ALL;
  }
  static set TAG_ALL(v) { NpcIndicatorsPlugin.__f_TAG_ALL = v; NpcIndicatorsPlugin.__f_TAG_ALL_done = true; }
  static __f_UNTAG_ALL_done = false;
  static get UNTAG_ALL() {
    if (!NpcIndicatorsPlugin.__f_UNTAG_ALL_done) { NpcIndicatorsPlugin.__f_UNTAG_ALL_done = true; NpcIndicatorsPlugin.__f_UNTAG_ALL = "Un-tag-All"; }
    return NpcIndicatorsPlugin.__f_UNTAG_ALL;
  }
  static set UNTAG_ALL(v) { NpcIndicatorsPlugin.__f_UNTAG_ALL = v; NpcIndicatorsPlugin.__f_UNTAG_ALL_done = true; }
  static __f_STYLE_HULL_done = false;
  static get STYLE_HULL() {
    if (!NpcIndicatorsPlugin.__f_STYLE_HULL_done) { NpcIndicatorsPlugin.__f_STYLE_HULL_done = true; NpcIndicatorsPlugin.__f_STYLE_HULL = "hull"; }
    return NpcIndicatorsPlugin.__f_STYLE_HULL;
  }
  static set STYLE_HULL(v) { NpcIndicatorsPlugin.__f_STYLE_HULL = v; NpcIndicatorsPlugin.__f_STYLE_HULL_done = true; }
  static __f_STYLE_TILE_done = false;
  static get STYLE_TILE() {
    if (!NpcIndicatorsPlugin.__f_STYLE_TILE_done) { NpcIndicatorsPlugin.__f_STYLE_TILE_done = true; NpcIndicatorsPlugin.__f_STYLE_TILE = "tile"; }
    return NpcIndicatorsPlugin.__f_STYLE_TILE;
  }
  static set STYLE_TILE(v) { NpcIndicatorsPlugin.__f_STYLE_TILE = v; NpcIndicatorsPlugin.__f_STYLE_TILE_done = true; }
  static __f_STYLE_TRUE_TILE_done = false;
  static get STYLE_TRUE_TILE() {
    if (!NpcIndicatorsPlugin.__f_STYLE_TRUE_TILE_done) { NpcIndicatorsPlugin.__f_STYLE_TRUE_TILE_done = true; NpcIndicatorsPlugin.__f_STYLE_TRUE_TILE = "truetile"; }
    return NpcIndicatorsPlugin.__f_STYLE_TRUE_TILE;
  }
  static set STYLE_TRUE_TILE(v) { NpcIndicatorsPlugin.__f_STYLE_TRUE_TILE = v; NpcIndicatorsPlugin.__f_STYLE_TRUE_TILE_done = true; }
  static __f_STYLE_SW_TILE_done = false;
  static get STYLE_SW_TILE() {
    if (!NpcIndicatorsPlugin.__f_STYLE_SW_TILE_done) { NpcIndicatorsPlugin.__f_STYLE_SW_TILE_done = true; NpcIndicatorsPlugin.__f_STYLE_SW_TILE = "swtile"; }
    return NpcIndicatorsPlugin.__f_STYLE_SW_TILE;
  }
  static set STYLE_SW_TILE(v) { NpcIndicatorsPlugin.__f_STYLE_SW_TILE = v; NpcIndicatorsPlugin.__f_STYLE_SW_TILE_done = true; }
  static __f_STYLE_SW_TRUE_TILE_done = false;
  static get STYLE_SW_TRUE_TILE() {
    if (!NpcIndicatorsPlugin.__f_STYLE_SW_TRUE_TILE_done) { NpcIndicatorsPlugin.__f_STYLE_SW_TRUE_TILE_done = true; NpcIndicatorsPlugin.__f_STYLE_SW_TRUE_TILE = "swtruetile"; }
    return NpcIndicatorsPlugin.__f_STYLE_SW_TRUE_TILE;
  }
  static set STYLE_SW_TRUE_TILE(v) { NpcIndicatorsPlugin.__f_STYLE_SW_TRUE_TILE = v; NpcIndicatorsPlugin.__f_STYLE_SW_TRUE_TILE_done = true; }
  static __f_STYLE_OUTLINE_done = false;
  static get STYLE_OUTLINE() {
    if (!NpcIndicatorsPlugin.__f_STYLE_OUTLINE_done) { NpcIndicatorsPlugin.__f_STYLE_OUTLINE_done = true; NpcIndicatorsPlugin.__f_STYLE_OUTLINE = "outline"; }
    return NpcIndicatorsPlugin.__f_STYLE_OUTLINE;
  }
  static set STYLE_OUTLINE(v) { NpcIndicatorsPlugin.__f_STYLE_OUTLINE = v; NpcIndicatorsPlugin.__f_STYLE_OUTLINE_done = true; }
  client;
  config;
  overlayManager;
  npcRespawnOverlay;
  clientThread;
  npcOverlayService;
  npcUtil;
  configManager;
  colorPickerManager;
  highlightedNpcs = new HashMap();
  deadNpcsToDisplay = new HashMap();
  lastTickUpdate;
  memorizedNpcs = new HashMap();
  highlights = new ArrayList();
  npcTags = new HashSet();
  spawnedNpcsThisTick = new ArrayList();
  despawnedNpcsThisTick = new ArrayList();
  teleportGraphicsObjectSpawnedThisTick = new HashSet();
  lastPlayerLocation;
  skipNextSpawnCheck = false;
  isHighlighted = __mref(this.highlightedNpcs, "get");

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "NpcIndicatorsConfig", anns: ["Inject"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    npcRespawnOverlay: { type: "NpcRespawnOverlay", anns: ["Inject"], ctor: () => NpcRespawnOverlay },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    npcOverlayService: { type: "NpcOverlayService", anns: ["Inject"], ctor: () => NpcOverlayService },
    npcUtil: { type: "NpcUtil", anns: ["Inject"], ctor: () => NpcUtil },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    colorPickerManager: { type: "ColorPickerManager", anns: ["Inject"], ctor: () => ColorPickerManager },
    highlightedNpcs: { type: "Map", anns: ["Getter(AccessLevel.PACKAGE)"] },
    deadNpcsToDisplay: { type: "Map", anns: ["Getter(AccessLevel.PACKAGE)"] },
    lastTickUpdate: { type: "Instant", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => Instant },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (NpcIndicatorsPlugin.__clinitDone) return;
    NpcIndicatorsPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((NpcIndicatorsConfig).class);
  }

  startUp() {
    this.npcOverlayService.registerHighlighter(this.isHighlighted);
    this.overlayManager.add(this.npcRespawnOverlay);
    this.clientThread.invoke(() => {
      (this.skipNextSpawnCheck = true);
      this.rebuild();
});
    this.migrate();
  }

  shutDown() {
    this.npcOverlayService.unregisterHighlighter(this.isHighlighted);
    this.overlayManager.remove(this.npcRespawnOverlay);
    this.clientThread.invoke(() => {
      this.deadNpcsToDisplay.clear();
      this.memorizedNpcs.clear();
      this.spawnedNpcsThisTick.clear();
      this.despawnedNpcsThisTick.clear();
      this.teleportGraphicsObjectSpawnedThisTick.clear();
      this.npcTags.clear();
      this.highlightedNpcs.clear();
});
  }

  migrate() {
    let b = this.configManager.getConfiguration(NpcIndicatorsConfig.GROUP, "highlightMenuNames", (Boolean).class);
    if ((b != null))
    {
      NpcIndicatorsPlugin.log.debug("Migrated highlightMenuNames");
      this.configManager.unsetConfiguration(NpcIndicatorsConfig.GROUP, "highlightMenuNames");
      this.configManager.setConfiguration(NpcIndicatorsConfig.GROUP, "highlightMenuStyle", (b ? NpcIndicatorsConfig.MenuHighlightStyle.BOTH : NpcIndicatorsConfig.MenuHighlightStyle.NONE));
    }
  }

  onGameStateChanged(event) {
    if (((event.getGameState() == GameState.LOGIN_SCREEN) || (event.getGameState() == GameState.HOPPING)))
    {
      this.highlightedNpcs.clear();
      this.deadNpcsToDisplay.clear();
      this.memorizedNpcs.forEach((id, npc) => npc.setDiedOnTick((-1)));
      (this.lastPlayerLocation = null);
      (this.skipNextSpawnCheck = true);
    }
  }

  onConfigChanged(configChanged) {
    if ((!__eq(configChanged.getGroup(), NpcIndicatorsConfig.GROUP)))
    {
      return;
    }
    this.clientThread.invoke(__mref(this, "rebuild"));
  }

  onMenuEntryAdded(event) {
    let menuEntry = event.getMenuEntry();
    let menuAction = menuEntry.getType();
    let npc = menuEntry.getNpc();
    if ((npc == null))
    {
      return;
    }
    if (((menuAction == MenuAction.EXAMINE_NPC) && this.client.isKeyPressed(KeyCode.KC_SHIFT)))
    {
      if ((npc.getName() == null))
      {
        return;
      }
      let npcName = npc.getName();
      let nameMatch = this.highlights.stream().anyMatch(__mref(npcName, "equalsIgnoreCase"));
      let idMatch = this.npcTags.contains(npc.getIndex());
      let wildcardMatch = this.highlights.stream().filter((highlight) => (!__eqIgnoreCase(highlight, npcName))).anyMatch((highlight) => WildcardMatcher.matches(highlight, npcName));
      let idx = (-1);
      this.client.createMenuEntry((idx--)).setOption((idMatch ? NpcIndicatorsPlugin.UNTAG : NpcIndicatorsPlugin.TAG)).setTarget(event.getTarget()).setWorldViewId(menuEntry.getWorldViewId()).setIdentifier(event.getIdentifier()).setType(MenuAction.RUNELITE).onClick(__mref(this, "tag"));
      if ((!wildcardMatch))
      {
        this.client.createMenuEntry((idx--)).setOption((nameMatch ? NpcIndicatorsPlugin.UNTAG_ALL : NpcIndicatorsPlugin.TAG_ALL)).setTarget(event.getTarget()).setWorldViewId(menuEntry.getWorldViewId()).setIdentifier(event.getIdentifier()).setType(MenuAction.RUNELITE).onClick(__mref(this, "tag"));
      }
      if (((idMatch || nameMatch) || wildcardMatch))
      {
        (idx = this.createTagColorMenu(idx, event.getTarget(), npc));
        (idx = this.createTagStyleMenu(idx, event.getTarget(), npc));
      }
    }
    else
    {
      if (this.npcUtil.isDying(npc))
      {
        let color = this.config.deadNpcMenuColor();
        if ((color != null))
        {
          let target = ColorUtil.prependColorTag(Text.removeTags(event.getTarget()), color);
          menuEntry.setTarget(target);
          return;
        }
      }
      if ((this.highlightedNpcs.containsKey(npc) && ((!this.npcUtil.isDying(npc)) || (!this.config.ignoreDeadNpcs()))))
      {
        let color = MoreObjects.firstNonNull(this.getNpcHighlightColor(npc.getId()), this.config.highlightColor());
        let target = NpcIndicatorsPlugin.recolorMenuTarget(event.getTarget(), this.config.highlightMenuStyle(), color);
        menuEntry.setTarget(target);
        return;
      }
    }
  }

  static recolorMenuTarget(target, style, color) {
    NpcIndicatorsPlugin.__clinit();
    if ((style == NpcIndicatorsConfig.MenuHighlightStyle.NONE))
    {
      return target;
    }
    if ((style == NpcIndicatorsConfig.MenuHighlightStyle.BOTH))
    {
      return ColorUtil.prependColorTag(Text.removeTags(target), color);
    }
    let name;
    let level;
    if (target.contains("  (level-"))
    {
      let c = target.lastIndexOf(60);
      (name = target.substring(0, c));
      (level = target.substring(c));
    }
    else
    {
      (name = target);
      (level = null);
    }
    if ((style == NpcIndicatorsConfig.MenuHighlightStyle.NAME))
    {
      let t = ColorUtil.prependColorTag(Text.removeTags(name), color);
      if ((level != null))
      {
        (t += level);
      }
      return t;
    }
    else
    if ((style == NpcIndicatorsConfig.MenuHighlightStyle.LEVEL))
    {
      let t = name;
      if ((level != null))
      {
        (t += ColorUtil.prependColorTag(Text.removeTags(level), color));
      }
      return t;
    }
    else
    {
      throw new IllegalArgumentException();
    }
  }

  createTagColorMenu(idx, target, npc) {
    let colors = this.getUsedColors();
    for (const default_ of [Color.RED, Color.GREEN, Color.BLUE, Color.YELLOW, Color.MAGENTA])
    {
      if (((colors.size() < 5) && (!colors.contains(default_))))
      {
        colors.add(default_);
      }
    }
    let parent = this.client.createMenuEntry((idx--)).setOption("Tag color").setTarget(target).setType(MenuAction.RUNELITE);
    let submenu = parent.createSubMenu();
    for (const c of colors)
    {
      submenu.createMenuEntry(0).setOption(ColorUtil.prependColorTag("Set color", c)).setType(MenuAction.RUNELITE).onClick((e) => {
        this.setNpcHighlightColor(npc.getId(), c);
        this.clientThread.invokeLater(__mref(this, "rebuild"));
});
    }
    submenu.createMenuEntry(0).setOption("Pick color").setType(MenuAction.RUNELITE).onClick((e) => SwingUtilities.invokeLater(() => {
      let colorPicker = this.colorPickerManager.create(this.client, Color.WHITE, "Tag Color", false);
      colorPicker.setOnClose((c) => {
        this.setNpcHighlightColor(npc.getId(), c);
        this.clientThread.invokeLater(__mref(this, "rebuild"));
  });
      colorPicker.setVisible(true);
}));
    if ((this.getNpcHighlightColor(npc.getId()) != null))
    {
      submenu.createMenuEntry(0).setOption("Reset").setType(MenuAction.RUNELITE).onClick((e) => {
        this.unsetNpcHighlightColor(npc.getId());
        this.clientThread.invokeLater(__mref(this, "rebuild"));
});
    }
    return idx;
  }

  createTagStyleMenu(idx, target, npc) {
    let parent = this.client.createMenuEntry((idx--)).setOption("Tag style").setTarget(target).setType(MenuAction.RUNELITE);
    let submenu = parent.createSubMenu();
    let names = ["Hull", "Tile", "True tile", "South-west tile", "South-west true tile", "Outline"];
    let styles = [NpcIndicatorsPlugin.STYLE_HULL, NpcIndicatorsPlugin.STYLE_TILE, NpcIndicatorsPlugin.STYLE_TRUE_TILE, NpcIndicatorsPlugin.STYLE_SW_TILE, NpcIndicatorsPlugin.STYLE_SW_TRUE_TILE, NpcIndicatorsPlugin.STYLE_OUTLINE];
    (names.length == styles.length);
    for (let i = 0; (i < names.length); (i++))
    {
      let style = styles[i];
      submenu.createMenuEntry(0).setOption(names[i]).setType(MenuAction.RUNELITE).onClick((e) => {
        this.setNpcTagStyle(npc.getId(), style);
        this.clientThread.invokeLater(__mref(this, "rebuild"));
});
    }
    if ((this.getNpcTagStyle(npc.getId()) != null))
    {
      submenu.createMenuEntry(0).setOption("Reset").setType(MenuAction.RUNELITE).onClick((e) => {
        this.unsetNpcTagStyle(npc.getId());
        this.clientThread.invokeLater(__mref(this, "rebuild"));
});
    }
    return idx;
  }

  tag(entry) {
    let wv = this.client.getWorldView(entry.getWorldViewId());
    if ((wv == null))
    {
      return;
    }
    let id = entry.getIdentifier();
    let npc = wv.npcs().byIndex(id);
    if (((npc == null) || (npc.getName() == null)))
    {
      return;
    }
    if ((__eq(entry.getOption(), NpcIndicatorsPlugin.TAG) || __eq(entry.getOption(), NpcIndicatorsPlugin.UNTAG)))
    {
      let exists = highlightedNpcs.containsKey(npc);
      if (exists)
      {
        this.npcTags.remove(id);
        if ((!this.highlightMatchesNPCName(npc.getName())))
        {
          highlightedNpcs.remove(npc);
          this.memorizedNpcs.remove(npc.getIndex());
        }
      }
      else
      {
        if ((!wv.isInstance()))
        {
          this.memorizeNpc(npc);
          this.npcTags.add(id);
        }
        highlightedNpcs.put(npc, this.highlightedNpc(npc));
      }
      this.npcOverlayService.rebuild();
    }
    else
    {
      let name = npc.getName();
      let highlightedNpcs = new ArrayList(this.highlights);
      if ((!highlightedNpcs.removeIf(__mref(name, "equalsIgnoreCase"))))
      {
        highlightedNpcs.add(name);
      }
      this.config.setNpcToHighlight(Text.toCSV(highlightedNpcs));
    }
  }

  onNpcSpawned(npcSpawned) {
    let npc = npcSpawned.getNpc();
    let npcName = npc.getName();
    if ((npcName == null))
    {
      return;
    }
    if (this.npcTags.contains(npc.getIndex()))
    {
      this.memorizeNpc(npc);
      this.highlightedNpcs.put(npc, this.highlightedNpc(npc));
      this.spawnedNpcsThisTick.add(npc);
      return;
    }
    if (this.highlightMatchesNPCName(npcName))
    {
      this.highlightedNpcs.put(npc, this.highlightedNpc(npc));
      if ((!this.client.isInInstancedRegion()))
      {
        this.memorizeNpc(npc);
        this.spawnedNpcsThisTick.add(npc);
      }
    }
  }

  onNpcDespawned(npcDespawned) {
    let npc = npcDespawned.getNpc();
    if (this.memorizedNpcs.containsKey(npc.getIndex()))
    {
      this.despawnedNpcsThisTick.add(new DespawnedNpc(npc.getWorldLocation(), npc.getIndex()));
    }
    this.highlightedNpcs.remove(npc);
  }

  onNpcChanged(event) {
    let npc = event.getNpc();
    let npcName = npc.getName();
    this.highlightedNpcs.remove(npc);
    if ((npcName == null))
    {
      return;
    }
    if ((this.npcTags.contains(npc.getIndex()) || this.highlightMatchesNPCName(npcName)))
    {
      this.highlightedNpcs.put(npc, this.highlightedNpc(npc));
    }
  }

  onGraphicsObjectCreated(event) {
    let go = event.getGraphicsObject();
    if ((go.getId() == SpotanimID.SMOKEPUFF))
    {
      this.teleportGraphicsObjectSpawnedThisTick.add(WorldPoint.fromLocal(this.client, go.getLocation()));
    }
  }

  onGameTick(event) {
    this.removeOldHighlightedRespawns();
    this.validateSpawnedNpcs();
    (this.lastTickUpdate = Instant.now());
    let local = this.client.getLocalPlayer();
    if ((local != null))
    {
      (this.lastPlayerLocation = this.getTopLevelWorldLocation(local));
    }
  }

  getTopLevelWorldLocation(player) {
    let playerWorldView = player.getWorldView();
    if (playerWorldView.isTopLevel())
    {
      return player.getWorldLocation();
    }
    let playerWorldEntity = this.client.getTopLevelWorldView().worldEntities().byIndex(playerWorldView.getId());
    if ((playerWorldEntity == null))
    {
      return player.getWorldLocation();
    }
    let topLevelLocalLocation = playerWorldEntity.transformToMainWorld(player.getLocalLocation());
    return WorldPoint.fromLocal(this.client, topLevelLocalLocation);
  }

  static isInViewRange(wp1, wp2) {
    NpcIndicatorsPlugin.__clinit();
    let distance = wp1.distanceTo(wp2);
    return (distance < NpcIndicatorsPlugin.MAX_ACTOR_VIEW_RANGE);
  }

  static getWorldLocationBehind(npc) {
    NpcIndicatorsPlugin.__clinit();
    let orientation = (Math.trunc(npc.getOrientation() / 256));
    let dx = 0;
    let dy = 0;
    switch (orientation) {
      case 0:
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
      case 6:
      case 7:
    }
    let currWP = npc.getWorldLocation();
    return new WorldPoint((currWP.getX() - dx), (currWP.getY() - dy), currWP.getPlane());
  }

  memorizeNpc(npc) {
    let npcIndex = npc.getIndex();
    this.memorizedNpcs.putIfAbsent(npcIndex, new MemorizedNpc(npc));
  }

  removeOldHighlightedRespawns() {
    this.deadNpcsToDisplay.values().removeIf((x) => ((x.getDiedOnTick() + x.getRespawnTime()) <= (this.client.getTickCount() + 1)));
  }

  getHighlights() {
    let configNpcs = this.config.getNpcToHighlight();
    if (__isEmpty(configNpcs))
    {
      return Collections.emptyList();
    }
    return Text.fromCSV(configNpcs);
  }

  rebuild() {
    (this.highlights = this.getHighlights());
    this.highlightedNpcs.clear();
    if (((this.client.getGameState() != GameState.LOGGED_IN) && (this.client.getGameState() != GameState.LOADING)))
    {
      return;
    }
    this.rebuildWorldview(this.client.getTopLevelWorldView());
    this.npcOverlayService.rebuild();
  }

  rebuildWorldview(wv) {
    for (const npc of wv.npcs())
    {
      let npcName = npc.getName();
      if ((npcName == null))
      {
        continue;
      }
      if (this.npcTags.contains(npc.getIndex()))
      {
        this.highlightedNpcs.put(npc, this.highlightedNpc(npc));
        continue;
      }
      if (this.highlightMatchesNPCName(npcName))
      {
        if ((!wv.isInstance()))
        {
          this.memorizeNpc(npc);
        }
        this.highlightedNpcs.put(npc, this.highlightedNpc(npc));
        continue;
      }
      this.memorizedNpcs.remove(npc.getIndex());
    }
    for (const sub of wv.worldViews())
    {
      this.rebuildWorldview(sub);
    }
  }

  highlightMatchesNPCName(npcName) {
    for (const highlight of this.highlights)
    {
      if (WildcardMatcher.matches(highlight, npcName))
      {
        return true;
      }
    }
    return false;
  }

  validateSpawnedNpcs() {
    if (this.skipNextSpawnCheck)
    {
      (this.skipNextSpawnCheck = false);
    }
    else
    {
      for (const npc of this.despawnedNpcsThisTick)
      {
        if ((!__isEmpty(this.teleportGraphicsObjectSpawnedThisTick)))
        {
          if (this.teleportGraphicsObjectSpawnedThisTick.contains(npc.coord))
          {
            continue;
          }
        }
        if (NpcIndicatorsPlugin.isInViewRange(this.getTopLevelWorldLocation(this.client.getLocalPlayer()), npc.coord))
        {
          let mn = this.memorizedNpcs.get_(npc.index);
          if ((mn != null))
          {
            mn.setDiedOnTick((this.client.getTickCount() + 1));
            if ((!__isEmpty(mn.getPossibleRespawnLocations())))
            {
              NpcIndicatorsPlugin.log.debug("Starting {} tick countdown for {}", mn.getRespawnTime(), mn.getNpcName());
              this.deadNpcsToDisplay.put(mn.getNpcIndex(), mn);
            }
          }
        }
      }
      for (const npc of this.spawnedNpcsThisTick)
      {
        if ((!__isEmpty(this.teleportGraphicsObjectSpawnedThisTick)))
        {
          if ((this.teleportGraphicsObjectSpawnedThisTick.contains(npc.getWorldLocation()) || this.teleportGraphicsObjectSpawnedThisTick.contains(NpcIndicatorsPlugin.getWorldLocationBehind(npc))))
          {
            continue;
          }
        }
        if (((this.lastPlayerLocation != null) && NpcIndicatorsPlugin.isInViewRange(this.lastPlayerLocation, npc.getWorldLocation())))
        {
          let mn = this.memorizedNpcs.get_(npc.getIndex());
          if ((mn.getDiedOnTick() != (-1)))
          {
            let respawnTime = ((this.client.getTickCount() + 1) - mn.getDiedOnTick());
            if ((((mn.getRespawnTime() == (-1)) || (respawnTime < mn.getRespawnTime())) && (respawnTime <= NpcIndicatorsPlugin.MAX_RESPAWN_TIME_TICKS)))
            {
              mn.setRespawnTime(respawnTime);
            }
            mn.setDiedOnTick((-1));
          }
          let npcLocation = npc.getWorldLocation();
          let possibleOtherNpcLocation = NpcIndicatorsPlugin.getWorldLocationBehind(npc);
          mn.getPossibleRespawnLocations().removeIf((x) => ((!__eq(x, npcLocation)) && (!__eq(x, possibleOtherNpcLocation))));
          if (__isEmpty(mn.getPossibleRespawnLocations()))
          {
            mn.getPossibleRespawnLocations().add(npcLocation);
            mn.getPossibleRespawnLocations().add(possibleOtherNpcLocation);
          }
        }
      }
    }
    this.spawnedNpcsThisTick.clear();
    this.despawnedNpcsThisTick.clear();
    this.teleportGraphicsObjectSpawnedThisTick.clear();
  }

  highlightedNpc(npc) {
    let npcId = npc.getId();
    let style = this.getNpcTagStyle(npcId);
    let hull;
    let tile;
    let trueTile;
    let swTile;
    let swTrueTile;
    let outline;
    if ((style != null))
    {
      (hull = __eq(NpcIndicatorsPlugin.STYLE_HULL, style));
      (tile = __eq(NpcIndicatorsPlugin.STYLE_TILE, style));
      (trueTile = __eq(NpcIndicatorsPlugin.STYLE_TRUE_TILE, style));
      (swTile = __eq(NpcIndicatorsPlugin.STYLE_SW_TILE, style));
      (swTrueTile = __eq(NpcIndicatorsPlugin.STYLE_SW_TRUE_TILE, style));
      (outline = __eq(NpcIndicatorsPlugin.STYLE_OUTLINE, style));
    }
    else
    {
      (hull = this.config.highlightHull());
      (tile = this.config.highlightTile());
      (trueTile = this.config.highlightTrueTile());
      (swTile = this.config.highlightSouthWestTile());
      (swTrueTile = this.config.highlightSouthWestTrueTile());
      (outline = this.config.highlightOutline());
    }
    return HighlightedNpc.builder().npc(npc).highlightColor(MoreObjects.firstNonNull(this.getNpcHighlightColor(npcId), this.config.highlightColor())).fillColor(this.config.fillColor()).hull(hull).tile(tile).trueTile(trueTile).swTile(swTile).swTrueTile(swTrueTile).outline(outline).name(this.config.drawNames()).nameOnMinimap(this.config.drawMinimapNames()).borderWidth(this.config.borderWidth()).outlineFeather(this.config.outlineFeather()).render(__mref(this, "render")).build();
  }

  render(n) {
    if ((this.npcUtil.isDying(n) && this.config.ignoreDeadNpcs()))
    {
      return false;
    }
    let c = n.getTransformedComposition();
    if ((((c != null) && c.isFollower()) && this.config.ignorePets()))
    {
      return false;
    }
    return true;
  }

  setNpcHighlightColor(npcId, color) {
    this.configManager.setConfiguration(NpcIndicatorsConfig.GROUP, ("highlightcolor_" + npcId), color);
  }

  unsetNpcHighlightColor(npcId) {
    this.configManager.unsetConfiguration(NpcIndicatorsConfig.GROUP, ("highlightcolor_" + npcId));
  }

  getNpcHighlightColor(npcId) {
    return this.configManager.getConfiguration(NpcIndicatorsConfig.GROUP, ("highlightcolor_" + npcId), (Color).class);
  }

  setNpcTagStyle(npcId, style) {
    this.configManager.setConfiguration(NpcIndicatorsConfig.GROUP, ("tagstyle_" + npcId), style);
  }

  unsetNpcTagStyle(npcId) {
    this.configManager.unsetConfiguration(NpcIndicatorsConfig.GROUP, ("tagstyle_" + npcId));
  }

  getNpcTagStyle(npcId) {
    return this.configManager.getConfiguration(NpcIndicatorsConfig.GROUP, ("tagstyle_" + npcId));
  }

  getUsedColors() {
    let colors = new ArrayList();
    for (const npc of this.client.getNpcs())
    {
      let c = this.getNpcHighlightColor(npc.getId());
      if (((c != null) && (!colors.contains(c))))
      {
        colors.add(c);
        if ((colors.size() >= 5))
        {
          break;
        }
      }
    }
    return colors;
  }

}


export class DespawnedNpc {
  coord;
  index = 0;

  static __clinitDone = false;
  static __clinit() {
    if (DespawnedNpc.__clinitDone) return;
    DespawnedNpc.__clinitDone = true;
  }

}

