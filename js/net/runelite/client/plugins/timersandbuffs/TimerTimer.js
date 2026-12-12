import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { ChronoUnit } from '../../../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { Plugin } from '../Plugin.js';
import { InfoBoxPriority } from '../../ui/overlay/infobox/InfoBoxPriority.js';
import { Timer } from '../../ui/overlay/infobox/Timer.js';
import { GameTimer } from './GameTimer.js';

export class TimerTimer extends Timer {
  timer;
  ticks = 0;

  static __ctorParams = {
    3: [{ type: "GameTimer", ctor: () => GameTimer }, { type: "Duration", ctor: () => Duration }, { type: "Plugin", ctor: () => Plugin }],
  };

  constructor(timer, duration, plugin) {
    super(duration.toMillis(), ChronoUnit.MILLIS, null, plugin);
    (this.timer = timer);
    setPriority(InfoBoxPriority.MED);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TimerTimer.__clinitDone) return;
    TimerTimer.__clinitDone = true;
  }

  getTimer() {
    return this.timer;
  }

  getName() {
    return this.timer.name();
  }

}

