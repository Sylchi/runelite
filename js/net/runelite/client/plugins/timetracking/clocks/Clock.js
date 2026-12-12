import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Instant } from '../../../../../../../tools/runtime/java/time/Instant.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class Clock {
  name;
  lastUpdate;
  active;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getLastUpdate() {
    return this.lastUpdate;
  }

  setLastUpdate(v) {
    this.lastUpdate = v;
  }

  isActive() {
    return this.active;
  }

  setActive(v) {
    this.active = v;
  }

  static __ctorParams = {
    1: [{ type: "String", ctor: () => String }],
  };

  constructor(name) {
    (this.name = name);
    (this.lastUpdate = Instant.now().getEpochSecond());
    (this.active = false);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Clock.__clinitDone) return;
    Clock.__clinitDone = true;
  }

  getDisplayTime() {
  }

  setDuration(duration) {
  }

  start() {
  }

  pause() {
  }

  reset() {
  }

}

