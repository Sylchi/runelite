import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';

export class XpGlobesConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (XpGlobesConfig.__clinitDone) return;
    XpGlobesConfig.__clinitDone = true;
  }

  enableTooltips() {
    return true;
  }

  showXpLeft() {
    return true;
  }

  showActionsLeft() {
    return true;
  }

  showXpHour() {
    return true;
  }

  showTimeTilGoal() {
    return true;
  }

  hideMaxed() {
    return false;
  }

  showVirtualLevel() {
    return false;
  }

  enableCustomArcColor() {
    return false;
  }

  progressArcColor() {
    return Color.ORANGE;
  }

  progressOrbOutLineColor() {
    return Color.BLACK;
  }

  progressOrbBackgroundColor() {
    return new Color(128, 128, 128, 127);
  }

  progressArcStrokeWidth() {
    return 2;
  }

  xpOrbSize() {
    return 40;
  }

  xpOrbDuration() {
    return 10;
  }

  alignOrbsVertically() {
    return false;
  }

  setAlignOrbsVertically(alignOrbsVertically) {
  }

}

