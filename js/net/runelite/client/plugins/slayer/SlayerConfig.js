import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { Notification } from '../../config/Notification.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class SlayerConfig extends Config {
  GROUP_NAME = "slayer";
  TASK_NAME_KEY = "taskName";
  AMOUNT_KEY = "amount";
  INIT_AMOUNT_KEY = "initialAmount";
  TASK_LOC_KEY = "taskLocation";
  STREAK_KEY = "streak";
  POINTS_KEY = "points";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (SlayerConfig.__clinitDone) return;
    SlayerConfig.__clinitDone = true;
  }

  showInfobox() {
    return true;
  }

  showItemOverlay() {
    return true;
  }

  showSuperiorNotification() {
    return Notification.ON;
  }

  statTimeout() {
    return 5;
  }

  highlightHull() {
    return false;
  }

  highlightTile() {
    return false;
  }

  highlightOutline() {
    return false;
  }

  getTargetColor() {
    return Color.RED;
  }

  weaknessPrompt() {
    return true;
  }

  taskCommand() {
    return true;
  }

}

