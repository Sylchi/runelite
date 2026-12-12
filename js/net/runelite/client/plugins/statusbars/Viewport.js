import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Point } from '../../../api/Point.js';

export class Viewport {
  static RESIZED_BOX = Object.assign(new Viewport(), { __enumName: "RESIZED_BOX" });
  static RESIZED_BOTTOM = Object.assign(new Viewport(), { __enumName: "RESIZED_BOTTOM" });
  static FIXED = Object.assign(new Viewport(), { __enumName: "FIXED" });
  static FIXED_BANK = Object.assign(new Viewport(), { __enumName: "FIXED_BANK" });
  name() { return this.__enumName; }
  static values() { return [Viewport.RESIZED_BOX, Viewport.RESIZED_BOTTOM, Viewport.FIXED, Viewport.FIXED_BANK]; }

  viewport = 0;
  offsetLeft;
  offsetRight;

  getViewport() {
    return this.viewport;
  }

  setViewport(v) {
    this.viewport = v;
  }

  getOffsetLeft() {
    return this.offsetLeft;
  }

  setOffsetLeft(v) {
    this.offsetLeft = v;
  }

  getOffsetRight() {
    return this.offsetRight;
  }

  setOffsetRight(v) {
    this.offsetRight = v;
  }

  constructor(a0, a1, a2) {
    this.viewport = a0;
    this.offsetLeft = a1;
    this.offsetRight = a2;
  }

  static __clinitDone = false;
  static __clinit() {
    if (Viewport.__clinitDone) return;
    Viewport.__clinitDone = true;
  }

}

