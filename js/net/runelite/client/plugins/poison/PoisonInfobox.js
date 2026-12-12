import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PoisonPlugin } from './PoisonPlugin.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { ChronoUnit } from '../../../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Timer } from '../../ui/overlay/infobox/Timer.js';

export class PoisonInfobox extends Timer {
  plugin;

  static __ctorParams = {
    2: [{ type: "BufferedImage", ctor: () => BufferedImage }, { type: "PoisonPlugin", ctor: () => PoisonPlugin }],
  };

  constructor(image, plugin) {
    super(PoisonPlugin.POISON_TICK_MILLIS, ChronoUnit.MILLIS, image, this.plugin);
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PoisonInfobox.__clinitDone) return;
    PoisonInfobox.__clinitDone = true;
  }

  getTooltip() {
    return this.plugin.createTooltip();
  }

  getTextColor() {
    return Color.RED.brighter();
  }

}

