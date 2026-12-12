import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Plugin } from '../Plugin.js';
import { Counter } from '../../ui/overlay/infobox/Counter.js';

export class AbsorptionCounter extends Counter {
  threshold = 0;
  aboveThresholdColor = Color.GREEN;
  belowThresholdColor = Color.RED;

  setThreshold(v) {
    this.threshold = v;
  }

  setAboveThresholdColor(v) {
    this.aboveThresholdColor = v;
  }

  setBelowThresholdColor(v) {
    this.belowThresholdColor = v;
  }

  static __ctorParams = {
    4: [{ type: "BufferedImage", ctor: () => BufferedImage }, { type: "Plugin", ctor: () => Plugin }, { type: "int" }, { type: "int" }],
  };

  constructor(image, plugin, absorption, threshold) {
    super(image, plugin, absorption);
    (this.threshold = threshold);
  }

  static __clinitDone = false;
  static __clinit() {
    if (AbsorptionCounter.__clinitDone) return;
    AbsorptionCounter.__clinitDone = true;
  }

  getTextColor() {
    let absorption = getCount();
    if ((absorption >= this.threshold))
    {
      return this.aboveThresholdColor;
    }
    else
    {
      return this.belowThresholdColor;
    }
  }

  getTooltip() {
    let absorption = getCount();
    return ("Absorption: " + absorption);
  }

}

