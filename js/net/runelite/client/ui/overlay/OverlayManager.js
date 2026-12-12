import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Overlay } from './Overlay.js';
import { OverlayLayer } from './OverlayLayer.js';
import { OverlayOrigin } from './OverlayOrigin.js';
import { OverlayOriginX } from './OverlayOriginX.js';
import { OverlayOriginY } from './OverlayOriginY.js';
import { OverlayPosition } from './OverlayPosition.js';
import { WidgetOverlays } from './WidgetOverlay.js';
import { MoreObjects } from '../../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { ArrayListMultimap } from '../../../../../../tools/runtime/com/google/common/collect/ArrayListMultimap.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { Comparator } from '../../../../../../tools/runtime/java/util/Comparator.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { Menu } from '../../../api/Menu.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { RuneLiteConfig } from '../../config/RuneLiteConfig.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ProfileChanged } from '../../events/ProfileChanged.js';
import { TooltipOverlay } from './tooltip/TooltipOverlay.js';
import { WorldMapOverlay } from './worldmap/WorldMapOverlay.js';
import { Float } from '../../../../../../tools/runtime/java/lang/Float.js';
import { IllegalStateException } from '../../../../../../tools/runtime/java/lang/IllegalStateException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { OverlayPanel } from './OverlayPanel.js';
import { SnapCorner } from './SnapCorner.js';
import { SnapCorners } from './SnapCorners.js';
import { WidgetItemOverlay } from './WidgetItemOverlay.js';

export class OverlayManager {
  static __f_OPTION_CONFIGURE_done = false;
  static get OPTION_CONFIGURE() {
    if (!OverlayManager.__f_OPTION_CONFIGURE_done) { OverlayManager.__f_OPTION_CONFIGURE_done = true; OverlayManager.__f_OPTION_CONFIGURE = "Configure"; }
    return OverlayManager.__f_OPTION_CONFIGURE;
  }
  static set OPTION_CONFIGURE(v) { OverlayManager.__f_OPTION_CONFIGURE = v; OverlayManager.__f_OPTION_CONFIGURE_done = true; }
  static __f_OVERLAY_CONFIG_PREFERRED_LOCATION_done = false;
  static get OVERLAY_CONFIG_PREFERRED_LOCATION() {
    if (!OverlayManager.__f_OVERLAY_CONFIG_PREFERRED_LOCATION_done) { OverlayManager.__f_OVERLAY_CONFIG_PREFERRED_LOCATION_done = true; OverlayManager.__f_OVERLAY_CONFIG_PREFERRED_LOCATION = "_preferredLocation"; }
    return OverlayManager.__f_OVERLAY_CONFIG_PREFERRED_LOCATION;
  }
  static set OVERLAY_CONFIG_PREFERRED_LOCATION(v) { OverlayManager.__f_OVERLAY_CONFIG_PREFERRED_LOCATION = v; OverlayManager.__f_OVERLAY_CONFIG_PREFERRED_LOCATION_done = true; }
  static __f_OVERLAY_CONFIG_PREFERRED_POSITION_done = false;
  static get OVERLAY_CONFIG_PREFERRED_POSITION() {
    if (!OverlayManager.__f_OVERLAY_CONFIG_PREFERRED_POSITION_done) { OverlayManager.__f_OVERLAY_CONFIG_PREFERRED_POSITION_done = true; OverlayManager.__f_OVERLAY_CONFIG_PREFERRED_POSITION = "_preferredPosition"; }
    return OverlayManager.__f_OVERLAY_CONFIG_PREFERRED_POSITION;
  }
  static set OVERLAY_CONFIG_PREFERRED_POSITION(v) { OverlayManager.__f_OVERLAY_CONFIG_PREFERRED_POSITION = v; OverlayManager.__f_OVERLAY_CONFIG_PREFERRED_POSITION_done = true; }
  static __f_OVERLAY_CONFIG_ORIGIN_done = false;
  static get OVERLAY_CONFIG_ORIGIN() {
    if (!OverlayManager.__f_OVERLAY_CONFIG_ORIGIN_done) { OverlayManager.__f_OVERLAY_CONFIG_ORIGIN_done = true; OverlayManager.__f_OVERLAY_CONFIG_ORIGIN = "_origin"; }
    return OverlayManager.__f_OVERLAY_CONFIG_ORIGIN;
  }
  static set OVERLAY_CONFIG_ORIGIN(v) { OverlayManager.__f_OVERLAY_CONFIG_ORIGIN = v; OverlayManager.__f_OVERLAY_CONFIG_ORIGIN_done = true; }
  static __f_OVERLAY_CONFIG_ORIGIN_X_done = false;
  static get OVERLAY_CONFIG_ORIGIN_X() {
    if (!OverlayManager.__f_OVERLAY_CONFIG_ORIGIN_X_done) { OverlayManager.__f_OVERLAY_CONFIG_ORIGIN_X_done = true; OverlayManager.__f_OVERLAY_CONFIG_ORIGIN_X = "_originX"; }
    return OverlayManager.__f_OVERLAY_CONFIG_ORIGIN_X;
  }
  static set OVERLAY_CONFIG_ORIGIN_X(v) { OverlayManager.__f_OVERLAY_CONFIG_ORIGIN_X = v; OverlayManager.__f_OVERLAY_CONFIG_ORIGIN_X_done = true; }
  static __f_OVERLAY_CONFIG_ORIGIN_Y_done = false;
  static get OVERLAY_CONFIG_ORIGIN_Y() {
    if (!OverlayManager.__f_OVERLAY_CONFIG_ORIGIN_Y_done) { OverlayManager.__f_OVERLAY_CONFIG_ORIGIN_Y_done = true; OverlayManager.__f_OVERLAY_CONFIG_ORIGIN_Y = "_originY"; }
    return OverlayManager.__f_OVERLAY_CONFIG_ORIGIN_Y;
  }
  static set OVERLAY_CONFIG_ORIGIN_Y(v) { OverlayManager.__f_OVERLAY_CONFIG_ORIGIN_Y = v; OverlayManager.__f_OVERLAY_CONFIG_ORIGIN_Y_done = true; }
  static __f_OVERLAY_CONFIG_PREFERRED_SIZE_done = false;
  static get OVERLAY_CONFIG_PREFERRED_SIZE() {
    if (!OverlayManager.__f_OVERLAY_CONFIG_PREFERRED_SIZE_done) { OverlayManager.__f_OVERLAY_CONFIG_PREFERRED_SIZE_done = true; OverlayManager.__f_OVERLAY_CONFIG_PREFERRED_SIZE = "_preferredSize"; }
    return OverlayManager.__f_OVERLAY_CONFIG_PREFERRED_SIZE;
  }
  static set OVERLAY_CONFIG_PREFERRED_SIZE(v) { OverlayManager.__f_OVERLAY_CONFIG_PREFERRED_SIZE = v; OverlayManager.__f_OVERLAY_CONFIG_PREFERRED_SIZE_done = true; }
  static __f_RUNELITE_CONFIG_GROUP_NAME_done = false;
  static get RUNELITE_CONFIG_GROUP_NAME() {
    if (!OverlayManager.__f_RUNELITE_CONFIG_GROUP_NAME_done) { OverlayManager.__f_RUNELITE_CONFIG_GROUP_NAME_done = true; OverlayManager.__f_RUNELITE_CONFIG_GROUP_NAME = (RuneLiteConfig).class.getAnnotation((ConfigGroup).class).value_(); }
    return OverlayManager.__f_RUNELITE_CONFIG_GROUP_NAME;
  }
  static set RUNELITE_CONFIG_GROUP_NAME(v) { OverlayManager.__f_RUNELITE_CONFIG_GROUP_NAME = v; OverlayManager.__f_RUNELITE_CONFIG_GROUP_NAME_done = true; }
  static __f_OVERLAY_COMPARATOR_done = false;
  static get OVERLAY_COMPARATOR() {
    if (!OverlayManager.__f_OVERLAY_COMPARATOR_done) { OverlayManager.__f_OVERLAY_COMPARATOR_done = true; OverlayManager.__f_OVERLAY_COMPARATOR = (a, b) => {
    let aPos = MoreObjects.firstNonNull(a.getPreferredPosition(), a.getPosition());
    let bPos = MoreObjects.firstNonNull(b.getPreferredPosition(), b.getPosition());
    if ((aPos != bPos))
    {
      return __cmp(aPos, bPos);
    }
    return (((aPos == OverlayPosition.DYNAMIC) || (aPos == OverlayPosition.DETACHED)) ? Float.compare(a.getPriority(), b.getPriority()) : Float.compare(b.getPriority(), a.getPriority()));
}; }
    return OverlayManager.__f_OVERLAY_COMPARATOR;
  }
  static set OVERLAY_COMPARATOR(v) { OverlayManager.__f_OVERLAY_COMPARATOR = v; OverlayManager.__f_OVERLAY_COMPARATOR_done = true; }
  overlays = new ArrayList();
  widgetItems = Collections.emptyList();
  overlayMap = ArrayListMultimap.create();
  configManager;
  runeLiteConfig;
  client;
  chatMessageManager;
  snapCorners;
  tooltipOverlay;
  worldMapOverlay;
  widgetOverlays;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    overlays: { type: "List", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => List },
    widgetItems: { type: "Collection", anns: ["Getter","Setter"], ctor: () => Collection },
  };

  static __ctorParams = {
    7: [{ type: "ConfigManager", ctor: () => ConfigManager }, { type: "RuneLiteConfig" }, { type: "Client" }, { type: "ChatMessageManager", ctor: () => ChatMessageManager }, { type: "SnapCorners", ctor: () => SnapCorners }, { type: "TooltipOverlay", ctor: () => TooltipOverlay }, { type: "WorldMapOverlay", ctor: () => WorldMapOverlay }],
  };

  constructor(configManager, runeLiteConfig, client, chatMessageManager, snapCorners, tooltipOverlay, worldMapOverlay) {
    (this.configManager = configManager);
    (this.runeLiteConfig = runeLiteConfig);
    (this.client = client);
    (this.chatMessageManager = chatMessageManager);
    (this.snapCorners = snapCorners);
    (this.tooltipOverlay = tooltipOverlay);
    (this.worldMapOverlay = worldMapOverlay);
    (this.widgetOverlays = new WidgetOverlays(client, this, snapCorners));
  }

  static __clinitDone = false;
  static __clinit() {
    if (OverlayManager.__clinitDone) return;
    OverlayManager.__clinitDone = true;
  }

  init() {
    this.widgetOverlays.createOverlays().forEach(__mref(this, "add"));
    this.add(this.worldMapOverlay);
    this.add(this.tooltipOverlay);
    this.snapCorners.getSnapCorners().forEach(__mref(this.snapCorners, "loadSnapcorner"));
  }

  onConfigChanged(event) {
    if (((!__eq(RuneLiteConfig.GROUP_NAME, event.getGroup())) || (!__eq("overlayBackgroundColor", event.getKey()))))
    {
      return;
    }
    this.overlays.forEach(__mref(this, "updateOverlayConfig"));
  }

  onProfileChanged(event) {
    {
      this.overlays.forEach((o) => {
        this.loadOverlay(o);
        o.revalidate();
});
      for (const s of this.snapCorners.getSnapCorners())
      {
        this.snapCorners.loadSnapcorner(s);
      }
    }
    this.rebuildOverlayLayers();
  }

  getLayer(layer) {
    return Collections.unmodifiableCollection(this.overlayMap.get_(layer));
  }

  getForInterface(interfaceId) {
    return Collections.unmodifiableCollection(this.overlayMap.get_(((interfaceId << 16) | 65535)));
  }

  getForLayer(layerId) {
    return Collections.unmodifiableCollection(this.overlayMap.get_(layerId));
  }

  add(overlay) {
    if (this.overlays.contains(overlay))
    {
      return false;
    }
    this.overlays.add(overlay);
    this.loadOverlay(overlay);
    this.updateOverlayConfig(overlay);
    if ((overlay instanceof WidgetItemOverlay))
    {
      overlay.setOverlayManager(this);
    }
    this.rebuildOverlayLayers();
    return true;
  }

  remove(overlay) {
    let remove = this.overlays.remove(overlay);
    if (remove)
    {
      this.rebuildOverlayLayers();
    }
    return remove;
  }

  removeIf(filter) {
    let removeIf = this.overlays.removeIf(filter);
    if (removeIf)
    {
      this.rebuildOverlayLayers();
    }
    return removeIf;
  }

  anyMatch(filter) {
    return this.overlays.stream().anyMatch(filter);
  }

  clear() {
    this.overlays.clear();
    this.rebuildOverlayLayers();
  }

  saveOverlay(overlay) {
    OverlayManager.log.debug("Saving overlay {} origin: {} x: {} y: {}", overlay.getName(), overlay.getOrigin(), overlay.getOriginX(), overlay.getOriginY());
    this.saveOverlayPosition(overlay);
    this.saveOverlaySize(overlay);
    this.saveOverlayLocation(overlay);
    this.rebuildOverlayLayers();
  }

  resetOverlay(overlay) {
    overlay.reset();
    this.saveOverlay(overlay);
    this.overlays.forEach(__mref(Overlay, "revalidate"));
  }

  rebuildOverlayLayers() {
    let overlayMap = ArrayListMultimap.create();
    for (const overlay of this.overlays)
    {
      let layer = overlay.getLayer();
      if (((overlay.getPreferredLocation() != null) && (overlay.getPreferredPosition() == null)))
      {
        if (((layer == OverlayLayer.UNDER_WIDGETS) && (!(overlay instanceof WidgetOverlays.WidgetOverlay))))
        {
          (layer = OverlayLayer.ABOVE_WIDGETS);
        }
      }
      switch (layer) {
        case (typeof ABOVE_SCENE === 'undefined' ? null : ABOVE_SCENE):
        case (typeof UNDER_WIDGETS === 'undefined' ? null : UNDER_WIDGETS):
        case (typeof ALWAYS_ON_TOP === 'undefined' ? null : ALWAYS_ON_TOP):
        case (typeof ABOVE_WIDGETS === 'undefined' ? null : ABOVE_WIDGETS):
      }
      for (const drawHook of overlay.getDrawHooks())
      {
        overlayMap.put(drawHook, overlay);
      }
    }
    for (const key of overlayMap.keys())
    {
      overlayMap.get_(key).sort(OverlayManager.OVERLAY_COMPARATOR);
    }
    (this.overlayMap = overlayMap);
  }

  computeOverlayOrigins(overlay, x, y, w, h) {
    let canvasDimensions = this.client.getRealDimensions();
    let originX = OverlayOriginX.LEFT;
    if (((x + (Math.trunc(w / 2))) > (canvasDimensions.width * 0.55)))
    {
      (originX = OverlayOriginX.RIGHT);
    }
    else
    if (((x + (Math.trunc(w / 2))) >= (canvasDimensions.width * 0.45)))
    {
      (originX = OverlayOriginX.CENTER);
    }
    let originY = OverlayOriginY.TOP;
    if (((y + (Math.trunc(h / 2))) > (canvasDimensions.height * 0.55)))
    {
      (originY = OverlayOriginY.BOTTOM);
    }
    else
    if (((y + (Math.trunc(h / 2))) > (canvasDimensions.height * 0.45)))
    {
      (originY = OverlayOriginY.CENTER);
    }
    overlay.setOriginX(originX);
    overlay.setOriginY(originY);
  }

  loadOverlay(overlay) {
    let location = this.loadOverlayLocation(overlay);
    let size = this.loadOverlaySize(overlay);
    let position = this.loadOverlayPosition(overlay);
    if (overlay.isMovable())
    {
      let originMode = this.loadOverlayOrigin(overlay);
      let originX = this.loadOverlayOriginX(overlay);
      let originY = this.loadOverlayOriginY(overlay);
      if (((((location != null) && (originMode != null)) && (originX != null)) && (originY != null)))
      {
        overlay.setOrigin(originMode);
        overlay.setOriginX(originX);
        overlay.setOriginY(originY);
      }
      overlay.setPreferredLocation(location);
    }
    else
    if ((location != null))
    {
      OverlayManager.log.info("Resetting preferred location of non-movable overlay {} (class {})", overlay.getName(), overlay.getClass().getName());
      overlay.setPreferredLocation(null);
      overlay.setOrigin(OverlayOrigin.AUTO);
      overlay.setOriginX(OverlayOriginX.LEFT);
      overlay.setOriginY(OverlayOriginY.TOP);
      this.saveOverlayLocation(overlay);
    }
    overlay.setPreferredSize(size);
    if (overlay.isSnappable())
    {
      overlay.setPreferredPosition(position);
    }
    else
    if ((position != null))
    {
      OverlayManager.log.info("Resetting preferred position of non-snappable overlay {} (class {})", overlay.getName(), overlay.getClass().getName());
      overlay.setPreferredPosition(null);
      this.saveOverlayPosition(overlay);
    }
  }

  updateOverlayConfig(overlay) {
    if ((overlay instanceof OverlayPanel))
    {
      overlay.setPreferredColor(this.runeLiteConfig.overlayBackgroundColor());
    }
  }

  getHudContainer() {
    if (this.client.isResized())
    {
      if ((this.client.getTopLevelInterfaceId() == InterfaceID.TOPLEVEL_PRE_EOC))
      {
        return this.client.getWidget(InterfaceID.ToplevelPreEoc.HUD_CONTAINER_FRONT);
      }
      else
      {
        return this.client.getWidget(InterfaceID.ToplevelOsrsStretch.HUD_CONTAINER_FRONT);
      }
    }
    return this.client.getWidget(InterfaceID.Toplevel.OVERLAY_HUD);
  }

  getChatContainer() {
    if (this.client.isResized())
    {
      if ((this.client.getTopLevelInterfaceId() == InterfaceID.TOPLEVEL_PRE_EOC))
      {
        return this.client.getWidget(InterfaceID.ToplevelPreEoc.CHAT_CONTAINER);
      }
      else
      {
        return this.client.getWidget(InterfaceID.ToplevelOsrsStretch.CHAT_CONTAINER);
      }
    }
    return this.client.getWidget(InterfaceID.Toplevel.CHAT_CONTAINER);
  }

  getChatbox() {
    return this.client.getWidget(InterfaceID.Chatbox.CHATAREA);
  }

  static bounds(w) {
    OverlayManager.__clinit();
    return ((w != null) ? w.getBounds() : new Rectangle());
  }

  convertOriginToAbsolute(p, originX, originY, out) {
    let d = this.client.getRealDimensions();
    let h = OverlayManager.bounds(this.getHudContainer());
    let c = OverlayManager.bounds(this.getChatContainer());
    let ax;
    switch (originX) {
      case (typeof LEFT === 'undefined' ? null : LEFT):
      case (typeof RIGHT === 'undefined' ? null : RIGHT):
      case (typeof CENTER === 'undefined' ? null : CENTER):
      case (typeof HUD_CONTAINER_LEFT === 'undefined' ? null : HUD_CONTAINER_LEFT):
      case (typeof HUD_CONTAINER_CENTER === 'undefined' ? null : HUD_CONTAINER_CENTER):
      case (typeof HUD_CONTAINER_RIGHT === 'undefined' ? null : HUD_CONTAINER_RIGHT):
      case (typeof CHATBOX_LEFT === 'undefined' ? null : CHATBOX_LEFT):
      case (typeof CHATBOX_RIGHT === 'undefined' ? null : CHATBOX_RIGHT):
      default:
    }
    let ay;
    switch (originY) {
      case (typeof TOP === 'undefined' ? null : TOP):
      case (typeof BOTTOM === 'undefined' ? null : BOTTOM):
      case (typeof CENTER === 'undefined' ? null : CENTER):
      case (typeof HUD_CONTAINER_TOP === 'undefined' ? null : HUD_CONTAINER_TOP):
      case (typeof HUD_CONTAINER_BOTTOM === 'undefined' ? null : HUD_CONTAINER_BOTTOM):
      case (typeof CHATBOX_TOP === 'undefined' ? null : CHATBOX_TOP):
      default:
    }
    out.setLocation(ax, ay);
  }

  computeAbsolutePosition(origin, originX, originY, op, out) {
    if (((origin != OverlayOrigin.AUTO) && (origin != OverlayOrigin.MANUAL)))
    {
      let w = origin.getWidget(this.client);
      let wx;
      let wy;
      if ((w != null))
      {
        let wp = w.getCanvasLocation();
        (wx = wp.getX());
        (wy = wp.getY());
        origin.coord.setLocation(wx, wy);
      }
      else
      {
        (wx = origin.coord.x);
        (wy = origin.coord.y);
      }
      out.setLocation((wx + op.x), (wy + op.y));
    }
    else
    {
      this.convertOriginToAbsolute(op, originX, originY, out);
    }
  }

  convertAbsoluteToOrigin(p, originX, originY) {
    let d = this.client.getRealDimensions();
    let h = OverlayManager.bounds(this.getHudContainer());
    let c = OverlayManager.bounds(this.getChatContainer());
    let ox;
    switch (originX) {
      case (typeof LEFT === 'undefined' ? null : LEFT):
      case (typeof RIGHT === 'undefined' ? null : RIGHT):
      case (typeof CENTER === 'undefined' ? null : CENTER):
      case (typeof HUD_CONTAINER_LEFT === 'undefined' ? null : HUD_CONTAINER_LEFT):
      case (typeof HUD_CONTAINER_CENTER === 'undefined' ? null : HUD_CONTAINER_CENTER):
      case (typeof HUD_CONTAINER_RIGHT === 'undefined' ? null : HUD_CONTAINER_RIGHT):
      case (typeof CHATBOX_LEFT === 'undefined' ? null : CHATBOX_LEFT):
      case (typeof CHATBOX_RIGHT === 'undefined' ? null : CHATBOX_RIGHT):
      default:
    }
    let oy;
    switch (originY) {
      case (typeof TOP === 'undefined' ? null : TOP):
      case (typeof BOTTOM === 'undefined' ? null : BOTTOM):
      case (typeof CENTER === 'undefined' ? null : CENTER):
      case (typeof HUD_CONTAINER_TOP === 'undefined' ? null : HUD_CONTAINER_TOP):
      case (typeof HUD_CONTAINER_BOTTOM === 'undefined' ? null : HUD_CONTAINER_BOTTOM):
      case (typeof CHATBOX_TOP === 'undefined' ? null : CHATBOX_TOP):
      default:
    }
    return new Point(ox, oy);
  }

  computeOriginPosition(absPosition, origin, originX, originY) {
    if (((origin != OverlayOrigin.AUTO) && (origin != OverlayOrigin.MANUAL)))
    {
      let w = origin.getWidget(this.client);
      let wx;
      let wy;
      if ((w != null))
      {
        let wp = w.getCanvasLocation();
        (wx = wp.getX());
        (wy = wp.getY());
      }
      else
      {
        (wx = origin.coord.x);
        (wy = origin.coord.y);
      }
      return new Point((absPosition.x - wx), (absPosition.y - wy));
    }
    else
    {
      return this.convertAbsoluteToOrigin(absPosition, originX, originY);
    }
  }

  saveOverlayLocation(overlay) {
    let key = (overlay.getName() + OverlayManager.OVERLAY_CONFIG_PREFERRED_LOCATION);
    if ((overlay.getPreferredLocation() != null))
    {
      this.configManager.setConfiguration(OverlayManager.RUNELITE_CONFIG_GROUP_NAME, key, overlay.getPreferredLocation());
      this.configManager.setConfiguration(OverlayManager.RUNELITE_CONFIG_GROUP_NAME, (overlay.getName() + OverlayManager.OVERLAY_CONFIG_ORIGIN), overlay.getOrigin());
      this.configManager.setConfiguration(OverlayManager.RUNELITE_CONFIG_GROUP_NAME, (overlay.getName() + OverlayManager.OVERLAY_CONFIG_ORIGIN_X), overlay.getOriginX());
      this.configManager.setConfiguration(OverlayManager.RUNELITE_CONFIG_GROUP_NAME, (overlay.getName() + OverlayManager.OVERLAY_CONFIG_ORIGIN_Y), overlay.getOriginY());
    }
    else
    {
      this.configManager.unsetConfiguration(OverlayManager.RUNELITE_CONFIG_GROUP_NAME, key);
      this.configManager.unsetConfiguration(OverlayManager.RUNELITE_CONFIG_GROUP_NAME, (overlay.getName() + OverlayManager.OVERLAY_CONFIG_ORIGIN));
      this.configManager.unsetConfiguration(OverlayManager.RUNELITE_CONFIG_GROUP_NAME, (overlay.getName() + OverlayManager.OVERLAY_CONFIG_ORIGIN_X));
      this.configManager.unsetConfiguration(OverlayManager.RUNELITE_CONFIG_GROUP_NAME, (overlay.getName() + OverlayManager.OVERLAY_CONFIG_ORIGIN_Y));
    }
  }

  saveOverlaySize(overlay) {
    let key = (overlay.getName() + OverlayManager.OVERLAY_CONFIG_PREFERRED_SIZE);
    if ((overlay.getPreferredSize() != null))
    {
      this.configManager.setConfiguration(OverlayManager.RUNELITE_CONFIG_GROUP_NAME, key, overlay.getPreferredSize());
    }
    else
    {
      this.configManager.unsetConfiguration(OverlayManager.RUNELITE_CONFIG_GROUP_NAME, key);
    }
  }

  saveOverlayPosition(overlay) {
    let key = (overlay.getName() + OverlayManager.OVERLAY_CONFIG_PREFERRED_POSITION);
    if ((overlay.getPreferredPosition() != null))
    {
      this.configManager.setConfiguration(OverlayManager.RUNELITE_CONFIG_GROUP_NAME, key, overlay.getPreferredPosition());
    }
    else
    {
      this.configManager.unsetConfiguration(OverlayManager.RUNELITE_CONFIG_GROUP_NAME, key);
    }
  }

  loadOverlayLocation(overlay) {
    let key = (overlay.getName() + OverlayManager.OVERLAY_CONFIG_PREFERRED_LOCATION);
    return this.configManager.getConfiguration(OverlayManager.RUNELITE_CONFIG_GROUP_NAME, key, (Point).class);
  }

  loadOverlaySize(overlay) {
    let key = (overlay.getName() + OverlayManager.OVERLAY_CONFIG_PREFERRED_SIZE);
    return this.configManager.getConfiguration(OverlayManager.RUNELITE_CONFIG_GROUP_NAME, key, (Dimension).class);
  }

  loadOverlayPosition(overlay) {
    let locationKey = (overlay.getName() + OverlayManager.OVERLAY_CONFIG_PREFERRED_POSITION);
    return this.configManager.getConfiguration(OverlayManager.RUNELITE_CONFIG_GROUP_NAME, locationKey, (OverlayPosition).class);
  }

  loadOverlayOrigin(overlay) {
    return this.configManager.getConfiguration(OverlayManager.RUNELITE_CONFIG_GROUP_NAME, (overlay.getName() + OverlayManager.OVERLAY_CONFIG_ORIGIN), (OverlayOrigin).class);
  }

  loadOverlayOriginX(overlay) {
    return this.configManager.getConfiguration(OverlayManager.RUNELITE_CONFIG_GROUP_NAME, (overlay.getName() + OverlayManager.OVERLAY_CONFIG_ORIGIN_X), (OverlayOriginX).class);
  }

  loadOverlayOriginY(overlay) {
    return this.configManager.getConfiguration(OverlayManager.RUNELITE_CONFIG_GROUP_NAME, (overlay.getName() + OverlayManager.OVERLAY_CONFIG_ORIGIN_Y), (OverlayOriginY).class);
  }

  addOriginMenu(overlay) {
    let menu = this.client.getMenu();
    let sub = menu.createMenuEntry(1).setType(MenuAction.RUNELITE_OVERLAY).setOption(((overlay instanceof WidgetOverlays.WidgetOverlay) ? "Interface Origin" : "Overlay Origin")).createSubMenu();
    let opts = ["Top left", "Top center", "Top right", "Bottom left", "Bottom center", "Bottom right"];
    let originX = [OverlayOriginX.LEFT, OverlayOriginX.CENTER, OverlayOriginX.RIGHT, OverlayOriginX.LEFT, OverlayOriginX.CENTER, OverlayOriginX.RIGHT];
    let originY = [OverlayOriginY.TOP, OverlayOriginY.TOP, OverlayOriginY.TOP, OverlayOriginY.BOTTOM, OverlayOriginY.BOTTOM, OverlayOriginY.BOTTOM];
    let off = 0;
    for (let i = 0; (i < opts.length); (i++))
    {
      let ox = originX[i];
      let oy = originY[i];
      sub.createMenuEntry(((-1) - (off++))).setType(MenuAction.RUNELITE_OVERLAY).setOption(opts[i]).onClick((e) => {
        this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage((((("This overlay will now be automatically repositioned relative to the " + oy.name().toLowerCase()) + " ") + ox.name().toLowerCase()) + " of the screen when the client is resized.")).build());
        let p = overlay.getBounds().getLocation();
        (p = this.computeOriginPosition(p, OverlayOrigin.MANUAL, ox, oy));
        overlay.setPreferredLocation(p);
        overlay.setPreferredPosition(null);
        overlay.setOrigin(OverlayOrigin.MANUAL);
        overlay.setOriginX(ox);
        overlay.setOriginY(oy);
        this.saveOverlay(overlay);
});
    }
    (opts = ["Sidepanel", "Chatbox", "Minimap"]);
    let origins = [OverlayOrigin.SIDEPANEL, OverlayOrigin.CHATBOX, OverlayOrigin.MINIMAP];
    for (let i = 0; (i < opts.length); (i++))
    {
      let origin = origins[i];
      sub.createMenuEntry(((-1) - (off++))).setType(MenuAction.RUNELITE_OVERLAY).setOption(opts[i]).onClick((e) => {
        if (this.cycleCheck(overlay, origin, overlay.getPreferredPosition()))
        {
          this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(((("The origin of " + origin.name().toLowerCase()) + " is already linked to this overlay, either directly, or indirectly through multiple other overlays. ") + "Introducing a circular dependency is not permitted.")).build());
          return;
        }
        this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage((("This overlay will now be automatically repositioned relative to the " + origin.name().toLowerCase()) + ".")).build());
        let p = overlay.getBounds().getLocation();
        (p = this.computeOriginPosition(p, origin, null, null));
        overlay.setPreferredLocation(p);
        overlay.setPreferredPosition(null);
        overlay.setOrigin(origin);
        this.saveOverlay(overlay);
});
    }
  }

  cycleCheck(curOverlay, newOrigin, newPosition) {
    let g = GraphBuilder.directed().allowsSelfLoops(true).build();
    for (const overlay of this.overlays)
    {
      if ((overlay instanceof WidgetOverlays.WidgetOverlay))
      {
        let origin = ((overlay == curOverlay) ? newOrigin : overlay.getOrigin());
        let position = ((overlay == curOverlay) ? newPosition : overlay.getPreferredPosition());
        let overlayWidget = this.client.getWidget(overlay.componentId);
        let originWidget = origin.getWidget(this.client);
        if (((overlayWidget != null) && (originWidget != null)))
        {
          g.putEdge(overlayWidget, originWidget);
        }
        if (((overlayWidget != null) && (position != null)))
        {
          (originWidget == null);
          let s = this.snapCorners.forPosition(position);
          g.putEdge(overlayWidget, s);
        }
      }
    }
    for (const s of this.snapCorners.getSnapCorners())
    {
      if ((s.originY == OverlayOriginY.CHATBOX_TOP))
      {
        g.putEdge(s, this.getChatContainer());
      }
    }
    return Graphs.hasCycle(g);
  }

}

export const OPTION_CONFIGURE = OverlayManager.OPTION_CONFIGURE;

