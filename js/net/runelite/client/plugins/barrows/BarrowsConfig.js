import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';

export class BarrowsConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (BarrowsConfig.__clinitDone) return;
    BarrowsConfig.__clinitDone = true;
  }

  showBrotherLoc() {
    return true;
  }

  showChestValue() {
    return true;
  }

  brotherLocColor() {
    return Color.CYAN;
  }

  deadBrotherLocColor() {
    return Color.RED;
  }

  showPuzzleAnswer() {
    return true;
  }

  showPrayerDrainTimer() {
    return true;
  }

}

