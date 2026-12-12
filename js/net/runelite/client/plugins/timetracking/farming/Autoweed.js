import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
export class Autoweed {
  static UNOWNED = Object.assign(new Autoweed(), { __enumName: "UNOWNED" });
  static OFF = Object.assign(new Autoweed(), { __enumName: "OFF" });
  static ON = Object.assign(new Autoweed(), { __enumName: "ON" });
  name() { return this.__enumName; }
  static values() { return [Autoweed.UNOWNED, Autoweed.OFF, Autoweed.ON]; }

  static __clinitDone = false;
  static __clinit() {
    if (Autoweed.__clinitDone) return;
    Autoweed.__clinitDone = true;
  }

}

