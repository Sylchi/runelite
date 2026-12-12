import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Constants } from '../../../api/Constants.js';
import { Config } from '../../config/Config.js';

export class AntiDragConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (AntiDragConfig.__clinitDone) return;
    AntiDragConfig.__clinitDone = true;
  }

  dragDelay() {
    return (Math.trunc(Constants.GAME_TICK_LENGTH / Constants.CLIENT_TICK_LENGTH));
  }

  onShiftOnly() {
    return true;
  }

  disableOnCtrl() {
    return false;
  }

}

