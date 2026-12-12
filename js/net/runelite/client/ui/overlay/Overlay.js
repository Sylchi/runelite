import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { OverlayLayer } from './OverlayLayer.js';
import { OverlayMenuEntry } from './OverlayMenuEntry.js';
import { OverlayOrigin } from './OverlayOrigin.js';
import { OverlayOriginX } from './OverlayOriginX.js';
import { OverlayOriginY } from './OverlayOriginY.js';
import { OverlayPosition } from './OverlayPosition.js';
import { Preconditions } from '../../../../../../tools/runtime/com/google/common/base/Preconditions.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { WidgetInfo } from '../../../api/widgets/WidgetInfo.js';
import { Plugin } from '../../plugins/Plugin.js';
import { LayoutableRenderableEntity } from './components/LayoutableRenderableEntity.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { OverlayPriority } from './OverlayPriority.js';

export class Overlay {
  static __f_PRIORITY_LOW_done = false;
  static get PRIORITY_LOW() {
    if (!Overlay.__f_PRIORITY_LOW_done) { Overlay.__f_PRIORITY_LOW_done = true; Overlay.__f_PRIORITY_LOW = 0; }
    return Overlay.__f_PRIORITY_LOW;
  }
  static set PRIORITY_LOW(v) { Overlay.__f_PRIORITY_LOW = v; Overlay.__f_PRIORITY_LOW_done = true; }
  static __f_PRIORITY_DEFAULT_done = false;
  static get PRIORITY_DEFAULT() {
    if (!Overlay.__f_PRIORITY_DEFAULT_done) { Overlay.__f_PRIORITY_DEFAULT_done = true; Overlay.__f_PRIORITY_DEFAULT = 0.25; }
    return Overlay.__f_PRIORITY_DEFAULT;
  }
  static set PRIORITY_DEFAULT(v) { Overlay.__f_PRIORITY_DEFAULT = v; Overlay.__f_PRIORITY_DEFAULT_done = true; }
  static __f_PRIORITY_MED_done = false;
  static get PRIORITY_MED() {
    if (!Overlay.__f_PRIORITY_MED_done) { Overlay.__f_PRIORITY_MED_done = true; Overlay.__f_PRIORITY_MED = 0.5; }
    return Overlay.__f_PRIORITY_MED;
  }
  static set PRIORITY_MED(v) { Overlay.__f_PRIORITY_MED = v; Overlay.__f_PRIORITY_MED_done = true; }
  static __f_PRIORITY_HIGH_done = false;
  static get PRIORITY_HIGH() {
    if (!Overlay.__f_PRIORITY_HIGH_done) { Overlay.__f_PRIORITY_HIGH_done = true; Overlay.__f_PRIORITY_HIGH = 0.75; }
    return Overlay.__f_PRIORITY_HIGH;
  }
  static set PRIORITY_HIGH(v) { Overlay.__f_PRIORITY_HIGH = v; Overlay.__f_PRIORITY_HIGH_done = true; }
  static __f_PRIORITY_HIGHEST_done = false;
  static get PRIORITY_HIGHEST() {
    if (!Overlay.__f_PRIORITY_HIGHEST_done) { Overlay.__f_PRIORITY_HIGHEST_done = true; Overlay.__f_PRIORITY_HIGHEST = 1; }
    return Overlay.__f_PRIORITY_HIGHEST;
  }
  static set PRIORITY_HIGHEST(v) { Overlay.__f_PRIORITY_HIGHEST = v; Overlay.__f_PRIORITY_HIGHEST_done = true; }
  plugin;
  preferredLocation;
  origin = OverlayOrigin.AUTO;
  originX = OverlayOriginX.LEFT;
  originY = OverlayOriginY.TOP;
  preferredSize;
  preferredPosition;
  bounds = new Rectangle();
  position = OverlayPosition.TOP_LEFT;
  priority = Overlay.PRIORITY_DEFAULT;
  layer = OverlayLayer.UNDER_WIDGETS;
  drawHooks = new ArrayList();
  menuEntries = new ArrayList();
  resizable;
  minimumSize = 32;
  resettable = true;
  dragTargetable;
  movable = true;
  snappable = true;

  getPlugin() {
    return this.plugin;
  }

  setPlugin(v) {
    this.plugin = v;
  }

  getPreferredLocation() {
    return this.preferredLocation;
  }

  setPreferredLocation(v) {
    this.preferredLocation = v;
  }

  getOrigin() {
    return this.origin;
  }

  setOrigin(v) {
    this.origin = v;
  }

  getOriginX() {
    return this.originX;
  }

  setOriginX(v) {
    this.originX = v;
  }

  getOriginY() {
    return this.originY;
  }

  setOriginY(v) {
    this.originY = v;
  }

  getPreferredSize() {
    return this.preferredSize;
  }

  setPreferredSize(v) {
    this.preferredSize = v;
  }

  getPreferredPosition() {
    return this.preferredPosition;
  }

  setPreferredPosition(v) {
    this.preferredPosition = v;
  }

  getBounds() {
    return this.bounds;
  }

  setBounds(v) {
    this.bounds = v;
  }

  getPosition() {
    return this.position;
  }

  getPriority() {
    return this.priority;
  }

  getLayer() {
    return this.layer;
  }

  setLayer(v) {
    this.layer = v;
  }

  getDrawHooks() {
    return this.drawHooks;
  }

  setDrawHooks(v) {
    this.drawHooks = v;
  }

  getMenuEntries() {
    return this.menuEntries;
  }

  setMenuEntries(v) {
    this.menuEntries = v;
  }

  isResizable() {
    return this.resizable;
  }

  setResizable(v) {
    this.resizable = v;
  }

  getMinimumSize() {
    return this.minimumSize;
  }

  setMinimumSize(v) {
    this.minimumSize = v;
  }

  isResettable() {
    return this.resettable;
  }

  setResettable(v) {
    this.resettable = v;
  }

  isDragTargetable() {
    return this.dragTargetable;
  }

  setDragTargetable(v) {
    this.dragTargetable = v;
  }

  isMovable() {
    return this.movable;
  }

  setMovable(v) {
    this.movable = v;
  }

  isSnappable() {
    return this.snappable;
  }

  setSnappable(v) {
    this.snappable = v;
  }

  static __fieldAnns = {
    plugin: { type: "Plugin", anns: ["Nullable"], ctor: () => Plugin },
    origin: { type: "OverlayOrigin", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"], ctor: () => OverlayOrigin },
    originX: { type: "OverlayOriginX", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"], ctor: () => OverlayOriginX },
    originY: { type: "OverlayOriginY", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"], ctor: () => OverlayOriginY },
    dragTargetable: { type: "boolean", anns: ["Setter(AccessLevel.PROTECTED)"] },
    movable: { type: "boolean", anns: ["Setter(AccessLevel.PROTECTED)"] },
    snappable: { type: "boolean", anns: ["Setter(AccessLevel.PROTECTED)"] },
  };

  static __ctorParams = {
    0: [],
    1: [{ type: "Plugin", ctor: () => Plugin }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args.length === 0) {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args[0] instanceof Plugin) {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0() {
    (this.plugin = null);
  }

  __ctor1(plugin) {
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Overlay.__clinitDone) return;
    Overlay.__clinitDone = true;
  }

  setPriority(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.setPriority$1(...__args);
      if (__args[0] instanceof OverlayPriority) return this.setPriority$1(...__args);
    }
  }

  setPriority$1(priority) {
    (this.priority = priority);
  }

  setPriority$1(overlayPriority) {
    switch (overlayPriority) {
      case (typeof LOW === 'undefined' ? null : LOW):
      case (typeof NONE === 'undefined' ? null : NONE):
      case (typeof MED === 'undefined' ? null : MED):
      case (typeof HIGH === 'undefined' ? null : HIGH):
      case (typeof HIGHEST === 'undefined' ? null : HIGHEST):
    }
  }

  getName() {
    return this.getClass().getSimpleName();
  }

  drawAfterInterface(interfaceId) {
    this.drawHooks.add(((interfaceId << 16) | 65535));
  }

  drawAfterLayer(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return this.drawAfterLayer$2(...__args);
    }
    if (__args.length === 1) {
      if (__args[0] instanceof WidgetInfo) return this.drawAfterLayer$1(...__args);
      if (typeof __args[0] === 'number') return this.drawAfterLayer$1(...__args);
    }
  }

  drawAfterLayer$2(groupId, childId) {
    Preconditions.checkArgument(((groupId >= 0) && (groupId <= 65535)), "groupId outside of valid range");
    Preconditions.checkArgument(((childId >= 0) && (childId <= 65535)), "childId outside of valid range");
    this.drawHooks.add(((groupId << 16) | childId));
  }

  drawAfterLayer$1(layer) {
    this.drawHooks.add(layer.getId());
  }

  drawAfterLayer$1(component) {
    this.drawHooks.add(component);
  }

  onDrag(...__args) {
    if (__args.length === 0) {
      return this.onDrag$0(...__args);
    }
    if (__args.length === 1) {
      return this.onDrag$1(...__args);
    }
  }

  onDrag$0() {
  }

  onDrag$1(other) {
    return false;
  }

  onMouseOver() {
  }

  getParentBounds() {
    return null;
  }

  reset() {
    setPreferredPosition(null);
    setPreferredSize(null);
    setPreferredLocation(null);
    setOrigin(OverlayOrigin.AUTO);
    setOriginX(OverlayOriginX.LEFT);
    setOriginY(OverlayOriginY.TOP);
  }

  revalidate() {
  }

  setPosition(position) {
    (this.position = position);
    switch (position) {
      case (typeof TOOLTIP === 'undefined' ? null : TOOLTIP):
      case (typeof DYNAMIC === 'undefined' ? null : DYNAMIC):
      case (typeof DETACHED === 'undefined' ? null : DETACHED):
      default:
    }
  }

  addMenuEntry(...__args) {
    if (__args.length === 3) {
      if (__args[0] instanceof MenuAction && typeof __args[1] === 'string' && typeof __args[2] === 'string') return this.addMenuEntry$3(...__args);
    }
    if (__args.length === 4) {
      if (__args[0] instanceof MenuAction && typeof __args[1] === 'string' && typeof __args[2] === 'string') return this.addMenuEntry$4(...__args);
    }
  }

  addMenuEntry$3(action, option, target) {
    return this.addMenuEntry(action, option, target, null);
  }

  addMenuEntry$4(action, option, target, callback) {
    let menuEntry = new OverlayMenuEntry(action, option, target);
    (menuEntry.callback = callback);
    this.menuEntries.add(menuEntry);
    return menuEntry;
  }

  removeMenuEntry(action, option, target) {
    this.menuEntries.remove(new OverlayMenuEntry(action, option, target));
  }

}

