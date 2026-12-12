import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Clock } from './Clock.js';
import { Instant } from '../../../../../../../tools/runtime/java/time/Instant.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class Stopwatch extends Clock {
  elapsed = 0;
  laps = new ArrayList();

  getElapsed() {
    return this.elapsed;
  }

  setElapsed(v) {
    this.elapsed = v;
  }

  getLaps() {
    return this.laps;
  }

  setLaps(v) {
    this.laps = v;
  }

  static __ctorParams = {
    1: [{ type: "String", ctor: () => String }],
  };

  constructor(name) {
    super(name);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Stopwatch.__clinitDone) return;
    Stopwatch.__clinitDone = true;
  }

  getDisplayTime() {
    if ((!active))
    {
      return this.elapsed;
    }
    return Math.max(0, (this.elapsed + (Instant.now().getEpochSecond() - lastUpdate)));
  }

  setDuration(duration) {
    (this.elapsed = duration);
  }

  start() {
    if ((!active))
    {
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
      (this.elapsed = Math.max(0, (this.elapsed + (Instant.now().getEpochSecond() - lastUpdate))));
      (lastUpdate = Instant.now().getEpochSecond());
      return true;
    }
    return false;
  }

  lap() {
    this.laps.add(this.getDisplayTime());
  }

  reset() {
    (active = false);
    (this.elapsed = 0);
    this.laps.clear();
    (lastUpdate = Instant.now().getEpochSecond());
  }

}

