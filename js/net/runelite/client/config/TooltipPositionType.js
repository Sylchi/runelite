import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class TooltipPositionType {
  static ABOVE_CURSOR = Object.assign(new TooltipPositionType(), { __enumName: "ABOVE_CURSOR" });
  static UNDER_CURSOR = Object.assign(new TooltipPositionType(), { __enumName: "UNDER_CURSOR" });
  name() { return this.__enumName; }
  static values() { return [TooltipPositionType.ABOVE_CURSOR, TooltipPositionType.UNDER_CURSOR]; }

  type;

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (TooltipPositionType.__clinitDone) return;
    TooltipPositionType.__clinitDone = true;
  }

  toString() {
    return this.type;
  }

}

