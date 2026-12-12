import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class HiscoreConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (HiscoreConfig.__clinitDone) return;
    HiscoreConfig.__clinitDone = true;
  }

  playerOption() {
    return true;
  }

  menuOption() {
    return true;
  }

  virtualLevels() {
    return true;
  }

  autocomplete() {
    return true;
  }

  bountylookup() {
    return false;
  }

}

