import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class DailyTasksConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DailyTasksConfig.__clinitDone) return;
    DailyTasksConfig.__clinitDone = true;
  }

  showHerbBoxes() {
    return true;
  }

  showStaves() {
    return true;
  }

  showEssence() {
    return false;
  }

  showRunes() {
    return false;
  }

  showSand() {
    return false;
  }

  showFlax() {
    return false;
  }

  showBonemeal() {
    return false;
  }

  showDynamite() {
    return false;
  }

  showArrows() {
    return false;
  }

}

