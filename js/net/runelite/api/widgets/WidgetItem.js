import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Rectangle } from '../../../../../tools/runtime/java/awt/Rectangle.js';
import { Point } from '../Point.js';
import { Widget } from './Widget.js';

export class WidgetItem {
  id = 0;
  quantity = 0;
  canvasBounds;
  widget;
  draggingCanvasBounds;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getQuantity() {
    return this.quantity;
  }

  setQuantity(v) {
    this.quantity = v;
  }

  setCanvasBounds(v) {
    this.canvasBounds = v;
  }

  getWidget() {
    return this.widget;
  }

  setWidget(v) {
    this.widget = v;
  }

  getDraggingCanvasBounds() {
    return this.draggingCanvasBounds;
  }

  setDraggingCanvasBounds(v) {
    this.draggingCanvasBounds = v;
  }

  static __fieldAnns = {
    draggingCanvasBounds: { type: "Rectangle", anns: ["Nullable"], ctor: () => Rectangle },
  };

  constructor(a0, a1, a2, a3, a4) {
    this.id = a0;
    this.quantity = a1;
    this.canvasBounds = a2;
    this.widget = a3;
    this.draggingCanvasBounds = a4;
  }

  static __clinitDone = false;
  static __clinit() {
    if (WidgetItem.__clinitDone) return;
    WidgetItem.__clinitDone = true;
  }

  getCanvasBounds(...__args) {
    if (__args.length === 0) {
      return this.getCanvasBounds$0(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'boolean') return this.getCanvasBounds$1(...__args);
    }
  }

  getCanvasBounds$0() {
    return ((this.draggingCanvasBounds == null) ? this.canvasBounds : this.draggingCanvasBounds);
  }

  getCanvasBounds$1(dragging) {
    return (dragging ? this.draggingCanvasBounds : this.canvasBounds);
  }

  getCanvasLocation() {
    let bounds = this.getCanvasBounds();
    return new Point(((bounds.getX()) | 0), ((bounds.getY()) | 0));
  }

}

