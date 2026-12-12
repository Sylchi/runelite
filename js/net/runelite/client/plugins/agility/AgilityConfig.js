import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { Notification } from '../../config/Notification.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class AgilityConfig extends Config {
  sepulchreSection = "Hallowed Sepulchre";

  static __fieldAnns = {
    sepulchreSection: { type: "String", anns: ["ConfigSection(name=Hallowed Sepulchre,description=Settings for Hallowed Sepulchre highlights.,position=17)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (AgilityConfig.__clinitDone) return;
    AgilityConfig.__clinitDone = true;
  }

  showClickboxes() {
    return true;
  }

  showLapCount() {
    return true;
  }

  lapTimeout() {
    return 5;
  }

  lapsToLevel() {
    return true;
  }

  lapsPerHour() {
    return true;
  }

  getOverlayColor() {
    return Color.GREEN;
  }

  highlightMarks() {
    return true;
  }

  getMarkColor() {
    return Color.RED;
  }

  highlightPortals() {
    return true;
  }

  getPortalsColor() {
    return Color.MAGENTA;
  }

  highlightShortcuts() {
    return true;
  }

  showTrapOverlay() {
    return true;
  }

  getTrapColor() {
    return Color.RED;
  }

  notifyAgilityArena() {
    return Notification.ON;
  }

  showAgilityArenaTimer() {
    return true;
  }

  highlightStick() {
    return true;
  }

  stickHighlightColor() {
    return Color.RED;
  }

  highlightSepulchreNpcs() {
    return true;
  }

  sepulchreHighlightColor() {
    return Color.GREEN;
  }

  highlightSepulchreObstacles() {
    return true;
  }

  highlightSepulchreSkilling() {
    return true;
  }

}

