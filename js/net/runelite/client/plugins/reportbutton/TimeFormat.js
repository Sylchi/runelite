import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class TimeFormat {
  static TIME_12H = Object.assign(new TimeFormat(), { __enumName: "TIME_12H" });
  static TIME_24H = Object.assign(new TimeFormat(), { __enumName: "TIME_24H" });
  name() { return this.__enumName; }
  static values() { return [TimeFormat.TIME_12H, TimeFormat.TIME_24H]; }

  name;

  static __clinitDone = false;
  static __clinit() {
    if (TimeFormat.__clinitDone) return;
    TimeFormat.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

