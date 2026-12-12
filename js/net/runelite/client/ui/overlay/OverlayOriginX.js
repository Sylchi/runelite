import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class OverlayOriginX {
  static LEFT = Object.assign(new OverlayOriginX(), { __enumName: "LEFT" });
  static CENTER = Object.assign(new OverlayOriginX(), { __enumName: "CENTER" });
  static RIGHT = Object.assign(new OverlayOriginX(), { __enumName: "RIGHT" });
  static HUD_CONTAINER_LEFT = Object.assign(new OverlayOriginX(), { __enumName: "HUD_CONTAINER_LEFT" });
  static HUD_CONTAINER_CENTER = Object.assign(new OverlayOriginX(), { __enumName: "HUD_CONTAINER_CENTER" });
  static HUD_CONTAINER_RIGHT = Object.assign(new OverlayOriginX(), { __enumName: "HUD_CONTAINER_RIGHT" });
  static CHATBOX_LEFT = Object.assign(new OverlayOriginX(), { __enumName: "CHATBOX_LEFT" });
  static CHATBOX_RIGHT = Object.assign(new OverlayOriginX(), { __enumName: "CHATBOX_RIGHT" });
  name() { return this.__enumName; }
  static values() { return [OverlayOriginX.LEFT, OverlayOriginX.CENTER, OverlayOriginX.RIGHT, OverlayOriginX.HUD_CONTAINER_LEFT, OverlayOriginX.HUD_CONTAINER_CENTER, OverlayOriginX.HUD_CONTAINER_RIGHT, OverlayOriginX.CHATBOX_LEFT, OverlayOriginX.CHATBOX_RIGHT]; }

  static __clinitDone = false;
  static __clinit() {
    if (OverlayOriginX.__clinitDone) return;
    OverlayOriginX.__clinitDone = true;
  }

}

