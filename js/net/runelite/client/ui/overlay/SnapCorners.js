import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { OverlayOriginX } from './OverlayOriginX.js';
import { OverlayOriginY } from './OverlayOriginY.js';
import { OverlayPosition } from './OverlayPosition.js';
import { SnapCorner } from './SnapCorner.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { IllegalArgumentException } from '../../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class SnapCorners {
  static __f_BORDER_done = false;
  static get BORDER() {
    if (!SnapCorners.__f_BORDER_done) { SnapCorners.__f_BORDER_done = true; SnapCorners.__f_BORDER = 5; }
    return SnapCorners.__f_BORDER;
  }
  static set BORDER(v) { SnapCorners.__f_BORDER = v; SnapCorners.__f_BORDER_done = true; }
  static __f_MOUSEOVERTEXT_OFFSET_done = false;
  static get MOUSEOVERTEXT_OFFSET() {
    if (!SnapCorners.__f_MOUSEOVERTEXT_OFFSET_done) { SnapCorners.__f_MOUSEOVERTEXT_OFFSET_done = true; SnapCorners.__f_MOUSEOVERTEXT_OFFSET = 15; }
    return SnapCorners.__f_MOUSEOVERTEXT_OFFSET;
  }
  static set MOUSEOVERTEXT_OFFSET(v) { SnapCorners.__f_MOUSEOVERTEXT_OFFSET = v; SnapCorners.__f_MOUSEOVERTEXT_OFFSET_done = true; }
  static __f_RUNELITE_CONFIG_GROUP_NAME_done = false;
  static get RUNELITE_CONFIG_GROUP_NAME() {
    if (!SnapCorners.__f_RUNELITE_CONFIG_GROUP_NAME_done) { SnapCorners.__f_RUNELITE_CONFIG_GROUP_NAME_done = true; SnapCorners.__f_RUNELITE_CONFIG_GROUP_NAME = "runelite"; }
    return SnapCorners.__f_RUNELITE_CONFIG_GROUP_NAME;
  }
  static set RUNELITE_CONFIG_GROUP_NAME(v) { SnapCorners.__f_RUNELITE_CONFIG_GROUP_NAME = v; SnapCorners.__f_RUNELITE_CONFIG_GROUP_NAME_done = true; }
  static __f_SNAPCORNER_PREFIX_done = false;
  static get SNAPCORNER_PREFIX() {
    if (!SnapCorners.__f_SNAPCORNER_PREFIX_done) { SnapCorners.__f_SNAPCORNER_PREFIX_done = true; SnapCorners.__f_SNAPCORNER_PREFIX = "snapcorner_"; }
    return SnapCorners.__f_SNAPCORNER_PREFIX;
  }
  static set SNAPCORNER_PREFIX(v) { SnapCorners.__f_SNAPCORNER_PREFIX = v; SnapCorners.__f_SNAPCORNER_PREFIX_done = true; }
  static __f_SNAPCORNER_CONFIG_LOCATION_done = false;
  static get SNAPCORNER_CONFIG_LOCATION() {
    if (!SnapCorners.__f_SNAPCORNER_CONFIG_LOCATION_done) { SnapCorners.__f_SNAPCORNER_CONFIG_LOCATION_done = true; SnapCorners.__f_SNAPCORNER_CONFIG_LOCATION = "_location"; }
    return SnapCorners.__f_SNAPCORNER_CONFIG_LOCATION;
  }
  static set SNAPCORNER_CONFIG_LOCATION(v) { SnapCorners.__f_SNAPCORNER_CONFIG_LOCATION = v; SnapCorners.__f_SNAPCORNER_CONFIG_LOCATION_done = true; }
  configManager;
  topLeft;
  topLeft;
  topLeft;
  topLeft;
  topLeft;
  topLeft;
  topLeft;

  static __ctorParams = {
    1: [{ type: "ConfigManager", ctor: () => ConfigManager }],
  };

  constructor(configManager) {
    (this.configManager = configManager);
    (this.topLeft = new SnapCorner(OverlayPosition.TOP_LEFT, SnapCorner.EXPAND_DOWN, OverlayOriginX.HUD_CONTAINER_LEFT, OverlayOriginY.HUD_CONTAINER_TOP, SnapCorners.BORDER, (SnapCorners.BORDER + SnapCorners.MOUSEOVERTEXT_OFFSET)));
    (this.topCenter = new SnapCorner(OverlayPosition.TOP_CENTER, (SnapCorner.ALIGNMENT_CENTER_HORIZONTAL | SnapCorner.EXPAND_DOWN), OverlayOriginX.HUD_CONTAINER_CENTER, OverlayOriginY.TOP, 0, SnapCorners.BORDER));
    (this.topRight = new SnapCorner(OverlayPosition.TOP_RIGHT, (SnapCorner.ALIGNMENT_RIGHT | SnapCorner.EXPAND_DOWN), OverlayOriginX.HUD_CONTAINER_RIGHT, OverlayOriginY.TOP, (-SnapCorners.BORDER), SnapCorners.BORDER));
    (this.bottomLeft = new SnapCorner(OverlayPosition.BOTTOM_LEFT, (SnapCorner.ALIGNMENT_BOTTOM | SnapCorner.EXPAND_RIGHT), OverlayOriginX.CHATBOX_LEFT, OverlayOriginY.CHATBOX_TOP, SnapCorners.BORDER, (-SnapCorners.BORDER)));
    (this.bottomRight = new SnapCorner(OverlayPosition.BOTTOM_RIGHT, ((SnapCorner.ALIGNMENT_RIGHT | SnapCorner.ALIGNMENT_BOTTOM) | SnapCorner.EXPAND_LEFT), OverlayOriginX.HUD_CONTAINER_RIGHT, OverlayOriginY.HUD_CONTAINER_BOTTOM, (-SnapCorners.BORDER), (-SnapCorners.BORDER)));
    (this.aboveChatboxRight = new SnapCorner(OverlayPosition.ABOVE_CHATBOX_RIGHT, ((SnapCorner.ALIGNMENT_RIGHT | SnapCorner.ALIGNMENT_BOTTOM) | SnapCorner.EXPAND_UP), OverlayOriginX.CHATBOX_RIGHT, OverlayOriginY.CHATBOX_TOP, (-SnapCorners.BORDER), (-SnapCorners.BORDER)));
    (this.canvasTopRight = new SnapCorner(OverlayPosition.CANVAS_TOP_RIGHT, (SnapCorner.ALIGNMENT_RIGHT | SnapCorner.EXPAND_DOWN), OverlayOriginX.RIGHT, OverlayOriginY.TOP, 0, 0));
  }

  static __clinitDone = false;
  static __clinit() {
    if (SnapCorners.__clinitDone) return;
    SnapCorners.__clinitDone = true;
  }

  reset() {
    for (const s of this.getSnapCorners())
    {
      s.reset();
      this.saveSnapcorner(s);
    }
  }

  forPosition(overlayPosition) {
    switch (overlayPosition) {
      case (typeof TOP_LEFT === 'undefined' ? null : TOP_LEFT):
      case (typeof TOP_CENTER === 'undefined' ? null : TOP_CENTER):
      case (typeof TOP_RIGHT === 'undefined' ? null : TOP_RIGHT):
      case (typeof BOTTOM_LEFT === 'undefined' ? null : BOTTOM_LEFT):
      case (typeof BOTTOM_RIGHT === 'undefined' ? null : BOTTOM_RIGHT):
      case (typeof ABOVE_CHATBOX_RIGHT === 'undefined' ? null : ABOVE_CHATBOX_RIGHT):
      case (typeof CANVAS_TOP_RIGHT === 'undefined' ? null : CANVAS_TOP_RIGHT):
      default:
    }
  }

  getSnapCorners() {
    return Arrays.asList(this.topLeft, topCenter, topRight, bottomLeft, bottomRight, aboveChatboxRight, canvasTopRight);
  }

  loadSnapcorner(s) {
    let p = this.configManager.getConfiguration(SnapCorners.RUNELITE_CONFIG_GROUP_NAME, ((SnapCorners.SNAPCORNER_PREFIX + s.position) + SnapCorners.SNAPCORNER_CONFIG_LOCATION), (Point).class);
    if ((p != null))
    {
      (s.curx = p.x);
      (s.cury = p.y);
    }
  }

  saveSnapcorner(s) {
    if (s.isRepositioned())
    {
      this.configManager.setConfiguration(SnapCorners.RUNELITE_CONFIG_GROUP_NAME, ((SnapCorners.SNAPCORNER_PREFIX + s.position) + SnapCorners.SNAPCORNER_CONFIG_LOCATION), new Point(s.curx, s.cury));
    }
    else
    {
      this.configManager.unsetConfiguration(SnapCorners.RUNELITE_CONFIG_GROUP_NAME, ((SnapCorners.SNAPCORNER_PREFIX + s.position) + SnapCorners.SNAPCORNER_CONFIG_LOCATION));
    }
  }

  setInDragMode(inDragMode) {
    this.getSnapCorners().forEach((s) => (s.inDragMode = inDragMode));
  }

}

