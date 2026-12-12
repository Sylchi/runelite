import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { InfoBox } from './InfoBox.js';
import { Preconditions } from '../../../../../../../tools/runtime/com/google/common/base/Preconditions.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Duration } from '../../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../../tools/runtime/java/time/Instant.js';
import { ChronoUnit } from '../../../../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { Plugin } from '../../../plugins/Plugin.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class LoopTimer extends InfoBox {
  startTime;
  duration;
  reverse;

  getStartTime() {
    return this.startTime;
  }

  setStartTime(v) {
    this.startTime = v;
  }

  getDuration() {
    return this.duration;
  }

  setDuration(v) {
    this.duration = v;
  }

  isReverse() {
    return this.reverse;
  }

  setReverse(v) {
    this.reverse = v;
  }

  static __ctorParams = {
    5: [{ type: "long" }, { type: "ChronoUnit", ctor: () => ChronoUnit }, { type: "BufferedImage", ctor: () => BufferedImage }, { type: "Plugin", ctor: () => Plugin }, { type: "boolean" }],
    4: [{ type: "long" }, { type: "ChronoUnit", ctor: () => ChronoUnit }, { type: "BufferedImage", ctor: () => BufferedImage }, { type: "Plugin", ctor: () => Plugin }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'number' && __args[1] instanceof ChronoUnit && __args[2] instanceof BufferedImage && __args[3] instanceof Plugin && typeof __args[4] === 'boolean') {
      super(image, plugin);
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && __args[1] instanceof ChronoUnit && __args[2] instanceof BufferedImage && __args[3] instanceof Plugin) {
      super(...__args);
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done) super(...__args);
  }

  __ctor0(period, unit, image, plugin, reverse) {
    Preconditions.checkArgument((period > 0), "negative period!");
    (this.startTime = Instant.now());
    (this.duration = Duration.of_(period, unit));
    (this.reverse = reverse);
  }

  __ctor1(period, unit, image, plugin) {
    this.__ctor0(period, unit, image, plugin, false);
  }

  static __clinitDone = false;
  static __clinit() {
    if (LoopTimer.__clinitDone) return;
    LoopTimer.__clinitDone = true;
  }

  getText() {
    let progress = this.getProgress();
    let seconds = (((Math.trunc(progress.toMillis() / 1000))) | 0);
    let minutes = (Math.trunc((seconds % 3600) / 60));
    let secs = (seconds % 60);
    return String.format("%d:%02d", minutes, secs);
  }

  getTextColor() {
    let progress = this.getProgress();
    if ((progress.getSeconds() < (this.duration.getSeconds() * 0.1)))
    {
      return Color.RED.brighter();
    }
    return Color.WHITE;
  }

  getProgress() {
    let passed = Duration.between(this.startTime, Instant.now());
    let passedMillis = passed.toMillis();
    let durationMillis = this.duration.toMillis();
    let progress = (passedMillis % durationMillis);
    return Duration.ofMillis((this.reverse ? (durationMillis - progress) : progress));
  }

}

