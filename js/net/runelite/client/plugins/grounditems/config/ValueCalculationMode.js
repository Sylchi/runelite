import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class ValueCalculationMode {
  static HA = Object.assign(new ValueCalculationMode(), { __enumName: "HA" });
  static GE = Object.assign(new ValueCalculationMode(), { __enumName: "GE" });
  static HIGHEST = Object.assign(new ValueCalculationMode(), { __enumName: "HIGHEST" });
  name() { return this.__enumName; }
  static values() { return [ValueCalculationMode.HA, ValueCalculationMode.GE, ValueCalculationMode.HIGHEST]; }

  name;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ValueCalculationMode.__clinitDone) return;
    ValueCalculationMode.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

