import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';

export class HerbiboarConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (HerbiboarConfig.__clinitDone) return;
    HerbiboarConfig.__clinitDone = true;
  }

  isStartShown() {
    return true;
  }

  showClickBoxes() {
    return false;
  }

  getStartColor() {
    return Color.CYAN;
  }

  isTunnelShown() {
    return true;
  }

  getTunnelColor() {
    return Color.GREEN;
  }

  isObjectShown() {
    return true;
  }

  getObjectColor() {
    return Color.CYAN;
  }

  isTrailShown() {
    return true;
  }

  getTrailColor() {
    return Color.WHITE;
  }

}

