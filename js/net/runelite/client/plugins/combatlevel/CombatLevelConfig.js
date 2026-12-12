import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class CombatLevelConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (CombatLevelConfig.__clinitDone) return;
    CombatLevelConfig.__clinitDone = true;
  }

  showLevelsUntil() {
    return true;
  }

  showPreciseCombatLevel() {
    return true;
  }

  wildernessAttackLevelRange() {
    return true;
  }

}

