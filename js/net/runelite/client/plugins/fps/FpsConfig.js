import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class FpsConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (FpsConfig.__clinitDone) return;
    FpsConfig.__clinitDone = true;
  }

  limitFps() {
    return false;
  }

  maxFps() {
    return 50;
  }

  limitFpsUnfocused() {
    return false;
  }

  maxFpsUnfocused() {
    return 50;
  }

  drawFps() {
    return true;
  }

}

