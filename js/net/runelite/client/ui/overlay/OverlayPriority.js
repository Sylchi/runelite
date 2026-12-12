import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class OverlayPriority {
  static LOW = Object.assign(new OverlayPriority(), { __enumName: "LOW" });
  static NONE = Object.assign(new OverlayPriority(), { __enumName: "NONE" });
  static MED = Object.assign(new OverlayPriority(), { __enumName: "MED" });
  static HIGH = Object.assign(new OverlayPriority(), { __enumName: "HIGH" });
  static HIGHEST = Object.assign(new OverlayPriority(), { __enumName: "HIGHEST" });
  name() { return this.__enumName; }
  static values() { return [OverlayPriority.LOW, OverlayPriority.NONE, OverlayPriority.MED, OverlayPriority.HIGH, OverlayPriority.HIGHEST]; }

  static __clinitDone = false;
  static __clinit() {
    if (OverlayPriority.__clinitDone) return;
    OverlayPriority.__clinitDone = true;
  }

}

