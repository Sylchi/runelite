import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';

export class BlastMinePluginConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (BlastMinePluginConfig.__clinitDone) return;
    BlastMinePluginConfig.__clinitDone = true;
  }

  showOreOverlay() {
    return true;
  }

  showRockIconOverlay() {
    return true;
  }

  showTimerOverlay() {
    return true;
  }

  showWarningOverlay() {
    return true;
  }

  getTimerColor() {
    return new Color(217, 54, 0);
  }

  getWarningColor() {
    return new Color(217, 54, 0);
  }

}

