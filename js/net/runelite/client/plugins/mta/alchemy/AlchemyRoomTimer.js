import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { BufferedImage } from '../../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ChronoUnit } from '../../../../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { Plugin } from '../../Plugin.js';
import { Timer } from '../../../ui/overlay/infobox/Timer.js';
import { ImageUtil } from '../../../util/ImageUtil.js';

export class AlchemyRoomTimer extends Timer {
  static __f_RESET_PERIOD_done = false;
  static get RESET_PERIOD() {
    if (!AlchemyRoomTimer.__f_RESET_PERIOD_done) { AlchemyRoomTimer.__f_RESET_PERIOD_done = true; AlchemyRoomTimer.__f_RESET_PERIOD = 60; }
    return AlchemyRoomTimer.__f_RESET_PERIOD;
  }
  static set RESET_PERIOD(v) { AlchemyRoomTimer.__f_RESET_PERIOD = v; AlchemyRoomTimer.__f_RESET_PERIOD_done = true; }
  static __f_image;
  static get image() {
    AlchemyRoomTimer.__clinit();
    return AlchemyRoomTimer.__f_image;
  }
  static set image(v) { AlchemyRoomTimer.__clinit(); AlchemyRoomTimer.__f_image = v; }

  static __ctorParams = {
    1: [{ type: "Plugin", ctor: () => Plugin }],
  };

  constructor(plugin) {
    super(AlchemyRoomTimer.RESET_PERIOD, ChronoUnit.SECONDS, AlchemyRoomTimer.getResetImage(), plugin);
    this.setTooltip("Time until items swap");
  }

  static __clinitDone = false;
  static __clinit() {
    if (AlchemyRoomTimer.__clinitDone) return;
    AlchemyRoomTimer.__clinitDone = true;
  }

  static getResetImage() {
    AlchemyRoomTimer.__clinit();
    if ((AlchemyRoomTimer.image != null))
    {
      return AlchemyRoomTimer.image;
    }
    (AlchemyRoomTimer.image = ImageUtil.loadImageResource((AlchemyRoomTimer).class, "/util/reset.png"));
    return AlchemyRoomTimer.image;
  }

}

