import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class OverlayLayer {
  static MANUAL = Object.assign(new OverlayLayer(), { __enumName: "MANUAL" });
  static ABOVE_SCENE = Object.assign(new OverlayLayer(), { __enumName: "ABOVE_SCENE" });
  static UNDER_WIDGETS = Object.assign(new OverlayLayer(), { __enumName: "UNDER_WIDGETS" });
  static ABOVE_WIDGETS = Object.assign(new OverlayLayer(), { __enumName: "ABOVE_WIDGETS" });
  static ALWAYS_ON_TOP = Object.assign(new OverlayLayer(), { __enumName: "ALWAYS_ON_TOP" });
  name() { return this.__enumName; }
  static values() { return [OverlayLayer.MANUAL, OverlayLayer.ABOVE_SCENE, OverlayLayer.UNDER_WIDGETS, OverlayLayer.ABOVE_WIDGETS, OverlayLayer.ALWAYS_ON_TOP]; }

  static __clinitDone = false;
  static __clinit() {
    if (OverlayLayer.__clinitDone) return;
    OverlayLayer.__clinitDone = true;
  }

}

