import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
export class InfoBoxPriority {
  static HIGH = Object.assign(new InfoBoxPriority(), { __enumName: "HIGH" });
  static MED = Object.assign(new InfoBoxPriority(), { __enumName: "MED" });
  static NONE = Object.assign(new InfoBoxPriority(), { __enumName: "NONE" });
  static LOW = Object.assign(new InfoBoxPriority(), { __enumName: "LOW" });
  name() { return this.__enumName; }
  static values() { return [InfoBoxPriority.HIGH, InfoBoxPriority.MED, InfoBoxPriority.NONE, InfoBoxPriority.LOW]; }

  static __clinitDone = false;
  static __clinit() {
    if (InfoBoxPriority.__clinitDone) return;
    InfoBoxPriority.__clinitDone = true;
  }

}

