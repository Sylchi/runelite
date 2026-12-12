import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class StretchedModeConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (StretchedModeConfig.__clinitDone) return;
    StretchedModeConfig.__clinitDone = true;
  }

  keepAspectRatio() {
    return false;
  }

  increasedPerformance() {
    return false;
  }

  integerScaling() {
    return false;
  }

  scalingFactor() {
    return 50;
  }

}

