import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class PriceDisplayMode {
  static HA = Object.assign(new PriceDisplayMode(), { __enumName: "HA" });
  static GE = Object.assign(new PriceDisplayMode(), { __enumName: "GE" });
  static BOTH = Object.assign(new PriceDisplayMode(), { __enumName: "BOTH" });
  static OFF = Object.assign(new PriceDisplayMode(), { __enumName: "OFF" });
  name() { return this.__enumName; }
  static values() { return [PriceDisplayMode.HA, PriceDisplayMode.GE, PriceDisplayMode.BOTH, PriceDisplayMode.OFF]; }

  name;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (PriceDisplayMode.__clinitDone) return;
    PriceDisplayMode.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

