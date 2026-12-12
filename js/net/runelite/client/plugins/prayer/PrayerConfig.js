import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PrayerFlickLocation } from './PrayerFlickLocation.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class PrayerConfig extends Config {
  GROUP = "prayer";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PrayerConfig.__clinitDone) return;
    PrayerConfig.__clinitDone = true;
  }

  prayerFlickLocation() {
    return PrayerFlickLocation.NONE;
  }

  prayerFlickColor() {
    return Color.CYAN;
  }

  prayerFlickAlwaysOn() {
    return false;
  }

  prayerIndicator() {
    return false;
  }

  prayerIndicatorOverheads() {
    return false;
  }

  showPrayerDoseIndicator() {
    return true;
  }

  prayerDoseOrbStartColor() {
    return Color.CYAN;
  }

  showPrayerStatistics() {
    return true;
  }

  showPrayerBar() {
    return false;
  }

  hideIfNotPraying() {
    return true;
  }

  hideIfOutOfCombat() {
    return false;
  }

  replaceOrbText() {
    return false;
  }

}

