import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FocusChanged } from '../../../api/events/FocusChanged.js';
import { InterruptedException } from '../../../../../../tools/runtime/java/lang/InterruptedException.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { Runnable } from '../../../../../../tools/runtime/java/lang/Runnable.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';
import { Thread } from '../../../../../../tools/runtime/java/lang/Thread.js';
import { FpsConfig } from './FpsConfig.js';

export class FpsDrawListener {
  static __f_SAMPLE_SIZE_done = false;
  static get SAMPLE_SIZE() {
    if (!FpsDrawListener.__f_SAMPLE_SIZE_done) { FpsDrawListener.__f_SAMPLE_SIZE_done = true; FpsDrawListener.__f_SAMPLE_SIZE = 4; }
    return FpsDrawListener.__f_SAMPLE_SIZE;
  }
  static set SAMPLE_SIZE(v) { FpsDrawListener.__f_SAMPLE_SIZE = v; FpsDrawListener.__f_SAMPLE_SIZE_done = true; }
  config;
  targetDelay = 0;
  isFocused = true;
  lastMillis = 0;
  lastDelays = new Float64Array(FpsDrawListener.SAMPLE_SIZE);
  lastDelayIndex = 0;
  sleepDelay = 0;

  static __ctorParams = {
    1: [{ type: "FpsConfig", ctor: () => FpsConfig }],
  };

  constructor(config) {
    (this.config = config);
    this.reloadConfig();
  }

  static __clinitDone = false;
  static __clinit() {
    if (FpsDrawListener.__clinitDone) return;
    FpsDrawListener.__clinitDone = true;
  }

  reloadConfig() {
    (this.lastMillis = System.currentTimeMillis());
    let fps = ((this.config.limitFpsUnfocused() && (!this.isFocused)) ? this.config.maxFpsUnfocused() : this.config.maxFps());
    (this.targetDelay = (Math.trunc(1000 / Math.max(1, fps))));
    (this.sleepDelay = this.targetDelay);
    for (let i = 0; (i < FpsDrawListener.SAMPLE_SIZE); (i++))
    {
      (this.lastDelays[i] = this.targetDelay);
    }
  }

  onFocusChanged(event) {
    (this.isFocused = event.isFocused());
    this.reloadConfig();
  }

  isEnforced() {
    return (this.config.limitFps() || (this.config.limitFpsUnfocused() && (!this.isFocused)));
  }

  run() {
    if ((!this.isEnforced()))
    {
      return;
    }
    let before = this.lastMillis;
    let now = System.currentTimeMillis();
    (this.lastMillis = now);
    (this.lastDelayIndex = ((this.lastDelayIndex + 1) % FpsDrawListener.SAMPLE_SIZE));
    (this.lastDelays[this.lastDelayIndex] = (now - before));
    let averageDelay = 0;
    for (let i = 0; (i < FpsDrawListener.SAMPLE_SIZE); (i++))
    {
      (averageDelay += this.lastDelays[i]);
    }
    (averageDelay /= this.lastDelays.length);
    if ((averageDelay > this.targetDelay))
    {
      (this.sleepDelay--);
    }
    else
    if ((averageDelay < this.targetDelay))
    {
      (this.sleepDelay++);
    }
    if ((this.sleepDelay > 0))
    {
      try {
        Thread.sleep(this.sleepDelay);
      }
      catch (e)
      {
      }
    }
  }

}

