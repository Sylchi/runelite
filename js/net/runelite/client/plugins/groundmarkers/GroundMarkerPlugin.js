import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ColorTileMarker } from './ColorTileMarker.js';
import { GroundMarkerConfig } from './GroundMarkerConfig.js';
import { GroundMarkerPoint } from './GroundMarkerPoint.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { ArrayListMultimap } from '../../../../../../tools/runtime/com/google/common/collect/ArrayListMultimap.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Client } from '../../../api/Client.js';
import { KeyCode } from '../../../api/KeyCode.js';
import { Menu } from '../../../api/Menu.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { Tile } from '../../../api/Tile.js';
import { WorldEntity } from '../../../api/WorldEntity.js';
import { WorldView } from '../../../api/WorldView.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { WorldViewLoaded } from '../../../api/events/WorldViewLoaded.js';
import { WorldViewUnloaded } from '../../../api/events/WorldViewUnloaded.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ProfileChanged } from '../../events/ProfileChanged.js';
import { ChatboxPanelManager } from '../../game/chatbox/ChatboxPanelManager.js';
import { Plugin } from '../Plugin.js';
import { ColorPickerManager } from '../../ui/components/colorpicker/ColorPickerManager.js';
import { RuneliteColorPicker } from '../../ui/components/colorpicker/RuneliteColorPicker.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { GroundMarkerMinimapOverlay } from './GroundMarkerMinimapOverlay.js';
import { GroundMarkerOverlay } from './GroundMarkerOverlay.js';
import { GroundMarkerSharingManager } from './GroundMarkerSharingManager.js';

export class GroundMarkerPlugin extends Plugin {
  static __f_CONFIG_GROUP_done = false;
  static get CONFIG_GROUP() {
    if (!GroundMarkerPlugin.__f_CONFIG_GROUP_done) { GroundMarkerPlugin.__f_CONFIG_GROUP_done = true; GroundMarkerPlugin.__f_CONFIG_GROUP = "groundMarker"; }
    return GroundMarkerPlugin.__f_CONFIG_GROUP;
  }
  static set CONFIG_GROUP(v) { GroundMarkerPlugin.__f_CONFIG_GROUP = v; GroundMarkerPlugin.__f_CONFIG_GROUP_done = true; }
  static __f_REGION_PREFIX_done = false;
  static get REGION_PREFIX() {
    if (!GroundMarkerPlugin.__f_REGION_PREFIX_done) { GroundMarkerPlugin.__f_REGION_PREFIX_done = true; GroundMarkerPlugin.__f_REGION_PREFIX = "region_"; }
    return GroundMarkerPlugin.__f_REGION_PREFIX;
  }
  static set REGION_PREFIX(v) { GroundMarkerPlugin.__f_REGION_PREFIX = v; GroundMarkerPlugin.__f_REGION_PREFIX_done = true; }
  points = ArrayListMultimap.create();
  client;
  config;
  configManager;
  overlayManager;
  overlay;
  minimapOverlay;
  chatboxPanelManager;
  eventBus;
  sharingManager;
  gson;
  colorPickerManager;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    points: { type: "ListMultimap", anns: ["Getter(AccessLevel.PACKAGE)"] },
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "GroundMarkerConfig", anns: ["Inject"] },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "GroundMarkerOverlay", anns: ["Inject"], ctor: () => GroundMarkerOverlay },
    minimapOverlay: { type: "GroundMarkerMinimapOverlay", anns: ["Inject"], ctor: () => GroundMarkerMinimapOverlay },
    chatboxPanelManager: { type: "ChatboxPanelManager", anns: ["Inject"], ctor: () => ChatboxPanelManager },
    eventBus: { type: "EventBus", anns: ["Inject"], ctor: () => EventBus },
    sharingManager: { type: "GroundMarkerSharingManager", anns: ["Inject"], ctor: () => GroundMarkerSharingManager },
    gson: { type: "Gson", anns: ["Inject"] },
    colorPickerManager: { type: "ColorPickerManager", anns: ["Inject"], ctor: () => ColorPickerManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (GroundMarkerPlugin.__clinitDone) return;
    GroundMarkerPlugin.__clinitDone = true;
  }

  savePoints(regionId, points) {
    if (((points == null) || __isEmpty(points)))
    {
      this.configManager.unsetConfiguration(GroundMarkerPlugin.CONFIG_GROUP, (GroundMarkerPlugin.REGION_PREFIX + regionId));
      return;
    }
    let json = this.gson.toJson(points);
    this.configManager.setConfiguration(GroundMarkerPlugin.CONFIG_GROUP, (GroundMarkerPlugin.REGION_PREFIX + regionId), json);
  }

  getPoints(regionId) {
    let json = this.configManager.getConfiguration(GroundMarkerPlugin.CONFIG_GROUP, (GroundMarkerPlugin.REGION_PREFIX + regionId));
    if (Strings.isNullOrEmpty(json))
    {
      return Collections.emptyList();
    }
    return this.gson.fromJson(json, new TypeToken().getType());
  }

  provideConfig(configManager) {
    return configManager.getConfig((GroundMarkerConfig).class);
  }

  loadPoints(...__args) {
    if (__args.length === 0) {
      return this.loadPoints$0(...__args);
    }
    if (__args.length === 1) {
      return this.loadPoints$1(...__args);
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
    this.points.removeAll(wv);
    let regions = wv.getMapRegions();
    if ((regions == null))
    {
      return;
    }
    for (const regionId of regions)
    {
      GroundMarkerPlugin.log.debug("Loading points for region {}", regionId);
      let regionPoints = this.getPoints(regionId);
      let colorTileMarkers = this.translateToColorTileMarker(wv, regionPoints);
      this.points.putAll(wv, colorTileMarkers);
    }
  }

  translateToColorTileMarker(wv, points) {
    if (__isEmpty(points))
    {
      return Collections.emptyList();
    }
    return points.stream().map((point) => new ColorTileMarker(WorldPoint.fromRegion(point.getRegionId(), point.getRegionX(), point.getRegionY(), point.getZ()), point.getColor(), point.getLabel())).flatMap((colorTile) => {
      let localWorldPoints = WorldPoint.toLocalInstance(wv, colorTile.getWorldPoint());
      return localWorldPoints.stream().map((wp) => new ColorTileMarker(wp, colorTile.getColor(), colorTile.getLabel()));
}).collect(Collectors.toList());
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.overlayManager.add(this.minimapOverlay);
    if (this.config.showImportExport())
    {
      this.sharingManager.addImportExportMenuOptions();
      this.sharingManager.addClearMenuOption();
    }
    this.loadPoints();
    this.eventBus.register(this.sharingManager);
  }

  shutDown() {
    this.eventBus.unregister(this.sharingManager);
    this.overlayManager.remove(this.overlay);
    this.overlayManager.remove(this.minimapOverlay);
    this.sharingManager.removeMenuOptions();
    this.points.clear();
  }

  onProfileChanged(profileChanged) {
    this.loadPoints();
  }

  onWorldViewLoaded(event) {
    this.loadPoints(event.getWorldView());
  }

  onWorldViewUnloaded(event) {
    this.points.removeAll(event.getWorldView());
  }

  onMenuEntryAdded(event) {
    let menuAction = event.getMenuEntry().getType();
    let hotKeyPressed = this.client.isKeyPressed(KeyCode.KC_SHIFT);
    if ((hotKeyPressed && ((menuAction == MenuAction.WALK) || (menuAction == MenuAction.SET_HEADING))))
    {
      let worldId = event.getMenuEntry().getWorldViewId();
      let wv = this.client.getWorldView(worldId);
      if ((wv == null))
      {
        return;
      }
      let selectedSceneTile = wv.getSelectedSceneTile();
      if ((selectedSceneTile == null))
      {
        return;
      }
      let worldPoint = WorldPoint.fromLocalInstance(this.client, selectedSceneTile.getLocalLocation());
      let regionId = worldPoint.getRegionID();
      let regionPoints = this.getPoints(regionId);
      let existingOpt = regionPoints.stream().filter((p) => (((p.getRegionX() == worldPoint.getRegionX()) && (p.getRegionY() == worldPoint.getRegionY())) && (p.getZ() == worldPoint.getPlane()))).findFirst();
      this.client.createMenuEntry((-1)).setOption((existingOpt.isPresent() ? "Unmark" : "Mark")).setTarget("Tile").setType(MenuAction.RUNELITE).onClick((e) => this.markTile(worldPoint));
      if (existingOpt.isPresent())
      {
        let existing = existingOpt.get_();
        this.client.createMenuEntry((-2)).setOption("Label").setTarget("Tile").setType(MenuAction.RUNELITE).onClick((e) => this.labelTile(existing));
        let menuColor = this.client.createMenuEntry((-3)).setOption("Color").setTarget("Tile").setType(MenuAction.RUNELITE);
        let submenu = menuColor.createSubMenu();
        if ((regionPoints.size() > 1))
        {
          submenu.createMenuEntry((-1)).setOption("Reset all").setType(MenuAction.RUNELITE).onClick((e) => this.chatboxPanelManager.openTextMenuInput((("Are you sure you want to reset the color of " + regionPoints.size()) + " tiles?")).option("Yes", () => {
            let newPoints = regionPoints.stream().map((p) => new GroundMarkerPoint(p.getRegionId(), p.getRegionX(), p.getRegionY(), p.getZ(), this.config.markerColor(), p.getLabel())).collect(Collectors.toList());
            this.savePoints(regionId, newPoints);
            this.loadPoints();
}).option("No", Runnables.doNothing()).build());
        }
        submenu.createMenuEntry((-1)).setOption("Pick").setType(MenuAction.RUNELITE).onClick((e) => {
          let color = existing.getColor();
          SwingUtilities.invokeLater(() => {
            let colorPicker = this.colorPickerManager.create(this.client, color, "Tile marker color", false);
            colorPicker.setOnClose((c) => this.colorTile(existing, c));
            colorPicker.setVisible(true);
  });
});
        let existingColors = this.points.values().stream().map(__mref(ColorTileMarker, "getColor")).distinct().collect(Collectors.toList());
        for (const color of existingColors)
        {
          if ((!__eq(color, existing.getColor())))
          {
            submenu.createMenuEntry((-1)).setOption(ColorUtil.prependColorTag("Color", color)).setType(MenuAction.RUNELITE).onClick((e) => this.colorTile(existing, color));
          }
        }
      }
    }
  }

  onConfigChanged(event) {
    if ((__eq(event.getGroup(), GroundMarkerConfig.GROUND_MARKER_CONFIG_GROUP) && __eq(event.getKey(), GroundMarkerConfig.SHOW_IMPORT_EXPORT_KEY_NAME)))
    {
      this.sharingManager.removeMenuOptions();
      if (this.config.showImportExport())
      {
        this.sharingManager.addImportExportMenuOptions();
        this.sharingManager.addClearMenuOption();
      }
    }
  }

  markTile(worldPoint) {
    let regionId = worldPoint.getRegionID();
    let point = new GroundMarkerPoint(regionId, worldPoint.getRegionX(), worldPoint.getRegionY(), worldPoint.getPlane(), this.config.markerColor(), null);
    GroundMarkerPlugin.log.debug("Updating point: {} - {}", point, worldPoint);
    let groundMarkerPoints = new ArrayList(this.getPoints(regionId));
    if (groundMarkerPoints.contains(point))
    {
      groundMarkerPoints.remove(point);
    }
    else
    {
      groundMarkerPoints.add(point);
    }
    this.savePoints(regionId, groundMarkerPoints);
    this.loadPoints();
  }

  labelTile(existing) {
    this.chatboxPanelManager.openTextInput("Tile label").value_(Optional.ofNullable(existing.getLabel()).orElse("")).onDone((input) => {
      (input = Strings.emptyToNull(input));
      let newPoint = new GroundMarkerPoint(existing.getRegionId(), existing.getRegionX(), existing.getRegionY(), existing.getZ(), existing.getColor(), input);
      let points = new ArrayList(this.getPoints(existing.getRegionId()));
      points.remove(existing);
      points.add(newPoint);
      this.savePoints(existing.getRegionId(), points);
      this.loadPoints();
}).build();
  }

  colorTile(existing, newColor) {
    let newPoint = new GroundMarkerPoint(existing.getRegionId(), existing.getRegionX(), existing.getRegionY(), existing.getZ(), newColor, existing.getLabel());
    let points = new ArrayList(this.getPoints(existing.getRegionId()));
    points.remove(newPoint);
    points.add(newPoint);
    this.savePoints(existing.getRegionId(), points);
    this.loadPoints();
  }

}

