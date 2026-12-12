import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { InfoBox } from '../../ui/overlay/infobox/InfoBox.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { TimersAndBuffsPlugin } from './TimersAndBuffsPlugin.js';

export class ElapsedTimer extends InfoBox {
  startTime;
  lastTime;

  getStartTime() {
    return this.startTime;
  }

  setStartTime(v) {
    this.startTime = v;
  }

  getLastTime() {
    return this.lastTime;
  }

  setLastTime(v) {
    this.lastTime = v;
  }

  static __ctorParams = {
    4: [{ type: "BufferedImage", ctor: () => BufferedImage }, { type: "TimersAndBuffsPlugin", ctor: () => TimersAndBuffsPlugin }, { type: "Instant", ctor: () => Instant }, { type: "Instant", ctor: () => Instant }],
  };

  constructor(image, plugin, startTime, lastTime) {
    super(image, plugin);
    (this.startTime = startTime);
    (this.lastTime = lastTime);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ElapsedTimer.__clinitDone) return;
    ElapsedTimer.__clinitDone = true;
  }

  getText() {
    if ((this.startTime == null))
    {
      return null;
    }
    let time = Duration.between(this.startTime, ((this.lastTime == null) ? Instant.now() : this.lastTime));
    let formatString = "mm:ss";
    return DurationFormatUtils.formatDuration(time.toMillis(), formatString, true);
  }

  getTextColor() {
    return Color.WHITE;
  }

  getTooltip() {
    if ((this.startTime == null))
    {
      return null;
    }
    let time = Duration.between(this.startTime, ((this.lastTime == null) ? Instant.now() : this.lastTime));
    return ("Elapsed time: " + DurationFormatUtils.formatDuration(time.toMillis(), "HH:mm:ss", true));
  }

}

