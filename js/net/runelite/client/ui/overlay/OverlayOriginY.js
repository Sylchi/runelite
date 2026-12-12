import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class OverlayOriginY {
  static TOP = Object.assign(new OverlayOriginY(), { __enumName: "TOP" });
  static CENTER = Object.assign(new OverlayOriginY(), { __enumName: "CENTER" });
  static BOTTOM = Object.assign(new OverlayOriginY(), { __enumName: "BOTTOM" });
  static HUD_CONTAINER_TOP = Object.assign(new OverlayOriginY(), { __enumName: "HUD_CONTAINER_TOP" });
  static HUD_CONTAINER_BOTTOM = Object.assign(new OverlayOriginY(), { __enumName: "HUD_CONTAINER_BOTTOM" });
  static CHATBOX_TOP = Object.assign(new OverlayOriginY(), { __enumName: "CHATBOX_TOP" });
  name() { return this.__enumName; }
  static values() { return [OverlayOriginY.TOP, OverlayOriginY.CENTER, OverlayOriginY.BOTTOM, OverlayOriginY.HUD_CONTAINER_TOP, OverlayOriginY.HUD_CONTAINER_BOTTOM, OverlayOriginY.CHATBOX_TOP]; }

  static __clinitDone = false;
  static __clinit() {
    if (OverlayOriginY.__clinitDone) return;
    OverlayOriginY.__clinitDone = true;
  }

}

