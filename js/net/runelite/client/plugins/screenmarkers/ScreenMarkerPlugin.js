import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ScreenMarker } from './ScreenMarker.js';
import { ScreenMarkerMouseListener } from './ScreenMarkerMouseListener.js';
import { ScreenMarkerOverlay } from './ScreenMarkerOverlay.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Objects } from '../../../../../../tools/runtime/java/util/Objects.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Stream } from '../../../../../../tools/runtime/java/util/stream/Stream.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ProfileChanged } from '../../events/ProfileChanged.js';
import { MouseManager } from '../../input/MouseManager.js';
import { Plugin } from '../Plugin.js';
import { ScreenMarkerPluginPanel } from './ui/ScreenMarkerPluginPanel.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { NavigationButton } from '../../ui/NavigationButton.js';
import { ColorPickerManager } from '../../ui/components/colorpicker/ColorPickerManager.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ScreenMarkerCreationOverlay } from './ScreenMarkerCreationOverlay.js';
import { ScreenMarkerWidgetHighlightOverlay } from './ScreenMarkerWidgetHighlightOverlay.js';

export class ScreenMarkerPlugin extends Plugin {
  static __f_PLUGIN_NAME_done = false;
  static get PLUGIN_NAME() {
    if (!ScreenMarkerPlugin.__f_PLUGIN_NAME_done) { ScreenMarkerPlugin.__f_PLUGIN_NAME_done = true; ScreenMarkerPlugin.__f_PLUGIN_NAME = "Screen Markers"; }
    return ScreenMarkerPlugin.__f_PLUGIN_NAME;
  }
  static set PLUGIN_NAME(v) { ScreenMarkerPlugin.__f_PLUGIN_NAME = v; ScreenMarkerPlugin.__f_PLUGIN_NAME_done = true; }
  static __f_CONFIG_GROUP_done = false;
  static get CONFIG_GROUP() {
    if (!ScreenMarkerPlugin.__f_CONFIG_GROUP_done) { ScreenMarkerPlugin.__f_CONFIG_GROUP_done = true; ScreenMarkerPlugin.__f_CONFIG_GROUP = "screenmarkers"; }
    return ScreenMarkerPlugin.__f_CONFIG_GROUP;
  }
  static set CONFIG_GROUP(v) { ScreenMarkerPlugin.__f_CONFIG_GROUP = v; ScreenMarkerPlugin.__f_CONFIG_GROUP_done = true; }
  static __f_CONFIG_KEY_done = false;
  static get CONFIG_KEY() {
    if (!ScreenMarkerPlugin.__f_CONFIG_KEY_done) { ScreenMarkerPlugin.__f_CONFIG_KEY_done = true; ScreenMarkerPlugin.__f_CONFIG_KEY = "markers"; }
    return ScreenMarkerPlugin.__f_CONFIG_KEY;
  }
  static set CONFIG_KEY(v) { ScreenMarkerPlugin.__f_CONFIG_KEY = v; ScreenMarkerPlugin.__f_CONFIG_KEY_done = true; }
  static __f_ICON_FILE_done = false;
  static get ICON_FILE() {
    if (!ScreenMarkerPlugin.__f_ICON_FILE_done) { ScreenMarkerPlugin.__f_ICON_FILE_done = true; ScreenMarkerPlugin.__f_ICON_FILE = "panel_icon.png"; }
    return ScreenMarkerPlugin.__f_ICON_FILE;
  }
  static set ICON_FILE(v) { ScreenMarkerPlugin.__f_ICON_FILE = v; ScreenMarkerPlugin.__f_ICON_FILE_done = true; }
  static __f_DEFAULT_MARKER_NAME_done = false;
  static get DEFAULT_MARKER_NAME() {
    if (!ScreenMarkerPlugin.__f_DEFAULT_MARKER_NAME_done) { ScreenMarkerPlugin.__f_DEFAULT_MARKER_NAME_done = true; ScreenMarkerPlugin.__f_DEFAULT_MARKER_NAME = "Marker"; }
    return ScreenMarkerPlugin.__f_DEFAULT_MARKER_NAME;
  }
  static set DEFAULT_MARKER_NAME(v) { ScreenMarkerPlugin.__f_DEFAULT_MARKER_NAME = v; ScreenMarkerPlugin.__f_DEFAULT_MARKER_NAME_done = true; }
  static __f_DEFAULT_SIZE_done = false;
  static get DEFAULT_SIZE() {
    if (!ScreenMarkerPlugin.__f_DEFAULT_SIZE_done) { ScreenMarkerPlugin.__f_DEFAULT_SIZE_done = true; ScreenMarkerPlugin.__f_DEFAULT_SIZE = new Dimension(2, 2); }
    return ScreenMarkerPlugin.__f_DEFAULT_SIZE;
  }
  static set DEFAULT_SIZE(v) { ScreenMarkerPlugin.__f_DEFAULT_SIZE = v; ScreenMarkerPlugin.__f_DEFAULT_SIZE_done = true; }
  screenMarkers = new ArrayList();
  configManager;
  mouseManager;
  clientToolbar;
  overlayManager;
  overlay;
  gson;
  colorPickerManager;
  widgetHighlight;
  mouseListener;
  pluginPanel;
  navigationButton;
  currentMarker;
  creatingScreenMarker = false;
  drawingScreenMarker = false;
  selectedWidgetBounds = null;
  startLocation = null;

  static __fieldAnns = {
    screenMarkers: { type: "List", anns: ["Getter"], ctor: () => List },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    mouseManager: { type: "MouseManager", anns: ["Inject"], ctor: () => MouseManager },
    clientToolbar: { type: "ClientToolbar", anns: ["Inject"], ctor: () => ClientToolbar },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "ScreenMarkerCreationOverlay", anns: ["Inject"], ctor: () => ScreenMarkerCreationOverlay },
    gson: { type: "Gson", anns: ["Inject"] },
    colorPickerManager: { type: "ColorPickerManager", anns: ["Getter","Inject"], ctor: () => ColorPickerManager },
    widgetHighlight: { type: "ScreenMarkerWidgetHighlightOverlay", anns: ["Inject"], ctor: () => ScreenMarkerWidgetHighlightOverlay },
    currentMarker: { type: "ScreenMarker", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => ScreenMarker },
    creatingScreenMarker: { type: "boolean", anns: ["Getter","Setter"] },
    drawingScreenMarker: { type: "boolean", anns: ["Getter"] },
    selectedWidgetBounds: { type: "Rectangle", anns: ["Getter","Setter"], ctor: () => Rectangle },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScreenMarkerPlugin.__clinitDone) return;
    ScreenMarkerPlugin.__clinitDone = true;
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.overlayManager.add(this.widgetHighlight);
    this.loadConfig(this.configManager.getConfiguration(ScreenMarkerPlugin.CONFIG_GROUP, ScreenMarkerPlugin.CONFIG_KEY)).forEach(__mref(this.screenMarkers, "add"));
    this.screenMarkers.forEach(__mref(this.overlayManager, "add"));
    (this.pluginPanel = new ScreenMarkerPluginPanel(this));
    this.pluginPanel.rebuild();
    let icon = ImageUtil.loadImageResource(getClass(), ScreenMarkerPlugin.ICON_FILE);
    (this.navigationButton = NavigationButton.builder().tooltip(ScreenMarkerPlugin.PLUGIN_NAME).icon(icon).priority(5).panel(this.pluginPanel).build());
    this.clientToolbar.addNavigation(this.navigationButton);
    (this.mouseListener = new ScreenMarkerMouseListener(this));
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.overlayManager.remove(this.widgetHighlight);
    this.overlayManager.removeIf(__mref((ScreenMarkerOverlay).class, "isInstance"));
    this.screenMarkers.clear();
    this.clientToolbar.removeNavigation(this.navigationButton);
    this.setMouseListenerEnabled(false);
    (this.creatingScreenMarker = false);
    (this.drawingScreenMarker = false);
    (this.pluginPanel = null);
    (this.currentMarker = null);
    (this.mouseListener = null);
    (this.navigationButton = null);
    (this.selectedWidgetBounds = null);
  }

  onProfileChanged(profileChanged) {
    this.screenMarkers.clear();
    this.loadConfig(this.configManager.getConfiguration(ScreenMarkerPlugin.CONFIG_GROUP, ScreenMarkerPlugin.CONFIG_KEY)).forEach(__mref(this.screenMarkers, "add"));
    this.overlayManager.removeIf(__mref((ScreenMarkerOverlay).class, "isInstance"));
    this.screenMarkers.forEach(__mref(this.overlayManager, "add"));
    SwingUtilities.invokeLater(__mref(this.pluginPanel, "rebuild"));
  }

  setMouseListenerEnabled(enabled) {
    if (enabled)
    {
      this.mouseManager.registerMouseListener(this.mouseListener);
    }
    else
    {
      this.mouseManager.unregisterMouseListener(this.mouseListener);
    }
  }

  startCreation(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof Point) return this.startCreation$1(...__args);
    }
    if (__args.length === 2) {
      if (__args[0] instanceof Point && __args[1] instanceof Dimension) return this.startCreation$2(...__args);
    }
  }

  startCreation$1(location) {
    this.startCreation(location, ScreenMarkerPlugin.DEFAULT_SIZE);
    if ((this.selectedWidgetBounds == null))
    {
      (this.drawingScreenMarker = true);
    }
  }

  startCreation$2(location, size) {
    (this.currentMarker = new ScreenMarker(Instant.now().toEpochMilli(), ((ScreenMarkerPlugin.DEFAULT_MARKER_NAME + " ") + (this.screenMarkers.size() + 1)), ScreenMarkerPluginPanel.SELECTED_BORDER_THICKNESS, ScreenMarkerPluginPanel.SELECTED_COLOR, ScreenMarkerPluginPanel.SELECTED_FILL_COLOR, true, false));
    (this.startLocation = location);
    this.overlay.setPreferredLocation(location);
    this.overlay.setPreferredSize(size);
  }

  finishCreation(aborted) {
    let marker = this.currentMarker;
    if (((!aborted) && (marker != null)))
    {
      let screenMarkerOverlay = new ScreenMarkerOverlay(marker);
      screenMarkerOverlay.setPreferredLocation(this.overlay.getBounds().getLocation());
      screenMarkerOverlay.setPreferredSize(this.overlay.getBounds().getSize());
      this.screenMarkers.add(screenMarkerOverlay);
      this.overlayManager.saveOverlay(screenMarkerOverlay);
      this.overlayManager.add(screenMarkerOverlay);
      this.pluginPanel.rebuild();
      this.updateConfig();
    }
    (this.creatingScreenMarker = false);
    (this.drawingScreenMarker = false);
    (this.selectedWidgetBounds = null);
    (this.startLocation = null);
    (this.currentMarker = null);
    this.setMouseListenerEnabled(false);
    this.pluginPanel.setCreation(false);
  }

  completeSelection() {
    this.pluginPanel.getCreationPanel().unlockConfirm();
  }

  deleteMarker(marker) {
    this.screenMarkers.remove(marker);
    this.overlayManager.remove(marker);
    this.overlayManager.resetOverlay(marker);
    this.pluginPanel.rebuild();
    this.updateConfig();
  }

  resizeMarker(point) {
    (this.drawingScreenMarker = true);
    let bounds = new Rectangle(this.startLocation);
    bounds.add(point);
    this.overlay.setPreferredLocation(bounds.getLocation());
    this.overlay.setPreferredSize(bounds.getSize());
  }

  updateConfig() {
    if (__isEmpty(this.screenMarkers))
    {
      this.configManager.unsetConfiguration(ScreenMarkerPlugin.CONFIG_GROUP, ScreenMarkerPlugin.CONFIG_KEY);
      return;
    }
    let json = this.gson.toJson(this.screenMarkers.stream().map(__mref(ScreenMarkerOverlay, "getMarker")).collect(Collectors.toList()));
    this.configManager.setConfiguration(ScreenMarkerPlugin.CONFIG_GROUP, ScreenMarkerPlugin.CONFIG_KEY, json);
  }

  loadConfig(json) {
    if (Strings.isNullOrEmpty(json))
    {
      return Stream.empty();
    }
    let screenMarkerData = this.gson.fromJson(json, new TypeToken().getType());
    return screenMarkerData.stream().filter(__mref(Objects, "nonNull")).map(__mref(ScreenMarkerOverlay, "new"));
  }

}

