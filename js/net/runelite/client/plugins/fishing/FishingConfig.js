import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { Notification } from '../../config/Notification.js';

export class FishingConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (FishingConfig.__clinitDone) return;
    FishingConfig.__clinitDone = true;
  }

  onlyCurrentSpot() {
    return false;
  }

  showSpotTiles() {
    return true;
  }

  showSpotIcons() {
    return true;
  }

  showSpotNames() {
    return false;
  }

  getOverlayColor() {
    return Color.CYAN;
  }

  getMinnowsOverlayColor() {
    return Color.RED;
  }

  getAerialOverlayColor() {
    return Color.GREEN;
  }

  getHarpoonfishOverlayColor() {
    return Color.GREEN;
  }

  statTimeout() {
    return 5;
  }

  showFishingStats() {
    return true;
  }

  showMinnowOverlay() {
    return true;
  }

  flyingFishNotification() {
    return Notification.ON;
  }

  trawlerTimer() {
    return true;
  }

  trawlerContribution() {
    return true;
  }

}

