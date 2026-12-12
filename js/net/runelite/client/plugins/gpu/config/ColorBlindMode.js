import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
export class ColorBlindMode {
  static NONE = Object.assign(new ColorBlindMode(), { __enumName: "NONE" });
  static PROTANOPE = Object.assign(new ColorBlindMode(), { __enumName: "PROTANOPE" });
  static DEUTERANOPE = Object.assign(new ColorBlindMode(), { __enumName: "DEUTERANOPE" });
  static TRITANOPE = Object.assign(new ColorBlindMode(), { __enumName: "TRITANOPE" });
  name() { return this.__enumName; }
  static values() { return [ColorBlindMode.NONE, ColorBlindMode.PROTANOPE, ColorBlindMode.DEUTERANOPE, ColorBlindMode.TRITANOPE]; }

  static __clinitDone = false;
  static __clinit() {
    if (ColorBlindMode.__clinitDone) return;
    ColorBlindMode.__clinitDone = true;
  }

}

