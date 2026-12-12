import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class TimeFormatMode {
  static RELATIVE = Object.assign(new TimeFormatMode(), { __enumName: "RELATIVE" });
  static ABSOLUTE_12H = Object.assign(new TimeFormatMode(), { __enumName: "ABSOLUTE_12H" });
  static ABSOLUTE_24H = Object.assign(new TimeFormatMode(), { __enumName: "ABSOLUTE_24H" });
  name() { return this.__enumName; }
  static values() { return [TimeFormatMode.RELATIVE, TimeFormatMode.ABSOLUTE_12H, TimeFormatMode.ABSOLUTE_24H]; }

  name;

  constructor(a0) {
    this.name = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (TimeFormatMode.__clinitDone) return;
    TimeFormatMode.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

