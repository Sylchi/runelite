import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ControlFunction {
  static NONE = Object.assign(new ControlFunction(), { __enumName: "NONE" });
  static CONTROL_TO_ZOOM = Object.assign(new ControlFunction(), { __enumName: "CONTROL_TO_ZOOM" });
  static CONTROL_TO_RESET = Object.assign(new ControlFunction(), { __enumName: "CONTROL_TO_RESET" });
  name() { return this.__enumName; }
  static values() { return [ControlFunction.NONE, ControlFunction.CONTROL_TO_ZOOM, ControlFunction.CONTROL_TO_RESET]; }

  name;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  constructor(a0) {
    this.name = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ControlFunction.__clinitDone) return;
    ControlFunction.__clinitDone = true;
  }

  toString() {
    return getName();
  }

}

