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

export class Timer extends InfoBox {
  startTime;
  endTime;
  duration;

  getStartTime() {
    return this.startTime;
  }

  setStartTime(v) {
    this.startTime = v;
  }

  getEndTime() {
    return this.endTime;
  }

  setEndTime(v) {
    this.endTime = v;
  }

  getDuration() {
    return this.duration;
  }

  static __ctorParams = {
    4: [{ type: "long" }, { type: "ChronoUnit", ctor: () => ChronoUnit }, { type: "BufferedImage", ctor: () => BufferedImage }, { type: "Plugin", ctor: () => Plugin }],
  };

  constructor(period, unit, image, plugin) {
    super(image, plugin);
    Preconditions.checkArgument((period > 0), "negative period!");
    (this.startTime = Instant.now());
    (this.duration = Duration.of_(period, unit));
    (this.endTime = this.startTime.plus(this.duration));
  }

  static __clinitDone = false;
  static __clinit() {
    if (Timer.__clinitDone) return;
    Timer.__clinitDone = true;
  }

  getText() {
    let timeLeft = Duration.between(Instant.now(), this.endTime);
    let seconds = (((Math.trunc(timeLeft.toMillis() / 1000))) | 0);
    let minutes = (Math.trunc((seconds % 3600) / 60));
    let secs = (seconds % 60);
    return String.format("%d:%02d", minutes, secs);
  }

  getTextColor() {
    let timeLeft = Duration.between(Instant.now(), this.endTime);
    if ((timeLeft.getSeconds() < (this.duration.getSeconds() * 0.1)))
    {
      return Color.RED.brighter();
    }
    return Color.WHITE;
  }

  render() {
    let timeLeft = Duration.between(Instant.now(), this.endTime);
    return (!timeLeft.isNegative());
  }

  cull() {
    let timeLeft = Duration.between(Instant.now(), this.endTime);
    return (timeLeft.isZero() || timeLeft.isNegative());
  }

  setDuration(duration) {
    Preconditions.checkArgument((!duration.isNegative()), "negative duration");
    (this.duration = duration);
    (this.endTime = this.startTime.plus(duration));
  }

  updateDuration(duration) {
    Preconditions.checkArgument((!duration.isNegative()), "negative duration");
    (this.endTime = Instant.now().plus(duration));
    (this.duration = Duration.between(this.startTime, this.endTime));
  }

}

