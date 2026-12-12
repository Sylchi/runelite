import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { ColorUtil } from '../../util/ColorUtil.js';

export class TearsOfGuthixConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TearsOfGuthixConfig.__clinitDone) return;
    TearsOfGuthixConfig.__clinitDone = true;
  }

  showGreenTearsTimer() {
    return true;
  }

  getBlueTearsColor() {
    return ColorUtil.colorWithAlpha(Color.CYAN, 100);
  }

  getGreenTearsColor() {
    return ColorUtil.colorWithAlpha(Color.GREEN, 100);
  }

}

