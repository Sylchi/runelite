import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class MotherlodeConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MotherlodeConfig.__clinitDone) return;
    MotherlodeConfig.__clinitDone = true;
  }

  showVeins() {
    return true;
  }

  showRockFalls() {
    return true;
  }

  trackGemsFound() {
    return true;
  }

  trackOresFound() {
    return true;
  }

  showBrokenStruts() {
    return true;
  }

}

