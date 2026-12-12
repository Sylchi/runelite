import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Overlay } from './Overlay.js';
import { OverlayLayer } from './OverlayLayer.js';
import { OverlayOrigin } from './OverlayOrigin.js';
import { OverlayPosition } from './OverlayPosition.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { OverlayOriginX } from './OverlayOriginX.js';
import { OverlayOriginY } from './OverlayOriginY.js';

export class SnapCorner {
  static __f_ALIGNMENT_RIGHT_done = false;
  static get ALIGNMENT_RIGHT() {
    if (!SnapCorner.__f_ALIGNMENT_RIGHT_done) { SnapCorner.__f_ALIGNMENT_RIGHT_done = true; SnapCorner.__f_ALIGNMENT_RIGHT = 1; }
    return SnapCorner.__f_ALIGNMENT_RIGHT;
  }
  static set ALIGNMENT_RIGHT(v) { SnapCorner.__f_ALIGNMENT_RIGHT = v; SnapCorner.__f_ALIGNMENT_RIGHT_done = true; }
  static __f_ALIGNMENT_BOTTOM_done = false;
  static get ALIGNMENT_BOTTOM() {
    if (!SnapCorner.__f_ALIGNMENT_BOTTOM_done) { SnapCorner.__f_ALIGNMENT_BOTTOM_done = true; SnapCorner.__f_ALIGNMENT_BOTTOM = 2; }
    return SnapCorner.__f_ALIGNMENT_BOTTOM;
  }
  static set ALIGNMENT_BOTTOM(v) { SnapCorner.__f_ALIGNMENT_BOTTOM = v; SnapCorner.__f_ALIGNMENT_BOTTOM_done = true; }
  static __f_ALIGNMENT_CENTER_HORIZONTAL_done = false;
  static get ALIGNMENT_CENTER_HORIZONTAL() {
    if (!SnapCorner.__f_ALIGNMENT_CENTER_HORIZONTAL_done) { SnapCorner.__f_ALIGNMENT_CENTER_HORIZONTAL_done = true; SnapCorner.__f_ALIGNMENT_CENTER_HORIZONTAL = 4; }
    return SnapCorner.__f_ALIGNMENT_CENTER_HORIZONTAL;
  }
  static set ALIGNMENT_CENTER_HORIZONTAL(v) { SnapCorner.__f_ALIGNMENT_CENTER_HORIZONTAL = v; SnapCorner.__f_ALIGNMENT_CENTER_HORIZONTAL_done = true; }
  static __f_EXPAND_LEFT_done = false;
  static get EXPAND_LEFT() {
    if (!SnapCorner.__f_EXPAND_LEFT_done) { SnapCorner.__f_EXPAND_LEFT_done = true; SnapCorner.__f_EXPAND_LEFT = 16; }
    return SnapCorner.__f_EXPAND_LEFT;
  }
  static set EXPAND_LEFT(v) { SnapCorner.__f_EXPAND_LEFT = v; SnapCorner.__f_EXPAND_LEFT_done = true; }
  static __f_EXPAND_RIGHT_done = false;
  static get EXPAND_RIGHT() {
    if (!SnapCorner.__f_EXPAND_RIGHT_done) { SnapCorner.__f_EXPAND_RIGHT_done = true; SnapCorner.__f_EXPAND_RIGHT = 32; }
    return SnapCorner.__f_EXPAND_RIGHT;
  }
  static set EXPAND_RIGHT(v) { SnapCorner.__f_EXPAND_RIGHT = v; SnapCorner.__f_EXPAND_RIGHT_done = true; }
  static __f_EXPAND_UP_done = false;
  static get EXPAND_UP() {
    if (!SnapCorner.__f_EXPAND_UP_done) { SnapCorner.__f_EXPAND_UP_done = true; SnapCorner.__f_EXPAND_UP = 64; }
    return SnapCorner.__f_EXPAND_UP;
  }
  static set EXPAND_UP(v) { SnapCorner.__f_EXPAND_UP = v; SnapCorner.__f_EXPAND_UP_done = true; }
  static __f_EXPAND_DOWN_done = false;
  static get EXPAND_DOWN() {
    if (!SnapCorner.__f_EXPAND_DOWN_done) { SnapCorner.__f_EXPAND_DOWN_done = true; SnapCorner.__f_EXPAND_DOWN = 128; }
    return SnapCorner.__f_EXPAND_DOWN;
  }
  static set EXPAND_DOWN(v) { SnapCorner.__f_EXPAND_DOWN = v; SnapCorner.__f_EXPAND_DOWN_done = true; }
  static __f_SNAP_CORNER_SIZE_done = false;
  static get SNAP_CORNER_SIZE() {
    if (!SnapCorner.__f_SNAP_CORNER_SIZE_done) { SnapCorner.__f_SNAP_CORNER_SIZE_done = true; SnapCorner.__f_SNAP_CORNER_SIZE = 80; }
    return SnapCorner.__f_SNAP_CORNER_SIZE;
  }
  static set SNAP_CORNER_SIZE(v) { SnapCorner.__f_SNAP_CORNER_SIZE = v; SnapCorner.__f_SNAP_CORNER_SIZE_done = true; }
  static __f_SNAP_CORNER_PADDING_done = false;
  static get SNAP_CORNER_PADDING() {
    if (!SnapCorner.__f_SNAP_CORNER_PADDING_done) { SnapCorner.__f_SNAP_CORNER_PADDING_done = true; SnapCorner.__f_SNAP_CORNER_PADDING = 10; }
    return SnapCorner.__f_SNAP_CORNER_PADDING;
  }
  static set SNAP_CORNER_PADDING(v) { SnapCorner.__f_SNAP_CORNER_PADDING = v; SnapCorner.__f_SNAP_CORNER_PADDING_done = true; }
  static __f_SNAP_CORNER_COLOR_done = false;
  static get SNAP_CORNER_COLOR() {
    if (!SnapCorner.__f_SNAP_CORNER_COLOR_done) { SnapCorner.__f_SNAP_CORNER_COLOR_done = true; SnapCorner.__f_SNAP_CORNER_COLOR = new Color(0, 255, 255, 50); }
    return SnapCorner.__f_SNAP_CORNER_COLOR;
  }
  static set SNAP_CORNER_COLOR(v) { SnapCorner.__f_SNAP_CORNER_COLOR = v; SnapCorner.__f_SNAP_CORNER_COLOR_done = true; }
  static __f_SNAP_CORNER_ACTIVE_COLOR_done = false;
  static get SNAP_CORNER_ACTIVE_COLOR() {
    if (!SnapCorner.__f_SNAP_CORNER_ACTIVE_COLOR_done) { SnapCorner.__f_SNAP_CORNER_ACTIVE_COLOR_done = true; SnapCorner.__f_SNAP_CORNER_ACTIVE_COLOR = new Color(0, 255, 0, 100); }
    return SnapCorner.__f_SNAP_CORNER_ACTIVE_COLOR;
  }
  static set SNAP_CORNER_ACTIVE_COLOR(v) { SnapCorner.__f_SNAP_CORNER_ACTIVE_COLOR = v; SnapCorner.__f_SNAP_CORNER_ACTIVE_COLOR_done = true; }
  position;
  originX;
  originY;
  mode = 0;
  overlay;
  offx = 0;
  offx = 0;
  curx = 0;
  curx = 0;
  inDragMode;
  cx = 0;
  cx = 0;
  px = 0;
  px = 0;
  sx = 0;
  sx = 0;
  lastsx = 0;
  lastsx = 0;

  static __fieldAnns = {
    mode: { type: "int", anns: ["MagicConstant(flags={ALIGNMENT_RIGHT,ALIGNMENT_CENTER_HORIZONTAL,EXPAND_LEFT,EXPAND_RIGHT,EXPAND_UP,EXPAND_DOWN})"] },
  };

  static __ctorParams = {
    6: [{ type: "OverlayPosition", ctor: () => OverlayPosition }, { type: "int" }, { type: "OverlayOriginX", ctor: () => OverlayOriginX }, { type: "OverlayOriginY", ctor: () => OverlayOriginY }, { type: "int" }, { type: "int" }],
  };

  constructor(position, mode, originX, originY, xoff, yoff) {
    (this.position = position);
    (this.originX = originX);
    (this.originY = originY);
    (this.mode = mode);
    (this.offx = (this.curx = xoff));
    (this.offy = (cury = yoff));
  }

  static __clinitDone = false;
  static __clinit() {
    if (SnapCorner.__clinitDone) return;
    SnapCorner.__clinitDone = true;
  }

  isRepositioned() {
    return ((this.curx != this.offx) || (cury != offy));
  }

  reset() {
    (this.curx = this.offx);
    (cury = offy);
  }

  setPosition(x, y) {
    (this.cx = x);
    (this.cy = y);
    (this.px = x);
    (this.py = y);
    (this.lastsx = this.sx);
    (this.lastsy = sy);
    (this.sx = 0);
    (this.sy = 0);
  }

  shift(overlayBounds, padding) {
    let expand = (this.mode & 240);
    switch (expand) {
      case (typeof EXPAND_LEFT === 'undefined' ? null : EXPAND_LEFT):
      case (typeof EXPAND_RIGHT === 'undefined' ? null : EXPAND_RIGHT):
      case (typeof EXPAND_UP === 'undefined' ? null : EXPAND_UP):
      case (typeof EXPAND_DOWN === 'undefined' ? null : EXPAND_DOWN):
    }
    switch (expand) {
      case (typeof EXPAND_UP === 'undefined' ? null : EXPAND_UP):
      case (typeof EXPAND_DOWN === 'undefined' ? null : EXPAND_DOWN):
      case (typeof EXPAND_LEFT === 'undefined' ? null : EXPAND_LEFT):
      case (typeof EXPAND_RIGHT === 'undefined' ? null : EXPAND_RIGHT):
    }
  }

  getNextDrawPosition(bounds, out) {
    out.setLocation(this.px, py);
    if (((this.mode & SnapCorner.ALIGNMENT_CENTER_HORIZONTAL) != 0))
    {
      (out.x -= (Math.trunc(bounds.width / 2)));
    }
    else
    if (((this.mode & SnapCorner.ALIGNMENT_RIGHT) != 0))
    {
      (out.x -= bounds.width);
    }
    if (((this.mode & SnapCorner.ALIGNMENT_BOTTOM) != 0))
    {
      (out.y -= bounds.height);
    }
  }

  getSize() {
    return new Dimension((Math.max(this.lastsx, SnapCorner.SNAP_CORNER_SIZE) + SnapCorner.SNAP_CORNER_PADDING), (Math.max(lastsy, SnapCorner.SNAP_CORNER_SIZE) + SnapCorner.SNAP_CORNER_PADDING));
  }

  translateOffsetForAlignment(p) {
    let x = p.x;
    let y = p.y;
    let s = this.getSize();
    if (((this.mode & SnapCorner.ALIGNMENT_CENTER_HORIZONTAL) != 0))
    {
      (x -= (Math.trunc(s.width / 2)));
    }
    else
    if (((this.mode & SnapCorner.ALIGNMENT_RIGHT) != 0))
    {
      (x -= s.width);
    }
    if (((this.mode & SnapCorner.ALIGNMENT_BOTTOM) != 0))
    {
      (y -= s.height);
    }
    p.setLocation(x, y);
  }

  corner() {
    let x = this.cx;
    let y = cy;
    let s = this.getSize();
    if (((this.mode & SnapCorner.ALIGNMENT_CENTER_HORIZONTAL) != 0))
    {
      (x -= (Math.trunc(s.width / 2)));
    }
    else
    if (((this.mode & SnapCorner.ALIGNMENT_RIGHT) != 0))
    {
      (x -= s.width);
    }
    if (((this.mode & SnapCorner.ALIGNMENT_BOTTOM) != 0))
    {
      (y -= s.height);
    }
    return new Rectangle(x, y, s.width, s.height);
  }

}


export class CornerOverlay extends Overlay {
  mouseover;

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setMovable(true);
    setSnappable(false);
    setLayer(OverlayLayer.UNDER_WIDGETS);
    setOrigin(OverlayOrigin.MANUAL);
    setOriginX(originX);
    setOriginY(originY);
    setPreferredLocation(this.translateOffsetForAlignment());
  }

  static __clinitDone = false;
  static __clinit() {
    if (CornerOverlay.__clinitDone) return;
    CornerOverlay.__clinitDone = true;
  }

  translateOffsetForAlignment() {
    let p = new Point(curx, cury);
    SnapCorner.this_.translateOffsetForAlignment(p);
    return p;
  }

  translateLocationForAlignment(location) {
    let x = location.x;
    let y = location.y;
    let s = getSize();
    if (((mode & ALIGNMENT_CENTER_HORIZONTAL) != 0))
    {
      (x += (Math.trunc(s.width / 2)));
    }
    else
    if (((mode & ALIGNMENT_RIGHT) != 0))
    {
      (x += s.width);
    }
    if (((mode & ALIGNMENT_BOTTOM) != 0))
    {
      (y += s.height);
    }
    return new Point(x, y);
  }

  getName() {
    return ((super.getName() + "_") + position);
  }

  onDrag() {
    let location = getPreferredLocation();
    let l = this.translateLocationForAlignment(location);
    (curx = l.x);
    (cury = l.y);
  }

  reset() {
    (curx = offx);
    (cury = offy);
    setPreferredPosition(null);
    setPreferredSize(null);
    setPreferredLocation(this.translateOffsetForAlignment());
    setOrigin(OverlayOrigin.MANUAL);
    setOriginX(originX);
    setOriginY(originY);
  }

  onMouseOver() {
    (this.mouseover = true);
  }

  render(graphics) {
    setPreferredLocation(this.translateOffsetForAlignment());
    let s = getSize();
    if ((this.mouseover || inDragMode))
    {
      graphics.setColor((this.mouseover ? SNAP_CORNER_ACTIVE_COLOR : SNAP_CORNER_COLOR));
      graphics.fill(new Rectangle(s));
    }
    (this.mouseover = false);
    return s;
  }

}

