import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Plugin } from '../Plugin.js';
import { InfoBox } from '../../ui/overlay/infobox/InfoBox.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';

export class FermentTimer extends InfoBox {
  static __f_FERMENT_TIME_done = false;
  static get FERMENT_TIME() {
    if (!FermentTimer.__f_FERMENT_TIME_done) { FermentTimer.__f_FERMENT_TIME_done = true; FermentTimer.__f_FERMENT_TIME = Duration.ofMillis(13800); }
    return FermentTimer.__f_FERMENT_TIME;
  }
  static set FERMENT_TIME(v) { FermentTimer.__f_FERMENT_TIME = v; FermentTimer.__f_FERMENT_TIME_done = true; }
  fermentTime;

  static __ctorParams = {
    2: [{ type: "BufferedImage", ctor: () => BufferedImage }, { type: "Plugin", ctor: () => Plugin }],
  };

  constructor(image, plugin) {
    super(image, plugin);
    this.reset();
  }

  static __clinitDone = false;
  static __clinit() {
    if (FermentTimer.__clinitDone) return;
    FermentTimer.__clinitDone = true;
  }

  getText() {
    let seconds = this.timeUntilFerment();
    return Integer.toString(seconds);
  }

  getTextColor() {
    let seconds = this.timeUntilFerment();
    return ((seconds <= 3) ? Color.RED : Color.WHITE);
  }

  cull() {
    let seconds = this.timeUntilFerment();
    return (seconds <= 0);
  }

  reset() {
    (this.fermentTime = Instant.now().plus(FermentTimer.FERMENT_TIME));
  }

  timeUntilFerment() {
    return ((Duration.between(Instant.now(), this.fermentTime).getSeconds()) | 0);
  }

}

