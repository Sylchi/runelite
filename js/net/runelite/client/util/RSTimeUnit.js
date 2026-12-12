import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Duration } from '../../../../../tools/runtime/java/time/Duration.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class RSTimeUnit {
  static CLIENT_TICKS = Object.assign(new RSTimeUnit(), { __enumName: "CLIENT_TICKS" });
  static GAME_TICKS = Object.assign(new RSTimeUnit(), { __enumName: "GAME_TICKS" });
  name() { return this.__enumName; }
  static values() { return [RSTimeUnit.CLIENT_TICKS, RSTimeUnit.GAME_TICKS]; }

  name;
  duration;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getDuration() {
    return this.duration;
  }

  setDuration(v) {
    this.duration = v;
  }

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "Duration", ctor: () => Duration }],
  };

  constructor(name, estimatedDuration) {
    (this.name = name);
    (this.duration = estimatedDuration);
  }

  static __clinitDone = false;
  static __clinit() {
    if (RSTimeUnit.__clinitDone) return;
    RSTimeUnit.__clinitDone = true;
  }

  isDurationEstimated() {
    return false;
  }

  isDateBased() {
    return false;
  }

  isTimeBased() {
    return true;
  }

  isSupportedBy(temporal) {
    return temporal.isSupported(this);
  }

  addTo(temporal, amount) {
    return temporal.plus(amount, this);
  }

  between(temporal1Inclusive, temporal2Exclusive) {
    return temporal1Inclusive.until(temporal2Exclusive, this);
  }

  toString() {
    return (((this.name + " (") + this.duration.toMillis()) + "ms)");
  }

}

export const GAME_TICKS = RSTimeUnit.GAME_TICKS;

