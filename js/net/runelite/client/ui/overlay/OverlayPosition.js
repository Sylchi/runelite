import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class OverlayPosition {
  static Deprecated = Object.assign(new OverlayPosition(), { __enumName: "Deprecated" });
  static DETACHED = Object.assign(new OverlayPosition(), { __enumName: "DETACHED" });
  static DYNAMIC = Object.assign(new OverlayPosition(), { __enumName: "DYNAMIC" });
  static TOP_LEFT = Object.assign(new OverlayPosition(), { __enumName: "TOP_LEFT" });
  static TOP_CENTER = Object.assign(new OverlayPosition(), { __enumName: "TOP_CENTER" });
  static TOP_RIGHT = Object.assign(new OverlayPosition(), { __enumName: "TOP_RIGHT" });
  static BOTTOM_LEFT = Object.assign(new OverlayPosition(), { __enumName: "BOTTOM_LEFT" });
  static BOTTOM_RIGHT = Object.assign(new OverlayPosition(), { __enumName: "BOTTOM_RIGHT" });
  static ABOVE_CHATBOX_RIGHT = Object.assign(new OverlayPosition(), { __enumName: "ABOVE_CHATBOX_RIGHT" });
  static CANVAS_TOP_RIGHT = Object.assign(new OverlayPosition(), { __enumName: "CANVAS_TOP_RIGHT" });
  static TOOLTIP = Object.assign(new OverlayPosition(), { __enumName: "TOOLTIP" });
  name() { return this.__enumName; }
  static values() { return [OverlayPosition.Deprecated, OverlayPosition.DETACHED, OverlayPosition.DYNAMIC, OverlayPosition.TOP_LEFT, OverlayPosition.TOP_CENTER, OverlayPosition.TOP_RIGHT, OverlayPosition.BOTTOM_LEFT, OverlayPosition.BOTTOM_RIGHT, OverlayPosition.ABOVE_CHATBOX_RIGHT, OverlayPosition.CANVAS_TOP_RIGHT, OverlayPosition.TOOLTIP]; }

  static __clinitDone = false;
  static __clinit() {
    if (OverlayPosition.__clinitDone) return;
    OverlayPosition.__clinitDone = true;
  }

}

