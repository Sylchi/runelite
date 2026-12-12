import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class PoisonConfig extends Config {
  GROUP = "poison";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PoisonConfig.__clinitDone) return;
    PoisonConfig.__clinitDone = true;
  }

  showInfoboxes() {
    return false;
  }

  changeHealthIcon() {
    return true;
  }

}

