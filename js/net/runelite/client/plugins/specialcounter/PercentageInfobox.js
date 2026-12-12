import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { InfoBox } from '../../ui/overlay/infobox/InfoBox.js';
import { SpecialCounterPlugin } from './SpecialCounterPlugin.js';

export class PercentageInfobox extends InfoBox {
  percent = 1;

  static __ctorParams = {
    2: [{ type: "BufferedImage", ctor: () => BufferedImage }, { type: "SpecialCounterPlugin", ctor: () => SpecialCounterPlugin }],
  };

  constructor(image, plugin) {
    super(image, plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PercentageInfobox.__clinitDone) return;
    PercentageInfobox.__clinitDone = true;
  }

  mul(p) {
    (this.percent *= p);
  }

  getTooltip() {
    return (("Opponent defence has been reduced by " + this.getText()) + ".");
  }

  getTextColor() {
    return Color.WHITE;
  }

  getText() {
    return (((((1 - this.percent) * 100)) | 0) + "%");
  }

}

