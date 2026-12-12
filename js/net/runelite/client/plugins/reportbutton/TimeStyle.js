import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class TimeStyle {
  static DATE = Object.assign(new TimeStyle(), { __enumName: "DATE" });
  static LOGIN_TIME = Object.assign(new TimeStyle(), { __enumName: "LOGIN_TIME" });
  static UTC = Object.assign(new TimeStyle(), { __enumName: "UTC" });
  static JAGEX = Object.assign(new TimeStyle(), { __enumName: "JAGEX" });
  static LOCAL_TIME = Object.assign(new TimeStyle(), { __enumName: "LOCAL_TIME" });
  static GAME_TICKS = Object.assign(new TimeStyle(), { __enumName: "GAME_TICKS" });
  static IDLE_TIME = Object.assign(new TimeStyle(), { __enumName: "IDLE_TIME" });
  name() { return this.__enumName; }
  static values() { return [TimeStyle.DATE, TimeStyle.LOGIN_TIME, TimeStyle.UTC, TimeStyle.JAGEX, TimeStyle.LOCAL_TIME, TimeStyle.GAME_TICKS, TimeStyle.IDLE_TIME]; }

  name;

  static __ctorParams = {
    1: [{ type: "String", ctor: () => String }],
  };

  constructor(name) {
    (this.name = name);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TimeStyle.__clinitDone) return;
    TimeStyle.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

