import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ColorTileObject } from './ColorTileObject.js';
import { ObjectIndicatorsConfig } from './ObjectIndicatorsConfig.js';
import { ObjectPoint } from './ObjectPoint.js';
import { MoreObjects } from '../../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Client } from '../../../api/Client.js';
import { DecorativeObject } from '../../../api/DecorativeObject.js';
import { GameObject } from '../../../api/GameObject.js';
import { GroundObject } from '../../../api/GroundObject.js';
import { KeyCode } from '../../../api/KeyCode.js';
import { Menu } from '../../../api/Menu.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { ObjectComposition } from '../../../api/ObjectComposition.js';
import { Scene } from '../../../api/Scene.js';
import { Tile } from '../../../api/Tile.js';
import { TileObject } from '../../../api/TileObject.js';
import { WallObject } from '../../../api/WallObject.js';
import { WorldEntity } from '../../../api/WorldEntity.js';
import { WorldView } from '../../../api/WorldView.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { DecorativeObjectDespawned } from '../../../api/events/DecorativeObjectDespawned.js';
import { DecorativeObjectSpawned } from '../../../api/events/DecorativeObjectSpawned.js';
import { GameObjectDespawned } from '../../../api/events/GameObjectDespawned.js';
import { GameObjectSpawned } from '../../../api/events/GameObjectSpawned.js';
import { GroundObjectDespawned } from '../../../api/events/GroundObjectDespawned.js';
import { GroundObjectSpawned } from '../../../api/events/GroundObjectSpawned.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { WallObjectDespawned } from '../../../api/events/WallObjectDespawned.js';
import { WallObjectSpawned } from '../../../api/events/WallObjectSpawned.js';
import { WorldViewLoaded } from '../../../api/events/WorldViewLoaded.js';
import { WorldViewUnloaded } from '../../../api/events/WorldViewUnloaded.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ProfileChanged } from '../../events/ProfileChanged.js';
import { Plugin } from '../Plugin.js';
import { HF_CLICKBOX } from './ColorTileObject.js';
import { HF_HULL } from './ColorTileObject.js';
import { HF_OUTLINE } from './ColorTileObject.js';
import { HF_TILE } from './ColorTileObject.js';
import { ColorPickerManager } from '../../ui/components/colorpicker/ColorPickerManager.js';
import { RuneliteColorPicker } from '../../ui/components/colorpicker/RuneliteColorPicker.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ObjectIndicatorsOverlay } from './ObjectIndicatorsOverlay.js';

export class ObjectIndicatorsPlugin extends Plugin {
  static __f_CONFIG_GROUP_done = false;
  static get CONFIG_GROUP() {
    if (!ObjectIndicatorsPlugin.__f_CONFIG_GROUP_done) { ObjectIndicatorsPlugin.__f_CONFIG_GROUP_done = true; ObjectIndicatorsPlugin.__f_CONFIG_GROUP = "objectindicators"; }
    return ObjectIndicatorsPlugin.__f_CONFIG_GROUP;
  }
  static set CONFIG_GROUP(v) { ObjectIndicatorsPlugin.__f_CONFIG_GROUP = v; ObjectIndicatorsPlugin.__f_CONFIG_GROUP_done = true; }
  static __f_MARK_done = false;
  static get MARK() {
    if (!ObjectIndicatorsPlugin.__f_MARK_done) { ObjectIndicatorsPlugin.__f_MARK_done = true; ObjectIndicatorsPlugin.__f_MARK = "Mark object"; }
    return ObjectIndicatorsPlugin.__f_MARK;
  }
  static set MARK(v) { ObjectIndicatorsPlugin.__f_MARK = v; ObjectIndicatorsPlugin.__f_MARK_done = true; }
  static __f_UNMARK_done = false;
  static get UNMARK() {
    if (!ObjectIndicatorsPlugin.__f_UNMARK_done) { ObjectIndicatorsPlugin.__f_UNMARK_done = true; ObjectIndicatorsPlugin.__f_UNMARK = "Unmark object"; }
    return ObjectIndicatorsPlugin.__f_UNMARK;
  }
  static set UNMARK(v) { ObjectIndicatorsPlugin.__f_UNMARK = v; ObjectIndicatorsPlugin.__f_UNMARK_done = true; }
  objects = new ArrayList();
  points = new HashMap();
  client;
  configManager;
  overlayManager;
  overlay;
  config;
  gson;
  colorPickerManager;
  clientThread;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    objects: { type: "List", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => List },
    client: { type: "Client", anns: ["Inject"] },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "ObjectIndicatorsOverlay", anns: ["Inject"], ctor: () => ObjectIndicatorsOverlay },
    config: { type: "ObjectIndicatorsConfig", anns: ["Inject"] },
    gson: { type: "Gson", anns: ["Inject"] },
    colorPickerManager: { type: "ColorPickerManager", anns: ["Inject"], ctor: () => ColorPickerManager },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ObjectIndicatorsPlugin.__clinitDone) return;
    ObjectIndicatorsPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((ObjectIndicatorsConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.clientThread.invokeLater(() => this.loadPoints());
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.points.clear();
    this.objects.clear();
  }

  onProfileChanged(e) {
    this.clientThread.invokeLater(() => this.loadPoints());
  }

  onWallObjectSpawned(event) {
    this.checkObjectPoints(event.getWallObject());
  }

  onWallObjectDespawned(event) {
    this.objects.removeIf((o) => (o.getTileObject() == event.getWallObject()));
  }

  onGameObjectSpawned(event) {
    this.checkObjectPoints(event.getGameObject());
  }

  onDecorativeObjectSpawned(event) {
    this.checkObjectPoints(event.getDecorativeObject());
  }

  onGameObjectDespawned(event) {
    this.objects.removeIf((o) => (o.getTileObject() == event.getGameObject()));
  }

  onDecorativeObjectDespawned(event) {
    this.objects.removeIf((o) => (o.getTileObject() == event.getDecorativeObject()));
  }

  onGroundObjectSpawned(event) {
    this.checkObjectPoints(event.getGroundObject());
  }

  onGroundObjectDespawned(event) {
    this.objects.removeIf((o) => (o.getTileObject() == event.getGroundObject()));
  }

  loadPoints(...__args) {
    if (__args.length === 0) {
      return this.loadPoints$0(...__args);
    }
    if (__args.length === 1) {
      return this.loadPoints$1(...__args);
      if (typeof __args[0] === 'number') return this.loadPoints$1(...__args);
    }
  }

  loadPoints$0() {
    this.points.clear();
    let wv = this.client.getTopLevelWorldView();
    if ((wv == null))
    {
      return;
    }
    this.loadPoints(wv);
    for (const we of wv.worldEntities())
    {
      this.loadPoints(we.getWorldView());
    }
  }

  loadPoints$1(wv) {
    let regions = wv.getMapRegions();
    if ((regions == null))
    {
      return;
    }
    for (const regionId of regions)
    {
      let regionPoints = this.loadPoints(regionId);
      if ((regionPoints != null))
      {
        this.points.put(regionId, regionPoints);
      }
    }
  }

  loadPoints$1(id) {
    let json = this.configManager.getConfiguration(ObjectIndicatorsPlugin.CONFIG_GROUP, ("region_" + id));
    if (Strings.isNullOrEmpty(json))
    {
      return null;
    }
    let points = this.gson.fromJson(json, new TypeToken().getType());
    return points.stream().filter((point) => (!__eq(point.getName(), "null"))).collect(Collectors.toSet());
  }

  onWorldViewLoaded(event) {
    this.loadPoints(event.getWorldView());
  }

  onWorldViewUnloaded(event) {
    let wv = event.getWorldView();
    this.objects.removeIf((c) => (c.getTileObject().getWorldView() == wv));
    if (wv.isTopLevel())
    {
      Arrays.stream(wv.getMapRegions()).forEach(__mref(this.points, "remove"));
    }
  }

  onMenuEntryAdded(event) {
    if (((event.getType() != MenuAction.EXAMINE_OBJECT.getId()) || (!this.client.isKeyPressed(KeyCode.KC_SHIFT))))
    {
      return;
    }
    let worldId = event.getMenuEntry().getWorldViewId();
    let wv = this.client.getWorldView(worldId);
    if ((wv == null))
    {
      return;
    }
    let tileObject = this.findTileObject(wv, event.getActionParam0(), event.getActionParam1(), event.getIdentifier());
    if ((tileObject == null))
    {
      return;
    }
    let idx = (-1);
    let marked = this.objects.stream().filter((o) => (o.getTileObject() == tileObject)).findFirst();
    this.client.createMenuEntry((idx--)).setOption((marked.isPresent() ? ObjectIndicatorsPlugin.UNMARK : ObjectIndicatorsPlugin.MARK)).setTarget(event.getTarget()).setWorldViewId(worldId).setParam0(event.getActionParam0()).setParam1(event.getActionParam1()).setIdentifier(event.getIdentifier()).setType(MenuAction.RUNELITE).onClick(__mref(this, "markObject"));
    if (marked.isPresent())
    {
      (idx = this.createTagBorderColorMenu(idx, event.getTarget(), tileObject, marked.get_()));
      (idx = this.createTagFillColorMenu(idx, event.getTarget(), tileObject, marked.get_()));
      (idx = this.createTagStyleMenu(idx, event.getTarget(), tileObject));
    }
  }

  createTagBorderColorMenu(idx, target, object, colorTileObject) {
    let colors = this.getUsedColors(__mref(ObjectPoint, "getBorderColor"));
    for (const default_ of [Color.RED, Color.GREEN, Color.BLUE, Color.YELLOW, Color.MAGENTA])
    {
      if (((colors.size() < 5) && (!colors.contains(default_))))
      {
        colors.add(default_);
      }
    }
    let parent = this.client.createMenuEntry((idx--)).setOption("Mark border color").setTarget(target).setType(MenuAction.RUNELITE);
    let submenu = parent.createSubMenu();
    for (const c of colors)
    {
      submenu.createMenuEntry(0).setOption(ColorUtil.prependColorTag("Set color", c)).setType(MenuAction.RUNELITE).onClick((e) => this.updateObjectConfig(object, (p) => p.setBorderColor(c)));
    }
    submenu.createMenuEntry(0).setOption("Pick color").setType(MenuAction.RUNELITE).onClick((e) => SwingUtilities.invokeLater(() => {
      let colorPicker = this.colorPickerManager.create(this.client, MoreObjects.firstNonNull(colorTileObject.getBorderColor(), this.config.markerColor()), "Mark Border Color", false);
      colorPicker.setOnClose((c) => this.clientThread.invokeLater(() => this.updateObjectConfig(object, (p) => p.setBorderColor(c))));
      colorPicker.setVisible(true);
}));
    return idx;
  }

  createTagFillColorMenu(idx, target, object, colorTileObject) {
    let colors = this.getUsedColors(__mref(ObjectPoint, "getFillColor"));
    for (const default_ of [Color.RED, Color.GREEN, Color.BLUE, Color.YELLOW, Color.MAGENTA])
    {
      (default_ = ColorUtil.colorWithAlpha(default_, (Math.trunc(default_.getAlpha() / 12))));
      if (((colors.size() < 5) && (!colors.contains(default_))))
      {
        colors.add(default_);
      }
    }
    let parent = this.client.createMenuEntry((idx--)).setOption("Mark fill color").setTarget(target).setType(MenuAction.RUNELITE);
    let submenu = parent.createSubMenu();
    for (const c of colors)
    {
      submenu.createMenuEntry(0).setOption(ColorUtil.prependColorTag("Set color", c)).setType(MenuAction.RUNELITE).onClick((e) => this.updateObjectConfig(object, (p) => p.setFillColor(c)));
    }
    submenu.createMenuEntry(0).setOption("Pick color").setType(MenuAction.RUNELITE).onClick((e) => SwingUtilities.invokeLater(() => {
      let previousColor = MoreObjects.firstNonNull(colorTileObject.getFillColor(), new Color(0, 0, 0, 50));
      let colorPicker = this.colorPickerManager.create(this.client, previousColor, "Mark Fill Color", false);
      colorPicker.setOnClose((c) => this.clientThread.invokeLater(() => this.updateObjectConfig(object, (p) => p.setFillColor(c))));
      colorPicker.setVisible(true);
}));
    submenu.createMenuEntry(0).setOption("Reset").setType(MenuAction.RUNELITE).onClick((e) => this.updateObjectConfig(object, (p) => p.setFillColor(null)));
    return idx;
  }

  createTagStyleMenu(idx, target, object) {
    let parent = this.client.createMenuEntry((idx--)).setOption("Mark style").setTarget(target).setType(MenuAction.RUNELITE);
    let submenu = parent.createSubMenu();
    submenu.createMenuEntry(0).setOption("Hull").setType(MenuAction.RUNELITE).onClick((e) => this.updateObjectConfig(object, (c) => c.setHull((c.getHull() != Boolean.TRUE))));
    submenu.createMenuEntry(0).setOption("Outline").setType(MenuAction.RUNELITE).onClick((e) => this.updateObjectConfig(object, (c) => c.setOutline((c.getOutline() != Boolean.TRUE))));
    submenu.createMenuEntry(0).setOption("Clickbox").setType(MenuAction.RUNELITE).onClick((e) => this.updateObjectConfig(object, (c) => c.setClickbox((c.getClickbox() != Boolean.TRUE))));
    submenu.createMenuEntry(0).setOption("Tile").setType(MenuAction.RUNELITE).onClick((e) => this.updateObjectConfig(object, (c) => c.setTile((c.getTile() != Boolean.TRUE))));
    submenu.createMenuEntry(0).setOption("Reset").setType(MenuAction.RUNELITE).onClick((e) => this.updateObjectConfig(object, (c) => {
      c.setHull(null);
      c.setOutline(null);
      c.setClickbox(null);
      c.setTile(null);
}));
    return idx;
  }

  markObject(entry) {
    let wv = this.client.getWorldView(entry.getWorldViewId());
    if ((wv == null))
    {
      return;
    }
    let object = this.findTileObject(wv, entry.getParam0(), entry.getParam1(), entry.getIdentifier());
    if ((object == null))
    {
      return;
    }
    let objectDefinition = this.getObjectComposition(object.getId());
    let name = objectDefinition.getName();
    if ((Strings.isNullOrEmpty(name) || __eq(name, "null")))
    {
      return;
    }
    let worldPoint = WorldPoint.fromLocalInstance(this.client, object.getLocalLocation());
    let regionId = worldPoint.getRegionID();
    let borderColor = this.config.markerColor();
    let fillColor = this.config.fillColor();
    let point = new ObjectPoint(object.getId(), name, regionId, worldPoint.getRegionX(), worldPoint.getRegionY(), worldPoint.getPlane(), borderColor, fillColor, null, null, null, null);
    let objectPoints = this.points.computeIfAbsent(regionId, (k) => new HashSet());
    if (objectPoints.removeIf(ObjectIndicatorsPlugin.findObjectPredicate(objectDefinition, object, worldPoint)))
    {
      this.unmarkObjects(this.client.getTopLevelWorldView(), worldPoint, objectDefinition);
      ObjectIndicatorsPlugin.log.debug("Unmarking object: {}", point);
    }
    else
    {
      objectPoints.add(point);
      this.markObjects(this.client.getTopLevelWorldView(), worldPoint, objectDefinition);
      ObjectIndicatorsPlugin.log.debug("Marking object: {}", point);
    }
    this.savePoints(regionId, objectPoints);
  }

  updateObjectConfig(object, c) {
    let worldPoint = WorldPoint.fromLocalInstance(this.client, object.getLocalLocation());
    let regionId = worldPoint.getRegionID();
    let objectPoints = this.points.get_(regionId);
    if (__isEmpty(objectPoints))
    {
      return;
    }
    let objectComposition = this.getObjectComposition(object.getId());
    let objectPoint = objectPoints.stream().filter(ObjectIndicatorsPlugin.findObjectPredicate(objectComposition, object, worldPoint)).findFirst().orElse(null);
    if ((objectPoint == null))
    {
      return;
    }
    c.accept(objectPoint);
    this.savePoints(regionId, objectPoints);
    for (const o of new ArrayList(this.objects))
    {
      if ((o.getTileObject().getId() == object.getId()))
      {
        this.objects.remove(o);
        this.checkObjectPoints(o.getTileObject());
      }
    }
  }

  checkObjectPoints(object) {
    if ((object.getPlane() < 0))
    {
      return;
    }
    let worldPoint = WorldPoint.fromLocalInstance(this.client, object.getLocalLocation(), object.getPlane());
    let objectPoints = this.points.get_(worldPoint.getRegionID());
    if ((objectPoints == null))
    {
      return;
    }
    let objectComposition = this.client.getObjectDefinition(object.getId());
    if ((objectComposition.getImpostorIds() == null))
    {
      let name = objectComposition.getName();
      if ((Strings.isNullOrEmpty(name) || __eq(name, "null")))
      {
        return;
      }
    }
    for (const objectPoint of objectPoints)
    {
      if (((((worldPoint.getRegionX() == objectPoint.getRegionX()) && (worldPoint.getRegionY() == objectPoint.getRegionY())) && (worldPoint.getPlane() == objectPoint.getZ())) && (objectPoint.getId() == object.getId())))
      {
        ObjectIndicatorsPlugin.log.debug("Marking object {} due to matching {}", object, objectPoint);
        let flags = (((((objectPoint.getHull() == Boolean.TRUE) ? HF_HULL : 0) | ((objectPoint.getOutline() == Boolean.TRUE) ? HF_OUTLINE : 0)) | ((objectPoint.getClickbox() == Boolean.TRUE) ? HF_CLICKBOX : 0)) | ((objectPoint.getTile() == Boolean.TRUE) ? HF_TILE : 0));
        this.objects.add(new ColorTileObject(object, objectComposition, objectPoint.getName(), objectPoint.getBorderColor(), objectPoint.getFillColor(), (((flags) << 24) >> 24)));
        break;
      }
    }
  }

  findTileObject(wv, x, y, id) {
    let level = wv.getPlane();
    let scene = wv.getScene();
    let tiles = scene.getTiles();
    let tile = tiles[level][x][y];
    if ((tile == null))
    {
      return null;
    }
    let tileGameObjects = tile.getGameObjects();
    let tileDecorativeObject = tile.getDecorativeObject();
    let tileWallObject = tile.getWallObject();
    let groundObject = tile.getGroundObject();
    if (this.objectIdEquals(tileWallObject, id))
    {
      return tileWallObject;
    }
    if (this.objectIdEquals(tileDecorativeObject, id))
    {
      return tileDecorativeObject;
    }
    if (this.objectIdEquals(groundObject, id))
    {
      return groundObject;
    }
    for (const object of tileGameObjects)
    {
      if (this.objectIdEquals(object, id))
      {
        return object;
      }
    }
    return null;
  }

  objectIdEquals(tileObject, id) {
    if ((tileObject == null))
    {
      return false;
    }
    if ((tileObject.getId() == id))
    {
      return true;
    }
    let comp = this.client.getObjectDefinition(tileObject.getId());
    if ((comp.getImpostorIds() != null))
    {
      for (const impostorId of comp.getImpostorIds())
      {
        if ((impostorId == id))
        {
          return true;
        }
      }
    }
    return false;
  }

  markObjects(wv, p, objectConfig) {
    for (const sp of WorldPoint.toLocalInstance(wv, p))
    {
      let x = (sp.getX() - wv.getBaseX());
      let y = (sp.getY() - wv.getBaseY());
      let object = this.findTileObject(wv, x, y, objectConfig.getId());
      if ((object != null))
      {
        this.objects.add(new ColorTileObject(object, this.client.getObjectDefinition(object.getId()), objectConfig.getName(), this.config.markerColor(), this.config.fillColor(), (((0) << 24) >> 24)));
      }
    }
    for (const sub of wv.worldViews())
    {
      this.markObjects(sub, p, objectConfig);
    }
  }

  unmarkObjects(wv, p, objectConfig) {
    for (const sp of WorldPoint.toLocalInstance(wv, p))
    {
      let x = (sp.getX() - wv.getBaseX());
      let y = (sp.getY() - wv.getBaseY());
      let object = this.findTileObject(wv, x, y, objectConfig.getId());
      if ((object != null))
      {
        if ((!this.objects.removeIf((o) => (o.getTileObject() == object))))
        {
          ObjectIndicatorsPlugin.log.warn("unable to find object point for unmarked object {}", object.getId());
        }
      }
    }
    for (const sub of wv.worldViews())
    {
      this.unmarkObjects(sub, p, objectConfig);
    }
  }

  static findObjectPredicate(objectComposition, object, worldPoint) {
    ObjectIndicatorsPlugin.__clinit();
    return (op) => ((((((op.getId() == (-1)) || (op.getId() == object.getId())) || __eq(op.getName(), objectComposition.getName())) && (op.getRegionX() == worldPoint.getRegionX())) && (op.getRegionY() == worldPoint.getRegionY())) && (op.getZ() == worldPoint.getPlane()));
  }

  savePoints(id, points) {
    if (__isEmpty(points))
    {
      this.configManager.unsetConfiguration(ObjectIndicatorsPlugin.CONFIG_GROUP, ("region_" + id));
    }
    else
    {
      let json = this.gson.toJson(points);
      this.configManager.setConfiguration(ObjectIndicatorsPlugin.CONFIG_GROUP, ("region_" + id), json);
    }
  }

  getObjectComposition(id) {
    let objectComposition = this.client.getObjectDefinition(id);
    return ((objectComposition.getImpostorIds() == null) ? objectComposition : objectComposition.getImpostor());
  }

  getUsedColors(getColor) {
    let colors = new ArrayList();
    for (const region of this.client.getMapRegions())
    {
      let points = this.points.get_(region);
      if ((points != null))
      {
        for (const p of points)
        {
          let c = getColor.apply(p);
          if (((c != null) & (!colors.contains(c))))
          {
            colors.add(c);
            if ((colors.size() >= 5))
            {
              return colors;
            }
          }
        }
      }
    }
    return colors;
  }

}

