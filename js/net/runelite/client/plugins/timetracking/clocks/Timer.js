import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Clock } from './Clock.js';
import { Instant } from '../../../../../../../tools/runtime/java/time/Instant.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class Timer extends Clock {
  duration;
  remaining;
  warning;
  loop;

  getDuration() {
    return this.duration;
  }

  setDuration(v) {
    this.duration = v;
  }

  getRemaining() {
    return this.remaining;
  }

  setRemaining(v) {
    this.remaining = v;
  }

  setWarning(v) {
    this.warning = v;
  }

  isLoop() {
    return this.loop;
  }

  setLoop(v) {
    this.loop = v;
  }

  static __fieldAnns = {
    warning: { type: "boolean", anns: ["Getter(AccessLevel.NONE)"] },
  };

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "long" }],
  };

  constructor(name, duration) {
    super(name);
    (this.duration = duration);
    (this.remaining = duration);
    (this.warning = false);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Timer.__clinitDone) return;
    Timer.__clinitDone = true;
  }

  getDisplayTime() {
    if ((!active))
    {
      return this.remaining;
    }
    return Math.max(0, (this.remaining - (Instant.now().getEpochSecond() - lastUpdate)));
  }

  start() {
    if (((!active) && (this.duration > 0)))
    {
      if ((this.remaining <= 0))
      {
        (this.remaining = this.duration);
        (this.warning = false);
      }
      (lastUpdate = Instant.now().getEpochSecond());
      (active = true);
      return true;
    }
    return false;
  }

  pause() {
    if (active)
    {
      (active = false);
      (this.remaining = Math.max(0, (this.remaining - (Instant.now().getEpochSecond() - lastUpdate))));
      (lastUpdate = Instant.now().getEpochSecond());
      return true;
    }
    return false;
  }

  reset() {
    (active = false);
    (this.remaining = this.duration);
    (lastUpdate = Instant.now().getEpochSecond());
  }

  isWarning() {
    return (this.warning && (this.remaining > 0));
  }

}

